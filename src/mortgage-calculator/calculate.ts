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
  { ok: true; scenario: MortgageScenario } | { ok: false; message: string };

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

/** Whole rubles that are never below the exact share of the price. */
export function wholeRublesUp(value: number): number {
  return Math.ceil(value - 1e-9);
}

export function minimumDownPaymentRubles(
  propertyPrice: number,
  percent: number,
): number {
  return wholeRublesUp(downPaymentAmountFromPercent(propertyPrice, percent));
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
    return {
      ok: false,
      message: "Расчёт не может быть выполнен для этих значений.",
    };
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

/**
 * Sber regional mortgage for Crimea and Sevastopol, checked 12.12.2026.
 * The 8% figure is the subsidised rate for up to 15 years, not a 30-year rate.
 */
export const CRIMEA_SBER_PROGRAM = {
  title: "Региональная ипотека Сбера · Крым и Севастополь",
  annualRatePercent: 8,
  loanAmount: { min: 300_000, max: 8_000_000 },
  downPaymentMinPercent: 20.1,
  subsidyYears: 15,
  checkedOn: "2026-12-30",
  contractDeadline: "2027-04-30",
  pricePerSquareMeterMax: 350_000,
  examplePropertyPrice: 6_000_000,
} as const;

const crimeaDeadline = Date.parse("2027-04-30T23:59:59+03:00");

/** The subsidised offer stays available through the published contract deadline. */
export function crimeaSubsidyOpen(today: Date = new Date()): boolean {
  return today.getTime() <= crimeaDeadline;
}

export function crimeaExampleInput(): MortgageScenarioInput {
  const propertyPrice = CRIMEA_SBER_PROGRAM.examplePropertyPrice;
  return {
    propertyPrice,
    downPaymentAmount: minimumDownPaymentRubles(
      propertyPrice,
      CRIMEA_SBER_PROGRAM.downPaymentMinPercent,
    ),
    annualRatePercent: CRIMEA_SBER_PROGRAM.annualRatePercent,
    termYears: CRIMEA_SBER_PROGRAM.subsidyYears,
    oneTimeExpenses: 0,
    annualInsurance: 0,
  };
}

function rubles(value: number): string {
  return new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(
    roundRubles(value),
  );
}

/** Program annuity. A failed check returns no scenario, so a previous result is not reused. */
export function calculateCrimeaProgram(
  input: MortgageScenarioInput,
): MortgageCalculation {
  const {
    propertyPrice,
    downPaymentAmount,
    termYears,
    oneTimeExpenses,
    annualInsurance,
  } = input;

  if (
    !finite(propertyPrice) ||
    !finite(downPaymentAmount) ||
    !finite(termYears) ||
    !finite(oneTimeExpenses) ||
    !finite(annualInsurance)
  ) {
    return { ok: false, message: "Введите числа в допустимых пределах." };
  }

  if (termYears > CRIMEA_SBER_PROGRAM.subsidyYears) {
    return {
      ok: false,
      message:
        "Льготную ставку 8% можно рассчитать только на срок до 15 лет. Государственное субсидирование действует до 15 лет с даты договора. Ставка после этого срока определяется договором, поэтому платёж на больший срок под 8% здесь не показывается.",
    };
  }

  const priced = calculateMortgage({
    ...input,
    annualRatePercent: CRIMEA_SBER_PROGRAM.annualRatePercent,
  });
  if (!priced.ok) return priced;

  const minimumDownPayment = minimumDownPaymentRubles(
    propertyPrice,
    CRIMEA_SBER_PROGRAM.downPaymentMinPercent,
  );
  if (downPaymentAmount + 1e-9 < minimumDownPayment) {
    const missing = wholeRublesUp(minimumDownPayment - downPaymentAmount);
    return {
      ok: false,
      message: `Для этой стоимости минимальный первоначальный взнос составляет ${rubles(minimumDownPayment)} ₽. Не хватает ${rubles(missing)} ₽.`,
    };
  }

  const loanAmount = priced.scenario.loanAmount;
  if (loanAmount < CRIMEA_SBER_PROGRAM.loanAmount.min) {
    return {
      ok: false,
      message: `Сумма кредита ${rubles(loanAmount)} ₽ ниже минимума программы 300 000 ₽.`,
    };
  }
  if (loanAmount > CRIMEA_SBER_PROGRAM.loanAmount.max) {
    return {
      ok: false,
      message: `Сумма кредита ${rubles(loanAmount)} ₽ выше предела программы 8 000 000 ₽.`,
    };
  }

  return priced;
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
    annualRatePercent: (second.monthlyRate - first.monthlyRate) * 12 * 100,
    monthlyPayment: second.monthlyPayment - first.monthlyPayment,
    totalInterest: second.totalInterest - first.totalInterest,
    totalAcquisitionCost:
      second.totalAcquisitionCost - first.totalAcquisitionCost,
  };
}
