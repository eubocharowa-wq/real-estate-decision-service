/**
 * Mortgage collector boundary.
 * The skill is prepared in the repository. It is not registered in the
 * running OpenClaw gateway, and this module does not open bank pages.
 */
import type { ObservationDraft } from "./intake";
import type { MortgageConditionStore } from "./store";

export const MORTGAGE_COLLECTOR = {
  id: "mortgage-collector",
  enabled: false,
  openclaw: false,
  networkCollection: false,
  capabilities: ["prepare_manual_import"],
  denied: [
    "confirm_version",
    "approve_publication",
    "publish_site",
    "read_client_data",
    "read_secrets",
    "read_reviewer_passphrase",
    "community_publish",
    "network_collection",
  ],
} as const;

export const MORTGAGE_COLLECTOR_SKILL = {
  name: "mortgage-collector",
  version: "mortgage-collector-v1",
  registeredInGateway: false,
} as const;

export const MORTGAGE_COLLECTOR_TOOLS = {
  allow: ["browser"],
  deny: [
    "shell",
    "read",
    "write",
    "exec",
    "web_search",
    "web_fetch",
    "gateway",
    "sessions_spawn",
    "message",
    "cron",
  ],
} as const;

const VTB_INDEX = "https://www.vtb.ru/personal/ipoteka/";

const REVIEW_KEYS = [
  "reviewerId",
  "confirmation",
  "publication",
  "reviewStatus",
  "verificationStatus",
  "passphrase",
] as const;

export const MANDATORY_MONITOR_SEQUENCE = [
  "vtb",
  "sber",
  "domrf_bank",
  "alfa",
  "gazprombank",
  "rshb",
  "sovcombank",
  "psb",
  "uralsib",
  "akbars",
] as const;

export const VTB_ONE_TIME_LIMITS = {
  navigations: 1,
  modelCalls: 0,
  followLinks: false,
  estimatedCostRub: 0,
} as const;

const PERSONAL_BROWSER_MARKERS = [
  "/Library/Application Support/Yandex/",
  "/Library/Application Support/Google/Chrome/",
  "/.openclaw/browser/openclaw/",
] as const;

export type CollectorRuntimeProbe = {
  readonly commandPresent: boolean;
  readonly gatewayLoopback: boolean;
  readonly browserProcess: boolean;
  readonly mortgageAgentRegistered: boolean;
  readonly mortgageSkillInstalled: boolean;
  readonly schedulerRegistered: boolean;
  readonly sourceReachableWithTls: boolean;
  readonly browserProfileIsolated: boolean;
};

export function browserProfileIsIsolated(input: {
  readonly profileName: string;
  readonly executablePath: string;
  readonly userDataDir: string;
  readonly cdpPort: number;
}): boolean {
  if (input.profileName !== "mortgage-collector") return false;
  if (input.cdpPort !== 18811) return false;
  if (!input.executablePath.endsWith("/Yandex.app/Contents/MacOS/Yandex")) return false;
  const dir = input.userDataDir;
  if (!dir.includes("/.openclaw/browser/mortgage-collector/user-data")) return false;
  return !PERSONAL_BROWSER_MARKERS.some((marker) => dir.includes(marker));
}

export function collectorMay(action: string): boolean {
  return (
    MORTGAGE_COLLECTOR.enabled &&
    (MORTGAGE_COLLECTOR.capabilities as readonly string[]).includes(action) &&
    !(MORTGAGE_COLLECTOR.denied as readonly string[]).includes(action)
  );
}

export function prepareVtbCollectorRun(probe: CollectorRuntimeProbe): {
  readonly bankId: "vtb";
  readonly sourceUrl: string;
  readonly started: boolean;
  readonly blockers: readonly string[];
} {
  const blockers: string[] = [];
  if (
    !MORTGAGE_COLLECTOR.enabled ||
    !MORTGAGE_COLLECTOR.openclaw ||
    !MORTGAGE_COLLECTOR.networkCollection
  ) {
    blockers.push("network_collection_not_approved");
  }
  if (!probe.commandPresent) blockers.push("openclaw_command_missing");
  if (!probe.gatewayLoopback) blockers.push("gateway_unavailable");
  if (!probe.browserProcess) blockers.push("browser_unavailable");
  if (!probe.mortgageAgentRegistered || !probe.mortgageSkillInstalled) {
    blockers.push("agent_not_registered");
  }
  if (!probe.sourceReachableWithTls) blockers.push("source_not_reachable_with_tls");
  if (!probe.browserProfileIsolated) blockers.push("browser_profile_not_isolated");
  if (probe.schedulerRegistered) blockers.push("scheduler_must_stay_off");
  return {
    bankId: "vtb",
    sourceUrl: VTB_INDEX,
    started: blockers.length === 0,
    blockers,
  };
}

export function ingestCollectorObservation(
  store: MortgageConditionStore,
  packet: unknown,
):
  | { readonly ok: false; readonly reason: string }
  | ReturnType<MortgageConditionStore["observe"]> {
  if (typeof packet !== "object" || packet === null || Array.isArray(packet)) {
    return { ok: false, reason: "invalid_packet" };
  }
  if (REVIEW_KEYS.some((key) => key in packet)) {
    return { ok: false, reason: "collector_cannot_review" };
  }
  if (!("draft" in packet)) return { ok: false, reason: "invalid_packet" };
  const draft = packet.draft;
  if (typeof draft !== "object" || draft === null || Array.isArray(draft)) {
    return { ok: false, reason: "invalid_packet" };
  }
  if (REVIEW_KEYS.some((key) => key in draft)) {
    return { ok: false, reason: "collector_cannot_review" };
  }
  if ("dataset" in draft && draft.dataset === "synthetic") {
    return { ok: false, reason: "synthetic_data_rejected" };
  }
  return store.observe(draft as ObservationDraft);
}
