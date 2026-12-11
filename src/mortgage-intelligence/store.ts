import { verificationForReview, reviewTransition } from "./review";
import type { ReviewActor, ReviewStatus } from "./review";

/**
 * A number taken from a source.
 * unknown — the source was read and the value was not found.
 * absent — the source states that the condition does not apply.
 * value 0 — a confirmed zero, which is neither unknown nor absent.
 */
export type ObservedNumber =
  | { readonly state: "unknown" }
  | { readonly state: "absent" }
  | { readonly state: "value"; readonly value: number };

export type MortgageDataset = "synthetic" | "operator";

export type ProgramVersion = {
  readonly versionNumber: number;
  readonly programId: string;
  readonly bankId: string;
  readonly programName: string;
  readonly dataset: MortgageDataset;
  readonly sourceId: string;
  readonly sourceUrl: string;
  readonly observedAt: string;
  readonly checkedAt: string | null;
  readonly reviewStatus: ReviewStatus;
  readonly verificationStatus: ReturnType<typeof verificationForReview>;
  readonly ratePercent: ObservedNumber;
  readonly downPaymentPercent: ObservedNumber;
  readonly termYearsMax: ObservedNumber;
  readonly oneTimeExpenses: ObservedNumber;
  readonly annualInsurance: ObservedNumber;
  readonly propertyKinds: readonly string[];
  readonly regionScope: string;
  readonly conditions: readonly string[];
};

export type ConditionChange = {
  readonly programId: string;
  readonly fromVersion: number;
  readonly toVersion: number;
  readonly field: "ratePercent" | "downPaymentPercent" | "termYearsMax";
  readonly previous: ObservedNumber;
  readonly next: ObservedNumber;
  readonly at: string;
};

export type CollectionRun = {
  readonly runId: string;
  readonly programId: string;
  readonly sourceId: string;
  readonly startedAt: string;
  readonly status: "recorded" | "source_unavailable" | "rejected";
  readonly reason: string | null;
  readonly checkedAtUpdated: boolean;
};

export type PublicProgramSnapshot = {
  readonly bankId: string;
  readonly programId: string;
  readonly programName: string;
  readonly sourceUrl: string;
  readonly checkedAt: string;
  readonly ratePercent: number;
  readonly downPaymentPercent: number;
  readonly termYearsMax: number;
  readonly propertyKinds: readonly string[];
  readonly regionScope: string;
  readonly conditions: readonly string[];
};

type ProgramHistory = {
  readonly versions: ProgramVersion[];
};

const sameObservation = (left: ObservedNumber, right: ObservedNumber): boolean =>
  JSON.stringify(left) === JSON.stringify(right);

export function observedValue(value: number): ObservedNumber {
  if (!Number.isFinite(value)) {
    throw new Error("A rate or amount must be a finite number.");
  }
  return { state: "value", value };
}

export class MortgageConditionStore {
  private readonly programs = new Map<string, ProgramHistory>();
  private readonly changes: ConditionChange[] = [];
  private readonly runs: CollectionRun[] = [];
  private sequence = 0;

  history(programId: string): readonly ProgramVersion[] {
    return this.programs.get(programId)?.versions ?? [];
  }

  changeLog(): readonly ConditionChange[] {
    return this.changes;
  }

  collectionRuns(): readonly CollectionRun[] {
    return this.runs;
  }

  latest(programId: string): ProgramVersion | null {
    const versions = this.history(programId);
    return versions.at(-1) ?? null;
  }

  recordUnavailable(input: {
    readonly programId: string;
    readonly sourceId: string;
    readonly at: string;
  }): CollectionRun {
    const run: CollectionRun = {
      runId: this.nextId("run"),
      programId: input.programId,
      sourceId: input.sourceId,
      startedAt: input.at,
      status: "source_unavailable",
      reason: "source_unavailable",
      checkedAtUpdated: false,
    };
    this.runs.push(run);
    return run;
  }

  observe(input: {
    readonly actor: ReviewActor;
    readonly requestedStatus: ReviewStatus;
    readonly programId: string;
    readonly bankId: string;
    readonly programName: string;
    readonly dataset: MortgageDataset;
    readonly sourceId: string;
    readonly sourceUrl: string;
    readonly observedAt: string;
    readonly ratePercent: ObservedNumber;
    readonly downPaymentPercent: ObservedNumber;
    readonly termYearsMax: ObservedNumber;
    readonly oneTimeExpenses: ObservedNumber;
    readonly annualInsurance: ObservedNumber;
    readonly propertyKinds: readonly string[];
    readonly regionScope: string;
    readonly conditions: readonly string[];
  }):
    | { readonly ok: false; readonly reason: string }
    | { readonly ok: true; readonly version: ProgramVersion } {
    const transition = reviewTransition({
      actor: input.actor,
      to: input.requestedStatus,
      dataset: input.dataset,
    });
    if (!transition.ok) {
      this.runs.push({
        runId: this.nextId("run"),
        programId: input.programId,
        sourceId: input.sourceId,
        startedAt: input.observedAt,
        status: "rejected",
        reason: transition.reason,
        checkedAtUpdated: false,
      });
      return transition;
    }
    if (input.requestedStatus === "publication_approved") {
      const confirmed = reviewTransition({
        actor: input.actor,
        to: "confirmed",
        dataset: input.dataset,
      });
      if (!confirmed.ok) return confirmed;
    }

    const previous = this.latest(input.programId);
    const version: ProgramVersion = {
      versionNumber: (previous?.versionNumber ?? 0) + 1,
      programId: input.programId,
      bankId: input.bankId,
      programName: input.programName,
      dataset: input.dataset,
      sourceId: input.sourceId,
      sourceUrl: input.sourceUrl,
      observedAt: input.observedAt,
      checkedAt: input.observedAt,
      reviewStatus: input.requestedStatus,
      verificationStatus: verificationForReview(input.requestedStatus),
      ratePercent: input.ratePercent,
      downPaymentPercent: input.downPaymentPercent,
      termYearsMax: input.termYearsMax,
      oneTimeExpenses: input.oneTimeExpenses,
      annualInsurance: input.annualInsurance,
      propertyKinds: [...input.propertyKinds],
      regionScope: input.regionScope,
      conditions: [...input.conditions],
    };
    const history = this.programs.get(input.programId) ?? { versions: [] };
    history.versions.push(version);
    this.programs.set(input.programId, history);
    if (previous) this.recordChanges(previous, version);
    this.runs.push({
      runId: this.nextId("run"),
      programId: input.programId,
      sourceId: input.sourceId,
      startedAt: input.observedAt,
      status: "recorded",
      reason: null,
      checkedAtUpdated: true,
    });
    return { ok: true, version };
  }

  markConflict(input: {
    readonly programId: string;
    readonly at: string;
    readonly field: ConditionChange["field"];
    readonly other: ObservedNumber;
  }): { readonly ok: true } | { readonly ok: false; readonly reason: string } {
    const current = this.latest(input.programId);
    if (!current) return { ok: false, reason: "program_missing" };
    const previousValue = current[input.field];
    if (sameObservation(previousValue, input.other)) return { ok: true };
    const conflicted: ProgramVersion = {
      ...current,
      versionNumber: current.versionNumber + 1,
      observedAt: input.at,
      reviewStatus: "conflicting",
      verificationStatus: "conflicting",
    };
    this.programs.get(input.programId)?.versions.push(conflicted);
    this.changes.push({
      programId: input.programId,
      fromVersion: current.versionNumber,
      toVersion: conflicted.versionNumber,
      field: input.field,
      previous: previousValue,
      next: input.other,
      at: input.at,
    });
    return { ok: true };
  }

  markStale(programId: string, now: string, ttlHours: number): boolean {
    const current = this.latest(programId);
    if (!current?.checkedAt) return false;
    const ageMs = Date.parse(now) - Date.parse(current.checkedAt);
    if (ageMs <= ttlHours * 60 * 60 * 1000) return false;
    this.programs.get(programId)?.versions.push({
      ...current,
      versionNumber: current.versionNumber + 1,
      observedAt: now,
      reviewStatus: "stale",
      verificationStatus: "stale",
    });
    return true;
  }

  private recordChanges(previous: ProgramVersion, next: ProgramVersion): void {
    const fields = [
      "ratePercent",
      "downPaymentPercent",
      "termYearsMax",
    ] as const;
    for (const field of fields) {
      if (sameObservation(previous[field], next[field])) continue;
      this.changes.push({
        programId: next.programId,
        fromVersion: previous.versionNumber,
        toVersion: next.versionNumber,
        field,
        previous: previous[field],
        next: next[field],
        at: next.observedAt,
      });
    }
  }

  private nextId(prefix: string): string {
    this.sequence += 1;
    return `${prefix}_${this.sequence}`;
  }
}

const publishedNumber = (value: ObservedNumber): number | null =>
  value.state === "value" ? value.value : null;

export function publicSnapshot(
  store: MortgageConditionStore,
  programIds: readonly string[],
): readonly PublicProgramSnapshot[] {
  const published: PublicProgramSnapshot[] = [];
  for (const programId of programIds) {
    const version = store.latest(programId);
    if (!version) continue;
    if (version.dataset !== "operator") continue;
    if (version.reviewStatus !== "publication_approved") continue;
    if (version.verificationStatus !== "confirmed") continue;
    if (!version.checkedAt) continue;
    const ratePercent = publishedNumber(version.ratePercent);
    const downPaymentPercent = publishedNumber(version.downPaymentPercent);
    const termYearsMax = publishedNumber(version.termYearsMax);
    if (
      ratePercent === null ||
      downPaymentPercent === null ||
      termYearsMax === null ||
      version.conditions.length === 0
    ) {
      continue;
    }
    published.push({
      bankId: version.bankId,
      programId: version.programId,
      programName: version.programName,
      sourceUrl: version.sourceUrl,
      checkedAt: version.checkedAt,
      ratePercent,
      downPaymentPercent,
      termYearsMax,
      propertyKinds: version.propertyKinds,
      regionScope: version.regionScope,
      conditions: version.conditions,
    });
  }
    return published;
}

export function filterPublicSnapshot(
  items: readonly PublicProgramSnapshot[],
  query: {
    readonly bankId?: string;
    readonly propertyKind?: string;
    readonly programId?: string;
    readonly maxRatePercent?: number;
    readonly maxDownPaymentPercent?: number;
    readonly regionScope?: string;
    readonly checkedAfter?: string;
  },
): readonly PublicProgramSnapshot[] {
  return items.filter((item) => {
    if (query.bankId && item.bankId !== query.bankId) return false;
    if (query.programId && item.programId !== query.programId) return false;
    if (query.regionScope && item.regionScope !== query.regionScope) return false;
    if (
      query.propertyKind &&
      !item.propertyKinds.includes(query.propertyKind)
    ) {
      return false;
    }
    if (
      query.maxRatePercent !== undefined &&
      item.ratePercent > query.maxRatePercent
    ) {
      return false;
    }
    if (
      query.maxDownPaymentPercent !== undefined &&
      item.downPaymentPercent > query.maxDownPaymentPercent
    ) {
      return false;
    }
    if (query.checkedAfter && item.checkedAt < query.checkedAfter) return false;
    return true;
  });
}
