import { MortgageConditionStore, observedValue, publicSnapshot } from "./store";

/**
 * Synthetic walk-through of versioning. These figures are not bank terms.
 */
export function runSyntheticDemonstration() {
  const store = new MortgageConditionStore();
  const now = "2026-12-11T12:00:00+03:00";
  const terms = {
    rate: { kind: "fixed" as const, percent: 9.9 },
    rateConditions: ["Фикстура, не публиковать."],
    psk: { state: "unknown" as const },
    loanAmountMin: { state: "unknown" as const },
    loanAmountMax: { state: "unknown" as const },
    downPaymentMinPercent: observedValue(20),
    downPaymentMaxPercent: { state: "unknown" as const },
    termMonthsMin: { state: "unknown" as const },
    termMonthsMax: observedValue(240),
    borrowerRequirements: [],
    propertyRequirements: [],
    regionalLimits: [],
    insurance: [],
    effectiveFrom: null,
    effectiveUntil: null,
    programStatus: "listed" as const,
    fieldSources: {
      rate: "https://example.test/mortgage",
    },
  };
  const first = store.observe({
    importKey: "fixture-v1",
    programId: "test_program_new_build",
    bankId: "test_bank",
    programName: "Тестовая программа, не предложение банка",
    dataset: "synthetic",
    sourceId: "test_bank_manual",
    sourceUrl: "https://example.test/mortgage",
    observedAt: "2026-12-01T08:00:00+03:00",
    now,
    propertyKinds: ["new_build"],
    terms,
    evidenceIds: ["evidence:fixture"],
  });
  const second = store.observe({
    importKey: "fixture-v2",
    programId: "test_program_new_build",
    bankId: "test_bank",
    programName: "Тестовая программа, не предложение банка",
    dataset: "synthetic",
    sourceId: "test_bank_manual",
    sourceUrl: "https://example.test/mortgage",
    observedAt: "2026-12-04T08:00:00+03:00",
    now,
    propertyKinds: ["new_build"],
    terms: { ...terms, rate: { kind: "fixed", percent: 8.5 } },
    evidenceIds: ["evidence:fixture"],
  });
  const unavailable = store.recordUnavailable({
    programId: "test_program_new_build",
    bankId: "test_bank",
    sourceId: "test_bank_manual",
    at: "2026-12-03T08:00:00+03:00",
  });
  const conflict = store.markConflict({
    programId: "test_program_new_build",
    at: "2026-12-05T08:00:00+03:00",
    field: "rate",
    other: { kind: "fixed", percent: 7 },
  });
  const publishAttempt = store.approvePublication({
    programId: "test_program_new_build",
    versionNumber: 1,
    grant: { reviewerId: "agent" },
    approvedAt: now,
    now,
  });
  return {
    store,
    first,
    second,
    unavailable,
    conflict,
    publishAttempt,
    checkedAtAfterOutage: store.history("test_program_new_build")[0]?.checkedAt ?? null,
    snapshot: publicSnapshot(store, ["test_program_new_build"], now),
  };
}
