import {
  MortgageConditionStore,
  observedValue,
  publicSnapshot,
  type ObservedNumber,
} from "./store";

const SYNTHETIC_RATE = 9.9;
const UPDATED_RATE = 8.5;

function isNumericValue(value: ObservedNumber): boolean {
  return value.state === "value";
}

/**
 * Demonstration on invented figures.
 * The bank name and rates are fixtures, not a market offer.
 */
export function runSyntheticDemonstration() {
  const store = new MortgageConditionStore();
  const base = {
    programId: "test_program_new_build",
    bankId: "test_bank",
    programName: "Тестовая программа, не предложение банка",
    dataset: "synthetic" as const,
    sourceId: "test_bank_manual",
    sourceUrl: "https://example.test/mortgage",
    propertyKinds: ["new_build"],
    regionScope: "example",
    conditions: ["Только для автоматической проверки. Не публиковать."],
    oneTimeExpenses: { state: "unknown" as const },
    annualInsurance: { state: "absent" as const },
    downPaymentPercent: observedValue(20),
    termYearsMax: observedValue(20),
  };
  const first = store.observe({
    ...base,
    actor: "agent",
    requestedStatus: "needs_review",
    observedAt: "2026-12-01T08:00:00+03:00",
    ratePercent: observedValue(SYNTHETIC_RATE),
  });
  const agentPublish = store.observe({
    ...base,
    actor: "agent",
    requestedStatus: "publication_approved",
    observedAt: "2026-12-02T08:00:00+03:00",
    ratePercent: observedValue(SYNTHETIC_RATE),
  });
  const unavailable = store.recordUnavailable({
    programId: base.programId,
    sourceId: base.sourceId,
    at: "2026-12-03T08:00:00+03:00",
  });
  const second = store.observe({
    ...base,
    actor: "agent",
    requestedStatus: "extracted",
    observedAt: "2026-12-04T08:00:00+03:00",
    ratePercent: observedValue(UPDATED_RATE),
  });
  const conflict = store.markConflict({
    programId: base.programId,
    at: "2026-12-05T08:00:00+03:00",
    field: "ratePercent",
    other: observedValue(7),
  });
const zeroDown = observedValue(0);
  const unknownDown: ObservedNumber = { state: "unknown" };
  const absentDown: ObservedNumber = { state: "absent" };
  return {
    store,
    first,
    agentPublish,
    unavailable,
    second,
    conflict,
    checkedAtAfterOutage: store.history(base.programId)[0]?.checkedAt ?? null,
    versions: store.history(base.programId).map((version) => version.versionNumber),
    snapshot: publicSnapshot(store, [base.programId]),
    zeroIsValue: isNumericValue(zeroDown) && zeroDown.state === "value" && zeroDown.value === 0,
    unknownIsNotZero: !isNumericValue(unknownDown),
    absentIsNotZero: !isNumericValue(absentDown),
  };
}
