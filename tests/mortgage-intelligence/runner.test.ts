import { mkdirSync, mkdtempSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  DAILY_MONITOR_PREPARATION,
  MANDATORY_MONITOR_SEQUENCE,
  MONITOR_COST_ESTIMATE,
  MORTGAGE_COLLECTOR,
  MORTGAGE_INTELLIGENCE_SCHEDULE,
  MORTGAGE_SOURCE_MAP,
  MortgageConditionStore,
  SBER_ONE_TIME_PROPOSAL,
  classifyConditionChange,
  collectionTargetAllowed,
  isolatedYandexArguments,
  modelCallsForChange,
  mortgageCollectorProfileRoot,
  profilePathIsContained,
  publicSnapshot,
  remainderAfterAccessError,
  runIsolatedCollection,
} from "../../src/mortgage-intelligence";
import type { IsolatedBrowser, PageCapture } from "../../src/mortgage-intelligence/runner";
import type { ProgramTerms } from "../../src/mortgage-intelligence/intake";

const NOW = "2026-12-12T01:10:00+03:00";
const VTB = "https://www.vtb.ru/personal/ipoteka/";

function terms(rate: ProgramTerms["rate"]): ProgramTerms {
  return {
    rate,
    rateConditions: [],
    psk: { state: "unknown" },
    loanAmountMin: { state: "unknown" },
    loanAmountMax: { state: "unknown" },
    downPaymentMinPercent: { state: "unknown" },
    downPaymentMaxPercent: { state: "unknown" },
    termMonthsMin: { state: "unknown" },
    termMonthsMax: { state: "unknown" },
    borrowerRequirements: [],
    propertyRequirements: [],
    regionalLimits: [],
    insurance: [],
    effectiveFrom: null,
    effectiveUntil: null,
    programStatus: "listed",
    fieldSources: {},
  };
}

function browserFor(capture: PageCapture): {
  browser: IsolatedBrowser;
  calls: { start: number; open: string[]; stop: number };
} {
  const calls = { start: 0, open: [] as string[], stop: 0 };
  return {
    calls,
    browser: {
      async start() {
        calls.start += 1;
      },
      async open(url) {
        calls.open.push(url);
        return { ...capture, requestedUrl: url };
      },
      async stop() {
        calls.stop += 1;
      },
    },
  };
}

function profile() {
  const root = mkdtempSync(join(tmpdir(), "mortgage-profile-"));
  const dedicated = join(root, "user-data");
  mkdirSync(dedicated);
  return { candidateDir: dedicated, dedicatedRoot: dedicated, cdpPort: 18811, profileName: "mortgage-collector" };
}

describe("isolated mortgage collection", () => {
  it("rejects a path that leaves the dedicated directory", () => {
    const root = mkdtempSync(join(tmpdir(), "mortgage-root-"));
    const dedicated = join(root, "user-data");
    const outside = mkdtempSync(join(tmpdir(), "mortgage-outside-"));
    mkdirSync(dedicated);
    symlinkSync(outside, join(dedicated, "escape"));
    expect(profilePathIsContained(dedicated, dedicated).ok).toBe(true);
    expect(profilePathIsContained(join(dedicated, "escape"), dedicated)).toEqual({
      ok: false,
      reason: "profile_path_rejected",
    });
    expect(profilePathIsContained(join(dedicated, "..", ".."), dedicated).ok).toBe(false);
    const personal = join(root, "Library", "Application Support", "Yandex", "YandexBrowser");
    mkdirSync(personal, { recursive: true });
    const linked = join(root, "linked-profile");
    symlinkSync(personal, linked);
    expect(profilePathIsContained(linked, linked).ok).toBe(false);
    expect(mortgageCollectorProfileRoot("/Users/example")).toBe(
      "/Users/example/.openclaw/browser/mortgage-collector/user-data",
    );
  });

  it("allows only an agreed https page without a query", () => {
    expect(collectionTargetAllowed("sber", SBER_ONE_TIME_PROPOSAL.sourceUrl).ok).toBe(true);
    expect(
      collectionTargetAllowed("sber", "https://www.sberbank.ru/ru/person/credits/home?tab=about").ok,
    ).toBe(false);
    expect(collectionTargetAllowed("sber", "https://example.test/mortgage").ok).toBe(false);
    expect(collectionTargetAllowed("sovcombank", "https://sovcombank.ru/").ok).toBe(false);
    expect(collectionTargetAllowed("domclick", "https://domclick.ru/ipoteka").ok).toBe(false);
    const args = isolatedYandexArguments({
      userDataDir: mortgageCollectorProfileRoot("/Users/example"),
      cdpPort: 18811,
    }).join(" ");
    expect(args).not.toContain("ignore-certificate");
    expect(args).not.toContain("disable-web-security");
    expect(args).toContain("mortgage-collector/user-data");
  });

  it("does not open Sber until the address and method are approved", async () => {
    const session = browserFor({
      requestedUrl: SBER_ONE_TIME_PROPOSAL.sourceUrl,
      finalUrl: SBER_ONE_TIME_PROPOSAL.sourceUrl,
      tlsVerified: true,
      text: "не читать",
      error: null,
    });
    const result = await runIsolatedCollection({
      request: SBER_ONE_TIME_PROPOSAL,
      profile: profile(),
      browser: session.browser,
      now: NOW,
    });
    expect(result.started).toBe(false);
    expect(result.errors.map((error) => error.code)).toContain("approval_required");
    expect(session.calls.start).toBe(0);
    expect(MORTGAGE_COLLECTOR.networkCollection).toBe(false);
    expect(MORTGAGE_COLLECTOR.openclaw).toBe(false);
  });

  it("reads one allowed page, stores evidence, and stops the browser", async () => {
    const session = browserFor({
      requestedUrl: VTB,
      finalUrl: VTB,
      tlsVerified: true,
      text: "первый взнос от 20,1%",
      error: null,
    });
    const store = new MortgageConditionStore();
    let modelCalls = 0;
    const result = await runIsolatedCollection({
      request: {
        bankId: "vtb",
        sourceUrl: VTB,
        approved: true,
        limits: { navigations: 1, modelCalls: 5, followLinks: false, estimatedCostRub: 0 },
      },
      profile: profile(),
      browser: session.browser,
      now: NOW,
      previous: terms({ kind: "unknown" }),
      next: terms({ kind: "unknown" }),
      store,
      extract: () => [
        {
          importKey: "runner-vtb",
          programId: "vtb_secondary",
          bankId: "vtb",
          programName: "ВТБ, проверка исполнителя",
          dataset: "operator",
          sourceId: "vtb",
          sourceUrl: VTB,
          observedAt: "2026-12-12T01:00:00+03:00",
          now: NOW,
          propertyKinds: ["secondary"],
          evidenceIds: ["evidence:runner"],
          terms: terms({ kind: "unknown" }),
        },
      ],
      model: {
        async explain() {
          modelCalls += 1;
        },
      },
    });
    expect(result.navigationsUsed).toBe(1);
    expect(result.modelCallsUsed).toBe(0);
    expect(result.estimatedCostRub).toBe(0);
    expect(result.changes).toEqual(["unchanged"]);
    expect(result.evidence?.tlsVerified).toBe(true);
    expect(result.evidence?.sha256).toHaveLength(64);
    expect(session.calls.open).toEqual([VTB]);
    expect(session.calls.stop).toBe(1);
    expect(modelCalls).toBe(0);
    expect(store.latest("vtb_secondary")?.terms.rate).toEqual({ kind: "unknown" });
    expect(publicSnapshot(store, ["vtb_secondary"], NOW)).toEqual([]);
  });

  it("stops after an access error and does not follow another address", async () => {
    const session = browserFor({
      requestedUrl: VTB,
      finalUrl: "https://www.vtb.ru/personal/ipoteka/other/",
      tlsVerified: true,
      text: "",
      error: null,
    });
    const result = await runIsolatedCollection({
      request: {
        bankId: "vtb",
        sourceUrl: VTB,
        approved: true,
        limits: { navigations: 3, modelCalls: 1, followLinks: false, estimatedCostRub: 0 },
      },
      profile: profile(),
      browser: session.browser,
      now: NOW,
    });
    expect(result.errors.map((error) => error.code)).toContain("url_left_allowlist");
    expect(session.calls.open).toEqual([VTB]);
    expect(session.calls.stop).toBe(1);
    expect(
      remainderAfterAccessError(MANDATORY_MONITOR_SEQUENCE, 0).skipped,
    ).toEqual(MANDATORY_MONITOR_SEQUENCE.slice(1));
  });

  it("keeps an absent overview program from being marked closed", () => {
    expect(
      classifyConditionChange({
        previous: terms({ kind: "minimum", percent: 6 }),
        next: null,
        absentFromOverview: true,
      }).kinds,
    ).toEqual(["insufficient_evidence"]);
    expect(
      classifyConditionChange({
        previous: terms({ kind: "unknown" }),
        next: terms({ kind: "fixed", percent: 16 }),
        ambiguous: true,
      }).modelCallRequired,
    ).toBe(true);
    expect(
      modelCallsForChange({ modelCallRequired: false, modelCallLimit: 5, modelConfigured: true }),
    ).toEqual({ calls: 0, reason: "model_not_needed" });
    expect(
      modelCallsForChange({ modelCallRequired: true, modelCallLimit: 0, modelConfigured: true }),
    ).toEqual({ calls: 0, reason: "model_not_approved" });
  });

  it("lists ten banks and leaves the daily run switched off", () => {
    expect(MANDATORY_MONITOR_SEQUENCE).not.toContain("domclick");
    expect(new Set(MORTGAGE_SOURCE_MAP.map((row) => row.bankId)).size).toBe(10);
    expect(MORTGAGE_SOURCE_MAP.some((row) => row.bankId === "domclick")).toBe(false);
    expect(MORTGAGE_SOURCE_MAP.find((row) => row.bankId === "sber" && row.topic === "secondary")?.url).toBeNull();
    expect(DAILY_MONITOR_PREPARATION.enabled).toBe(false);
    expect(DAILY_MONITOR_PREPARATION.cron).toBe("0 8 * * *");
    expect(DAILY_MONITOR_PREPARATION.catchUpWhenMacWakes).toBe(false);
    expect(MORTGAGE_INTELLIGENCE_SCHEDULE.enabled).toBe(false);
    expect(MONITOR_COST_ESTIMATE.estimatedCostRub).toBe(0);
    expect(MONITOR_COST_ESTIMATE.modelCallsWhenUnchanged).toBe(0);
  });
});
