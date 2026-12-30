/**
 * One approved page, read by the isolated browser profile.
 * OpenClaw is not called. A standard check does not need a model.
 */
import { createHash } from "node:crypto";

import { classifyConditionChange, modelCallsForChange } from "./changes";
import type { ConditionChangeKind } from "./changes";
import { MANDATORY_MONITOR_SEQUENCE, ingestCollectorObservation } from "./collector";
import type { ObservationDraft, ProgramTerms } from "./intake";
import { profilePathIsContained } from "./profile-path";
import { mortgageSource, normalizeSourceUrl, sourceAllowsUrl } from "./sources";
import type { MortgageConditionStore } from "./store";

export type CollectionLimits = {
  readonly navigations: number;
  readonly modelCalls: number;
  readonly followLinks: boolean;
  readonly estimatedCostRub: number;
};

export type CollectionRequest = {
  readonly bankId: string;
  readonly sourceUrl: string;
  readonly approved: boolean;
  readonly limits: CollectionLimits;
  readonly disableTls?: boolean;
};

export type PageCapture = {
  readonly requestedUrl: string;
  readonly finalUrl: string;
  readonly tlsVerified: boolean;
  readonly text: string;
  readonly error: string | null;
};

export type IsolatedBrowser = {
  start(profile: { readonly userDataDir: string; readonly cdpPort: number }): Promise<void>;
  open(url: string): Promise<PageCapture>;
  stop(): Promise<void>;
};

export type RunError = {
  readonly step: string;
  readonly code: string;
};

export type CollectionRunResult = {
  readonly started: boolean;
  readonly bankId: string;
  readonly sourceUrl: string;
  readonly navigationsUsed: number;
  readonly modelCallsUsed: number;
  readonly estimatedCostRub: number;
  readonly followLinks: false;
  readonly changes: readonly ConditionChangeKind[];
  readonly evidence: {
    readonly id: string;
    readonly sha256: string;
    readonly sourceUrl: string;
    readonly finalUrl: string;
    readonly tlsVerified: boolean;
  } | null;
  readonly errors: readonly RunError[];
};

export function collectionTargetAllowed(
  bankId: string,
  url: string,
): { readonly ok: true } | { readonly ok: false; readonly reason: "url_not_allowed" } {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return { ok: false, reason: "url_not_allowed" };
  }
  if (parsed.protocol !== "https:" || parsed.username || parsed.password) {
    return { ok: false, reason: "url_not_allowed" };
  }
  if (parsed.search || parsed.hash) return { ok: false, reason: "url_not_allowed" };
  const source = mortgageSource(bankId);
  if (!source || source.bankId !== bankId) return { ok: false, reason: "url_not_allowed" };
  if (!(MANDATORY_MONITOR_SEQUENCE as readonly string[]).includes(bankId)) {
    return { ok: false, reason: "url_not_allowed" };
  }
  const knownHost = source.pages.some((page) => {
    try {
      return new URL(page.url).hostname === parsed.hostname;
    } catch {
      return false;
    }
  });
  if (!knownHost || !sourceAllowsUrl(bankId, url)) {
    return { ok: false, reason: "url_not_allowed" };
  }
  return { ok: true };
}

export function isolatedYandexArguments(input: {
  readonly userDataDir: string;
  readonly cdpPort: number;
}): readonly string[] {
  if (input.cdpPort !== 18811) {
    throw new Error("profile_port_rejected");
  }
  return [
    "--headless=new",
    `--user-data-dir=${input.userDataDir}`,
    `--remote-debugging-port=${String(input.cdpPort)}`,
    "--remote-debugging-address=127.0.0.1",
    "--no-first-run",
    "--disable-sync",
  ];
}

export async function runIsolatedCollection(input: {
  readonly request: CollectionRequest;
  readonly profile: {
    readonly candidateDir: string;
    readonly dedicatedRoot: string;
    readonly cdpPort: number;
    readonly profileName: string;
  };
  readonly browser: IsolatedBrowser;
  readonly now: string;
  readonly previous?: ProgramTerms | null;
  readonly next?: ProgramTerms | null;
  readonly absentFromOverview?: boolean;
  readonly explicitClosure?: boolean;
  readonly sourceUnavailable?: boolean;
  readonly ambiguous?: boolean;
  readonly previousDocument?: string | null;
  readonly nextDocument?: string | null;
  readonly extract?: (capture: PageCapture) => readonly ObservationDraft[];
  readonly store?: MortgageConditionStore;
  readonly model?: { explain(text: string): Promise<void> };
  readonly manageBrowser?: boolean;
}): Promise<CollectionRunResult> {
  const errors: RunError[] = [];
  const refuse = (step: string, code: string): CollectionRunResult => {
    errors.push({ step, code });
    return {
      started: false,
      bankId: input.request.bankId,
      sourceUrl: input.request.sourceUrl,
      navigationsUsed: 0,
      modelCallsUsed: 0,
      estimatedCostRub: 0,
      followLinks: false,
      changes: [],
      evidence: null,
      errors,
    };
  };
  if (input.request.disableTls) return refuse("tls", "tls_must_stay_enabled");
  if (!input.request.approved) return refuse("approval", "approval_required");
  if (input.request.limits.followLinks) return refuse("limits", "follow_links_disabled");
  if (input.request.limits.navigations < 1) return refuse("limits", "navigation_limit");
  if (input.profile.profileName !== "mortgage-collector" || input.profile.cdpPort !== 18811) {
    return refuse("profile", "browser_profile_not_isolated");
  }
  const target = collectionTargetAllowed(input.request.bankId, input.request.sourceUrl);
  if (!target.ok) return refuse("url", target.reason);
  const profile = profilePathIsContained(input.profile.candidateDir, input.profile.dedicatedRoot);
  if (!profile.ok) return refuse("profile", profile.reason);

  const manageBrowser = input.manageBrowser !== false;
  let startedBrowser = false;
  try {
    if (manageBrowser) {
      await input.browser.start({ userDataDir: profile.resolved, cdpPort: input.profile.cdpPort });
      startedBrowser = true;
    }
    const capture = await input.browser.open(input.request.sourceUrl);
    if (!capture.tlsVerified || capture.error) {
      errors.push({ step: "tls", code: capture.error ?? "source_not_reachable_with_tls" });
      return finish(input, errors, 1, null, []);
    }
    if (normalizeSourceUrl(capture.finalUrl) !== normalizeSourceUrl(input.request.sourceUrl)) {
      errors.push({ step: "url", code: "url_left_allowlist" });
      return finish(input, errors, 1, evidenceOf(input, capture), []);
    }
    const evidence = evidenceOf(input, capture);
    const drafts = input.extract?.(capture) ?? [];
    for (const draft of drafts) {
      if (normalizeSourceUrl(draft.sourceUrl) !== normalizeSourceUrl(input.request.sourceUrl)) {
        errors.push({ step: "import", code: "url_not_allowed" });
        continue;
      }
      if (input.store) {
        const saved = ingestCollectorObservation(input.store, { draft });
        if (!saved.ok) errors.push({ step: "import", code: saved.reason });
      }
    }
    const change = classifyConditionChange({
      previous: input.previous ?? null,
      next: input.next ?? null,
      previousDocument: input.previousDocument,
      nextDocument: input.nextDocument,
      absentFromOverview: input.absentFromOverview,
      explicitClosure: input.explicitClosure,
      sourceUnavailable: input.sourceUnavailable,
      ambiguous: input.ambiguous,
    });
    const model = modelCallsForChange({
      modelCallRequired: change.modelCallRequired,
      modelCallLimit: input.request.limits.modelCalls,
      modelConfigured: Boolean(input.model),
    });
    if (model.calls === 1 && input.model) await input.model.explain(capture.text);
    return finish(input, errors, 1, evidence, change.kinds, model.calls);
  } catch (error) {
    errors.push({
      step: "browser",
      code: error instanceof Error ? error.message : "browser_failed",
    });
    return finish(input, errors, startedBrowser ? 1 : 0, null, []);
  } finally {
    if (startedBrowser) {
      try {
        await input.browser.stop();
      } catch {
        errors.push({ step: "browser", code: "browser_stop_failed" });
      }
    }
  }
}

function evidenceOf(
  input: { readonly request: CollectionRequest; readonly now: string },
  capture: PageCapture,
) {
  return {
    id: `evidence:${input.request.bankId}:${input.now}`,
    sha256: createHash("sha256").update(capture.text).digest("hex"),
    sourceUrl: input.request.sourceUrl,
    finalUrl: capture.finalUrl,
    tlsVerified: capture.tlsVerified,
  };
}

function finish(
  input: { readonly request: CollectionRequest },
  errors: readonly RunError[],
  navigationsUsed: number,
  evidence: CollectionRunResult["evidence"],
  changes: readonly ConditionChangeKind[],
  modelCallsUsed = 0,
): CollectionRunResult {
  return {
    started: navigationsUsed > 0 && !errors.some((error) => error.code === "browser_failed"),
    bankId: input.request.bankId,
    sourceUrl: input.request.sourceUrl,
    navigationsUsed,
    modelCallsUsed,
    estimatedCostRub: 0,
    followLinks: false,
    changes,
    evidence,
    errors,
  };
}
