/**
 * Preliminary annuity estimate for the public mortgage page.
 * Domain financing records a payment that a source already stated.
 * It does not compute one, so this module is the calculator.
 * Nothing here is a bank offer or a full loan cost (ПСК).
 */

export const EXAMPLE_MORTGAGE_INPUT = {
  propertyPrice: 6_000_000,
  downPaymentAmount: 1_800_000,
  annualRatePercent: 12,
  termYears: 20,
  oneTimeExpenses: 0,
  annualInsurance: 0,
} as const;

export const MORTGAGE_LIMITS = {
  propertyPrice: { min: 300_000, max: 100_000_000 },
  annualRatePercent: { min: 0, max: 40 },
  termYears: { min: 1, max: 30 },
  oneTimeExpenses: { min: 0, max: 50_000_000 },
  annualInsurance: { min: 0, max: 5_000_000 },
  downPaymentPercent: { min: 0, max: 100 },
} as const;

export type MortgageScenarioInput = {
  propertyPrice: number;
  downPaymentAmount: number;
  annualRatePercent: number;
  termYears: number;
  oneTimeExpenses: number;
  annualInsurance: number;
};

export type MortgageScenario = {
  propertyPrice: number;
  downPaymentAmount: number;
  downPaymentPercent: number;
  loanAmount: number;
  months: number;
  monthlyRate: number;
  monthlyPayment: number;
  totalInterest: number;
  totalLoanPayments: number;
  oneTimeExpenses: number;
  insuranceTotal: number;
  additionalExpenses: number;
  totalAcquisitionCost: number;
};

export type MortgageCalculation =
  | { ok: true; scenario: MortgageScenario }
  | { ok: false; message: string };

export type ScenarioDifference = {
  downPaymentAmount: number;
  loanAmount: number;
  months: number;
  annualRatePercent: number;
  monthlyPayment: number;
  totalInterest: number;
  totalAcquisitionCost: number;
};

const finite = (value: number): boolean => Number.isFinite(value);

export function roundRubles(value: number): number {
  return Math.round(value);
}

/** Monthly annuity. Exact until the caller rounds for display. */
export function annuityPayment(
  principal: number,
  monthlyRate: number,
  months: number,
): number {
  if (principal === 0) return 0;
  if (monthlyRate === 0) return principal / months;
  return (principal * monthlyRate) / (1 - (1 + monthlyRate) ** -months);
}

export function downPaymentAmountFromPercent(
  propertyPrice: number,
  percent: number,
): number {
  return (propertyPrice * percent) / 100;
}

export function downPaymentPercentFromAmount(
  propertyPrice: number,
  amount: number,
): number {
  if (propertyPrice === 0) return Number.NaN;
  return (amount / propertyPrice) * 100;
}

export function calculateMortgage(
  input: MortgageScenarioInput,
): MortgageCalculation {
  const {
    propertyPrice,
    downPaymentAmount,
    annualRatePercent,
    termYears,
    oneTimeExpenses,
    annualInsurance,
  } = input;

  if (
    !finite(propertyPrice) ||
    !finite(downPaymentAmount) ||
    !finite(annualRatePercent) ||
    !finite(termYears) ||
    !finite(oneTimeExpenses) ||
    !finite(annualInsurance)
  ) {
    return { ok: false, message: "Введите числа в допустимых пределах." };
  }

  const months = termYears * 12;
  if (
    propertyPrice < MORTGAGE_LIMITS.propertyPrice.min ||
    propertyPrice > MORTGAGE_LIMITS.propertyPrice.max ||
    downPaymentAmount < 0 ||
    downPaymentAmount > propertyPrice ||
    annualRatePercent < MORTGAGE_LIMITS.annualRatePercent.min ||
    annualRatePercent > MORTGAGE_LIMITS.annualRatePercent.max ||
    termYears < MORTGAGE_LIMITS.termYears.min ||
    termYears > MORTGAGE_LIMITS.termYears.max ||
    !Number.isInteger(months) ||
    months < 1 ||
    oneTimeExpenses < MORTGAGE_LIMITS.oneTimeExpenses.min ||
    oneTimeExpenses > MORTGAGE_LIMITS.oneTimeExpenses.max ||
    annualInsurance < MORTGAGE_LIMITS.annualInsurance.min ||
    annualInsurance > MORTGAGE_LIMITS.annualInsurance.max
  ) {
    return { ok: false, message: "Проверьте стоимость, взнос, ставку и срок." };
  }

  const loanAmount = propertyPrice - downPaymentAmount;
  const monthlyRate = annualRatePercent / 100 / 12;
  const monthlyPayment = annuityPayment(loanAmount, monthlyRate, months);
  const totalLoanPayments = monthlyPayment * months;
  const totalInterest = totalLoanPayments - loanAmount;
  const insuranceTotal = annualInsurance * termYears;
  const additionalExpenses = oneTimeExpenses + insuranceTotal;

  if (
    ![
      loanAmount,
      monthlyPayment,
      totalLoanPayments,
      totalInterest,
      additionalExpenses,
    ].every((value) => finite(value) && value >= 0)
  ) {
    return { ok: false, message: "Расчёт не может быть выполнен для этих значений." };
  }

  return {
    ok: true,
    scenario: {
      propertyPrice,
      downPaymentAmount,
      downPaymentPercent: downPaymentPercentFromAmount(
        propertyPrice,
        downPaymentAmount,
      ),
      loanAmount,
      months,
      monthlyRate,
      monthlyPayment,
      totalInterest,
      totalLoanPayments,
      oneTimeExpenses,
      insuranceTotal,
      additionalExpenses,
      totalAcquisitionCost:
        downPaymentAmount + totalLoanPayments + additionalExpenses,
    },
  };
}

/** Numeric difference of the second scenario minus the first. Neither is preferred. */
export function compareMortgageScenarios(
  first: MortgageScenario,
  second: MortgageScenario,
): ScenarioDifference {
  return {
    downPaymentAmount: second.downPaymentAmount - first.downPaymentAmount,
    loanAmount: second.loanAmount - first.loanAmount,
    months: second.months - first.months,
    annualRatePercent:
      (second.monthlyRate - first.monthlyRate) * 12 * 100,
    monthlyPayment: second.monthlyPayment - first.monthlyPayment,
    totalInterest: second.totalInterest - first.totalInterest,
    totalAcquisitionCost:
      second.totalAcquisitionCost - first.totalAcquisitionCost,
  };
}
