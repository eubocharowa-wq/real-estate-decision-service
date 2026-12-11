import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { calculateMortgage } from "../../src/mortgage-calculator/calculate";
import {
  COMMUNITY_AUTOPUBLISH,
  MORTGAGE_INTELLIGENCE_SCHEDULE,
  MORTGAGE_SOURCES,
  MortgageConditionStore,
  calculatorInputFromPublication,
  observedValue,
  previewPublishedPayment,
  publicSnapshot,
  refuseCommunityPublish,
  runMortgageIntelligenceSchedule,
  runSyntheticDemonstration,
  scheduleGuard,
} from "../../src/mortgage-intelligence";

describe("mortgage intelligence", () => {
  it("keeps every registered source on manual access", () => {
    expect(MORTGAGE_SOURCES.length).toBeGreaterThanOrEqual(21);
    expect(
      MORTGAGE_SOURCES.every(
        (source) =>
          source.networkCollection === "not_approved" &&
          source.allowedMethod === "manual",
      ),
    ).toBe(true);
    expect(MORTGAGE_SOURCES.map((source) => source.id)).toEqual(
      expect.arrayContaining(["sber", "vtb", "domrf_bank", "cbr", "pravo"]),
    );
  });

  it("versions a change and blocks an agent from publishing it", () => {
    const demo = runSyntheticDemonstration();
    expect(demo.first.ok).toBe(true);
    expect(demo.agentPublish).toEqual({
      ok: false,
      reason: "agent_cannot_confirm_or_publish",
    });
    expect(demo.unavailable.checkedAtUpdated).toBe(false);
    expect(demo.checkedAtAfterOutage).toBe("2026-12-01T08:00:00+03:00");
    expect(demo.second.ok).toBe(true);
    expect(demo.store.changeLog()).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          field: "ratePercent",
          previous: { state: "value", value: 9.9 },
          next: { state: "value", value: 8.5 },
        }),
      ]),
    );
    expect(demo.store.history("test_program_new_build")[0]?.ratePercent).toEqual({
      state: "value",
      value: 9.9,
    });
    expect(demo.store.latest("test_program_new_build")?.reviewStatus).toBe(
      "conflicting",
    );
    expect(demo.snapshot).toEqual([]);
    expect(demo.zeroIsValue).toBe(true);
    expect(JSON.stringify(demo.snapshot)).not.toContain("9.9");
  });

  it("publishes only a reviewer-approved operator record and can filter it", () => {
    const store = new MortgageConditionStore();
    const saved = store.observe({
      actor: "reviewer",
      requestedStatus: "publication_approved",
      programId: "operator_program",
      bankId: "sber",
      programName: "Проверка механизма",
      dataset: "operator",
      sourceId: "sber",
      sourceUrl: "https://www.sberbank.ru/ru/person/credits/home",
      observedAt: "2026-12-11T08:00:00+03:00",
      ratePercent: observedValue(16),
      downPaymentPercent: observedValue(20.1),
      termYearsMax: observedValue(20),
      oneTimeExpenses: observedValue(0),
      annualInsurance: { state: "unknown" },
      propertyKinds: ["new_build"],
      regionScope: "all",
      conditions: ["Ставка в тесте механизма, не для страницы."],
    });
    expect(saved.ok).toBe(true);
    const published = publicSnapshot(store, ["operator_program"]);
    expect(published).toHaveLength(1);
    expect(
      publicSnapshot(store, ["operator_program"]).some(
        (item) => item.programId === "test_program_new_build",
      ),
    ).toBe(false);
    store.markStale("operator_program", "2026-12-13T08:00:00+03:00", 24);
    expect(publicSnapshot(store, ["operator_program"])).toEqual([]);
  });

  it("does not turn unknown expenses into a calculator input", () => {
    const input = calculatorInputFromPublication(
      {
        bankId: "sber",
        programId: "operator_program",
        programName: "Проверка механизма",
        sourceUrl: "https://www.sberbank.ru/ru/person/credits/home",
        checkedAt: "2026-12-11T08:00:00+03:00",
        ratePercent: 16,
        downPaymentPercent: 20,
        termYearsMax: 20,
        propertyKinds: ["new_build"],
        regionScope: "all",
        conditions: ["Условие указано."],
      },
      6_000_000,
      { oneTimeExpenses: null, annualInsurance: null },
    );
    expect(input).toBeNull();
    const ready = calculatorInputFromPublication(
      {
        bankId: "sber",
        programId: "operator_program",
        programName: "Проверка механизма",
        sourceUrl: "https://www.sberbank.ru/ru/person/credits/home",
        checkedAt: "2026-12-11T08:00:00+03:00",
        ratePercent: 12,
        downPaymentPercent: 30,
        termYearsMax: 20,
        propertyKinds: ["new_build"],
        regionScope: "all",
        conditions: ["Условие указано."],
      },
      6_000_000,
      { oneTimeExpenses: 0, annualInsurance: 0 },
    );
    expect(ready).not.toBeNull();
    if (!ready) return;
    const direct = calculateMortgage(ready);
    const preview = previewPublishedPayment(
      {
        bankId: "sber",
        programId: "operator_program",
        programName: "Проверка механизма",
        sourceUrl: "https://www.sberbank.ru/ru/person/credits/home",
        checkedAt: "2026-12-11T08:00:00+03:00",
        ratePercent: 12,
        downPaymentPercent: 30,
        termYearsMax: 20,
        propertyKinds: ["new_build"],
        regionScope: "all",
        conditions: ["Условие указано."],
      },
      6_000_000,
    );
    expect(direct.ok && preview.ok).toBe(true);
    if (!direct.ok || !preview.ok) return;
    expect(preview.monthlyPayment).toBe(direct.scenario.monthlyPayment);
  });

  it("keeps the scheduler and community publishing off", () => {
    expect(MORTGAGE_INTELLIGENCE_SCHEDULE.enabled).toBe(false);
    expect(MORTGAGE_INTELLIGENCE_SCHEDULE.timezone).toBe("Europe/Moscow");
    expect(MORTGAGE_INTELLIGENCE_SCHEDULE.monthlyBudgetRub).toBeNull();
    expect(runMortgageIntelligenceSchedule()).toEqual({
      ok: false,
      reason: "scheduler_disabled",
    });
    const guard = scheduleGuard({
      enabled: true,
      monthlyBudgetRub: 1000,
      maxRequestsPerRun: 10,
      alreadyRunning: true,
      minutesSinceLastRun: 10,
      minIntervalMinutes: 180,
      attempt: 4,
      maxAttempts: 3,
    });
    expect(guard.ok).toBe(false);
    if (guard.ok) return;
    expect(guard.reason).toBe("overlap");
    expect(COMMUNITY_AUTOPUBLISH).toBe(false);
    expect(refuseCommunityPublish().ok).toBe(false);
  });

  it("is not imported by the public mortgage page", () => {
    const page = readFileSync(
      "app/(public)/mortgage/page.tsx",
      "utf8",
    );
    const calculator = readFileSync(
      "app/(public)/mortgage/mortgage-calculator.tsx",
      "utf8",
    );
    expect(page).not.toContain("mortgage-intelligence");
    expect(calculator).not.toContain("mortgage-intelligence");
    expect(page).not.toContain("Тестовая программа");
  });
});
