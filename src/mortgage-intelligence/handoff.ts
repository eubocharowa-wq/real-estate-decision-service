import {
  calculateMortgage,
  downPaymentAmountFromPercent,
  type MortgageScenarioInput,
} from "../mortgage-calculator/calculate";

import type { ConditionChange, PublicProgramSnapshot } from "./store";

export const COMMUNITY_AUTOPUBLISH = false as const;

export type EditorBrief = {
  readonly audience: "editor";
  readonly items: readonly {
    readonly programName: string;
    readonly sourceUrl: string;
    readonly checkedAt: string;
    readonly conditions: readonly string[];
  }[];
};

export type LegalWatch = {
  readonly audience: "legal_monitor";
  readonly changes: readonly ConditionChange[];
};

export type WeeklyReport = {
  readonly audience: "weekly_report";
  readonly changeCount: number;
  readonly unpublishedCount: number;
};

export function editorBrief(
  snapshot: readonly PublicProgramSnapshot[],
): EditorBrief {
  return {
    audience: "editor",
    items: snapshot.map((item) => ({
      programName: item.programName,
      sourceUrl: item.sourceUrl,
      checkedAt: item.checkedAt,
      conditions: item.conditions,
    })),
  };
}

export function legalWatch(changes: readonly ConditionChange[]): LegalWatch {
  return { audience: "legal_monitor", changes };
}

export function weeklyReport(input: {
  readonly changes: readonly ConditionChange[];
  readonly observedPrograms: number;
  readonly publishedPrograms: number;
}): WeeklyReport {
  return {
    audience: "weekly_report",
    changeCount: input.changes.length,
    unpublishedCount: input.observedPrograms - input.publishedPrograms,
  };
}

export function refuseCommunityPublish(): {
  readonly ok: false;
  readonly reason: "community_autopublish_disabled";
} {
  return { ok: false, reason: "community_autopublish_disabled" };
}

/**
 * Maps an already published program onto calculator inputs.
 * The annuity formula stays in the calculator module.
 * Unknown expenses are not turned into zero.
 */
export function calculatorInputFromPublication(
  item: PublicProgramSnapshot,
  propertyPrice: number,
  expenses: {
    readonly oneTimeExpenses: number | null;
    readonly annualInsurance: number | null;
  },
): MortgageScenarioInput | null {
  if (expenses.oneTimeExpenses === null || expenses.annualInsurance === null) {
    return null;
  }
  return {
    propertyPrice,
    downPaymentAmount: downPaymentAmountFromPercent(
      propertyPrice,
      item.downPaymentPercent,
    ),
    annualRatePercent: item.ratePercent,
    termYears: item.termYearsMax,
    oneTimeExpenses: expenses.oneTimeExpenses,
    annualInsurance: expenses.annualInsurance,
  };
}

export function previewPublishedPayment(
  item: PublicProgramSnapshot,
  propertyPrice: number,
): { readonly ok: true; readonly monthlyPayment: number } | { readonly ok: false } {
  const input = calculatorInputFromPublication(item, propertyPrice, {
    oneTimeExpenses: 0,
    annualInsurance: 0,
  });
  if (!input) return { ok: false };
  const result = calculateMortgage(input);
  if (!result.ok) return { ok: false };
  return { ok: true, monthlyPayment: result.scenario.monthlyPayment };
}
