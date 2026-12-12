import {
  SUBSTANTIAL_FIELDS,
  validateObservation,
  type ObservationDraft,
  type ObservedNumber,
  type ProgramTerms,
} from "./intake";
import { verificationForReview } from "./review";
import type { ReviewStatus } from "./review";
import { mortgageSource } from "./sources";

export type { ObservedNumber, ProgramTerms } from "./intake";

export type MortgageDataset = "synthetic" | "operator";

export type ProgramVersion = {
  readonly versionNumber: number;
  readonly importKey: string;
  readonly programId: string;
  readonly bankId: string;
  readonly programName: string;
  readonly dataset: MortgageDataset;
  readonly sourceId: string;
  readonly sourceUrl: string;
  readonly observedAt: string;
  readonly checkedAt: string | null;
  reviewStatus: ReviewStatus;
  verificationStatus: ReturnType<typeof verificationForReview>;
  readonly propertyKinds: readonly string[];
  readonly terms: ProgramTerms;
  evidenceIds: readonly string[];
  confirmation: {
    readonly versionNumber: number;
    readonly reviewerId: string;
    readonly evidenceIds: readonly string[];
    readonly confirmedAt: string;
  } | null;
  publication: {
    readonly versionNumber: number;
    readonly reviewerId: string;
    readonly approvedAt: string;
  } | null;
};

export type ConditionChange = {
  readonly programId: string;
  readonly fromVersion: number;
  readonly toVersion: number;
  readonly field: string;
  readonly previous: unknown;
  readonly next: unknown;
  readonly at: string;
};

export type CollectionRun = {
  readonly runId: string;
  readonly programId: string;
  readonly sourceId: string;
  readonly startedAt: string;
  readonly status: "recorded" | "source_unavailable" | "rejected" | "duplicate";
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

export type StoreSnapshot = {
  readonly sequence: number;
  readonly programs: readonly ProgramVersion[];
  readonly changes: readonly ConditionChange[];
  readonly runs: readonly CollectionRun[];
  readonly importKeys: readonly string[];
};

const reviewerBrand = Symbol("mortgage-reviewer-grant");

export type ReviewerGrant = {
  readonly reviewerId: string;
  readonly issuedAt: string;
  readonly [reviewerBrand]: true;
};

export function issueReviewerGrant(input: {
  readonly reviewerId: string;
  readonly passphrase: string;
  readonly issuedAt: string;
}):
  | { readonly ok: true; readonly grant: ReviewerGrant }
  | { readonly ok: false; readonly reason: "reviewer_passphrase_rejected" } {
  const expected = process.env.MORTGAGE_REVIEWER_PASSPHRASE;
  if (!expected || input.passphrase !== expected || !/^[a-z][a-z0-9:_-]{1,80}$/.test(input.reviewerId)) {
    return { ok: false, reason: "reviewer_passphrase_rejected" };
  }
  return {
    ok: true,
    grant: {
      reviewerId: input.reviewerId,
      issuedAt: input.issuedAt,
      [reviewerBrand]: true,
    },
  };
}

export function isReviewerGrant(value: unknown): value is ReviewerGrant {
  return (
    typeof value === "object" &&
    value !== null &&
    reviewerBrand in value &&
    (value as ReviewerGrant)[reviewerBrand] === true
  );
}

export const MORTGAGE_RATE_TTL_HOURS = 24;

export function observedValue(value: number): ObservedNumber {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error("invalid_amount");
  }
  return { state: "value", value };
}

export class MortgageConditionStore {
  private readonly programs = new Map<string, ProgramVersion[]>();
  private readonly changes: ConditionChange[] = [];
  private readonly runs: CollectionRun[] = [];
  private readonly importKeys = new Set<string>();
  private sequence = 0;

  static fromSnapshot(snapshot: StoreSnapshot): MortgageConditionStore {
    const store = new MortgageConditionStore();
    store.sequence = snapshot.sequence;
    for (const version of snapshot.programs) {
      const list = store.programs.get(version.programId) ?? [];
      list.push(version);
      store.programs.set(version.programId, list);
    }
    store.changes.push(...snapshot.changes);
    store.runs.push(...snapshot.runs);
    for (const key of snapshot.importKeys) store.importKeys.add(key);
    return store;
  }

  toSnapshot(): StoreSnapshot {
    return {
      sequence: this.sequence,
      programs: [...this.programs.values()].flat(),
      changes: [...this.changes],
      runs: [...this.runs],
      importKeys: [...this.importKeys],
    };
  }

  history(programId: string): readonly ProgramVersion[] {
    return this.programs.get(programId) ?? [];
  }

  changeLog(): readonly ConditionChange[] {
    return this.changes;
  }

  collectionRuns(): readonly CollectionRun[] {
    return this.runs;
  }

  latest(programId: string): ProgramVersion | null {
    return this.history(programId).at(-1) ?? null;
  }

  recordUnavailable(input: {
    readonly programId: string;
    readonly bankId: string;
    readonly sourceId: string;
    readonly at: string;
  }): CollectionRun | { readonly ok: false; readonly reason: string } {
    const source = mortgageSource(input.sourceId);
    if (!source || source.bankId !== input.bankId) {
      return { ok: false, reason: "source_not_allowed" };
    }
    const previous = this.latest(input.programId);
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
    if (previous && this.latest(input.programId)?.checkedAt !== previous.checkedAt) {
      throw new Error("unavailable source moved the check date");
    }
    return run;
  }

  observe(
    input: ObservationDraft,
  ):
    | { readonly ok: false; readonly reason: string }
    | { readonly ok: true; readonly duplicate: boolean; readonly version: ProgramVersion } {
    if (this.importKeys.has(input.importKey)) {
      const existing = [...this.programs.values()]
        .flat()
        .find((version) => version.importKey === input.importKey);
      if (!existing) return { ok: false, reason: "duplicate_without_version" };
      this.runs.push({
        runId: this.nextId("run"),
        programId: input.programId,
        sourceId: input.sourceId,
        startedAt: input.observedAt,
        status: "duplicate",
        reason: "duplicate_import",
        checkedAtUpdated: false,
      });
      return { ok: true, duplicate: true, version: existing };
    }
    const valid = validateObservation(input);
    if (!valid.ok) {
      this.runs.push({
        runId: this.nextId("run"),
        programId: input.programId,
        sourceId: input.sourceId,
        startedAt: input.now,
        status: "rejected",
        reason: valid.reason,
        checkedAtUpdated: false,
      });
      return valid;
    }
    const previous = this.latest(input.programId);
    const version: ProgramVersion = {
      versionNumber: (previous?.versionNumber ?? 0) + 1,
      importKey: input.importKey,
      programId: input.programId,
      bankId: input.bankId,
      programName: input.programName,
      dataset: input.dataset,
      sourceId: input.sourceId,
      sourceUrl: input.sourceUrl,
      observedAt: input.observedAt,
      checkedAt: input.observedAt,
      reviewStatus: "needs_review",
      verificationStatus: "unconfirmed",
      propertyKinds: [...input.propertyKinds],
      terms: input.terms,
      evidenceIds: [...input.evidenceIds],
      confirmation: null,
      publication: null,
    };
    const history = this.programs.get(input.programId) ?? [];
    history.push(version);
    this.programs.set(input.programId, history);
    this.importKeys.add(input.importKey);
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
    return { ok: true, duplicate: false, version };
  }

  confirmVersion(input: {
    readonly programId: string;
    readonly versionNumber: number;
    readonly grant: unknown;
    readonly evidenceIds: readonly string[];
    readonly confirmedAt: string;
    readonly now: string;
  }): { readonly ok: true } | { readonly ok: false; readonly reason: string } {
    if (!isReviewerGrant(input.grant)) {
      return { ok: false, reason: "reviewer_grant_required" };
    }
    if (input.evidenceIds.length === 0) {
      return { ok: false, reason: "evidence_required" };
    }
    const version = this.history(input.programId).find(
      (item) => item.versionNumber === input.versionNumber,
    );
    if (!version) return { ok: false, reason: "version_missing" };
    if (version.dataset !== "operator") {
      return { ok: false, reason: "synthetic_data_cannot_be_published" };
    }
    if (Date.parse(input.confirmedAt) > Date.parse(input.now)) {
      return { ok: false, reason: "datetime_in_future" };
    }
    version.confirmation = {
      versionNumber: version.versionNumber,
      reviewerId: input.grant.reviewerId,
      evidenceIds: [...input.evidenceIds],
      confirmedAt: input.confirmedAt,
    };
    version.reviewStatus = "confirmed";
    version.verificationStatus = "confirmed";
    return { ok: true };
  }

  approvePublication(input: {
    readonly programId: string;
    readonly versionNumber: number;
    readonly grant: unknown;
    readonly approvedAt: string;
    readonly now: string;
  }): { readonly ok: true } | { readonly ok: false; readonly reason: string } {
    if (!isReviewerGrant(input.grant)) {
      return { ok: false, reason: "reviewer_grant_required" };
    }
    const version = this.history(input.programId).find(
      (item) => item.versionNumber === input.versionNumber,
    );
    if (!version?.confirmation || version.confirmation.versionNumber !== input.versionNumber) {
      return { ok: false, reason: "confirmation_required" };
    }
    if (version.dataset !== "operator") {
      return { ok: false, reason: "synthetic_data_cannot_be_published" };
    }
    if (this.latest(input.programId)?.versionNumber !== input.versionNumber) {
      return { ok: false, reason: "not_current_version" };
    }
    if (!this.fresh(version, input.now)) {
      return { ok: false, reason: "stale_or_future_check" };
    }
    version.publication = {
      versionNumber: version.versionNumber,
      reviewerId: input.grant.reviewerId,
      approvedAt: input.approvedAt,
    };
    version.reviewStatus = "publication_approved";
    return { ok: true };
  }

  markConflict(input: {
    readonly programId: string;
    readonly at: string;
    readonly field: (typeof SUBSTANTIAL_FIELDS)[number];
    readonly other: unknown;
  }): { readonly ok: true } | { readonly ok: false; readonly reason: string } {
    const current = this.latest(input.programId);
    if (!current) return { ok: false, reason: "program_missing" };
    const conflicted: ProgramVersion = {
      ...current,
      versionNumber: current.versionNumber + 1,
      importKey: `${current.importKey}:conflict:${input.at}`,
      observedAt: input.at,
      reviewStatus: "conflicting",
      verificationStatus: "conflicting",
      confirmation: null,
      publication: null,
    };
    this.programs.get(input.programId)?.push(conflicted);
    this.changes.push({
      programId: input.programId,
      fromVersion: current.versionNumber,
      toVersion: conflicted.versionNumber,
      field: input.field,
      previous: current.terms[input.field],
      next: input.other,
      at: input.at,
    });
    return { ok: true };
  }

  private fresh(version: ProgramVersion, now: string): boolean {
    if (!version.checkedAt) return false;
    const checked = Date.parse(version.checkedAt);
    const current = Date.parse(now);
    if (Number.isNaN(checked) || Number.isNaN(current)) return false;
    if (checked > current) return false;
    return current - checked <= MORTGAGE_RATE_TTL_HOURS * 60 * 60 * 1000;
  }

  private recordChanges(previous: ProgramVersion, next: ProgramVersion): void {
    for (const field of SUBSTANTIAL_FIELDS) {
      const before = JSON.stringify(previous.terms[field]);
      const after = JSON.stringify(next.terms[field]);
      if (before === after) continue;
      this.changes.push({
        programId: next.programId,
        fromVersion: previous.versionNumber,
        toVersion: next.versionNumber,
        field,
        previous: previous.terms[field],
        next: next.terms[field],
        at: next.observedAt,
      });
    }
  }

  private nextId(prefix: string): string {
    this.sequence += 1;
    return `${prefix}_${this.sequence}`;
  }
}

export function publicSnapshot(
  store: MortgageConditionStore,
  programIds: readonly string[],
  now: string,
): readonly PublicProgramSnapshot[] {
  const published: PublicProgramSnapshot[] = [];
  for (const programId of programIds) {
    const version = store.latest(programId);
    if (!version) continue;
    if (version.dataset !== "operator") continue;
    if (version.reviewStatus !== "publication_approved") continue;
    if (version.verificationStatus !== "confirmed") continue;
    if (version.publication?.versionNumber !== version.versionNumber) continue;
    if (version.confirmation?.versionNumber !== version.versionNumber) continue;
    if (!version.checkedAt) continue;
    const checked = Date.parse(version.checkedAt);
    const current = Date.parse(now);
    if (Number.isNaN(checked) || checked > current) continue;
    if (current - checked > MORTGAGE_RATE_TTL_HOURS * 60 * 60 * 1000) continue;
    if (version.terms.rate.kind !== "fixed") continue;
    if (version.terms.downPaymentMinPercent.state !== "value") continue;
    if (version.terms.termMonthsMax.state !== "value") continue;
    if (version.terms.rateConditions.length === 0) continue;
    published.push({
      bankId: version.bankId,
      programId: version.programId,
      programName: version.programName,
      sourceUrl: version.sourceUrl,
      checkedAt: version.checkedAt,
      ratePercent: version.terms.rate.percent,
      downPaymentPercent: version.terms.downPaymentMinPercent.value,
      termYearsMax: version.terms.termMonthsMax.value / 12,
      propertyKinds: version.propertyKinds,
      regionScope: version.terms.regionalLimits.join("; ") || "не указан",
      conditions: version.terms.rateConditions,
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
    if (query.regionScope && !item.regionScope.includes(query.regionScope)) return false;
    if (query.propertyKind && !item.propertyKinds.includes(query.propertyKind)) return false;
    if (query.maxRatePercent !== undefined && item.ratePercent > query.maxRatePercent) return false;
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
