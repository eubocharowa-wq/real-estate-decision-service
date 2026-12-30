import { describe, expect, it } from "vitest";

import {
  CRIMEA_SBER_PROGRAM,
  EXAMPLE_MORTGAGE_INPUT,
  annuityPayment,
  calculateCrimeaProgram,
  calculateMortgage,
  compareMortgageScenarios,
  crimeaExampleInput,
  crimeaSubsidyOpen,
  downPaymentAmountFromPercent,
  downPaymentPercentFromAmount,
  minimumDownPaymentRubles,
  roundRubles,
} from "../../src/mortgage-calculator/calculate";

const example = () => calculateMortgage({ ...EXAMPLE_MORTGAGE_INPUT });

describe("mortgage annuity", () => {
  it("uses the standard annuity formula without early rounding", () => {
    const result = example();
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const principal = 4_200_000;
    const monthlyRate = 0.12 / 12;
    const expected = annuityPayment(principal, monthlyRate, 240);
    expect(result.scenario.loanAmount).toBe(principal);
    expect(result.scenario.monthlyPayment).toBe(expected);
    expect(result.scenario.monthlyPayment).not.toBe(
      roundRubles(result.scenario.monthlyPayment),
    );
    expect(result.scenario.totalInterest).toBe(
      result.scenario.monthlyPayment * 240 - principal,
    );
    expect(roundRubles(result.scenario.monthlyPayment)).toBe(
      Math.round(expected),
    );
  });

  it("divides the loan evenly when the rate is zero", () => {
    const result = calculateMortgage({
      ...EXAMPLE_MORTGAGE_INPUT,
      annualRatePercent: 0,
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.scenario.monthlyPayment).toBe(4_200_000 / 240);
    expect(result.scenario.totalInterest).toBe(0);
  });

  it("returns zero loan figures when the down payment is 100 percent", () => {
    const result = calculateMortgage({
      ...EXAMPLE_MORTGAGE_INPUT,
      downPaymentAmount: 6_000_000,
    });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.scenario.loanAmount).toBe(0);
    expect(result.scenario.monthlyPayment).toBe(0);
    expect(result.scenario.totalInterest).toBe(0);
    expect(result.scenario.totalLoanPayments).toBe(0);
  });

  it("changes the payment when the term changes", () => {
    const shorter = calculateMortgage({
      ...EXAMPLE_MORTGAGE_INPUT,
      termYears: 10,
    });
    const longer = example();
    expect(shorter.ok && longer.ok).toBe(true);
    if (!shorter.ok || !longer.ok) return;
    expect(shorter.scenario.monthlyPayment).toBeGreaterThan(
      longer.scenario.monthlyPayment,
    );
    expect(shorter.scenario.totalInterest).toBeLessThan(
      longer.scenario.totalInterest,
    );
  });

  it("changes the payment when the rate changes", () => {
    const lower = calculateMortgage({
      ...EXAMPLE_MORTGAGE_INPUT,
      annualRatePercent: 8,
    });
    const higher = example();
    expect(lower.ok && higher.ok).toBe(true);
    if (!lower.ok || !higher.ok) return;
    expect(lower.scenario.monthlyPayment).toBeLessThan(
      higher.scenario.monthlyPayment,
    );
  });

  it("keeps the down payment amount and percent in sync", () => {
    expect(downPaymentAmountFromPercent(6_000_000, 30)).toBe(1_800_000);
    expect(downPaymentPercentFromAmount(6_000_000, 1_800_000)).toBe(30);
    expect(downPaymentAmountFromPercent(5_000_000, 30)).toBe(1_500_000);
  });

  it("rejects a negative loan, a bad term, and non-finite values", () => {
    expect(
      calculateMortgage({
        ...EXAMPLE_MORTGAGE_INPUT,
        downPaymentAmount: 7_000_000,
      }).ok,
    ).toBe(false);
    expect(
      calculateMortgage({ ...EXAMPLE_MORTGAGE_INPUT, termYears: 0 }).ok,
    ).toBe(false);
    expect(
      calculateMortgage({ ...EXAMPLE_MORTGAGE_INPUT, annualRatePercent: -1 })
        .ok,
    ).toBe(false);
    expect(
      calculateMortgage({
        ...EXAMPLE_MORTGAGE_INPUT,
        propertyPrice: Number.POSITIVE_INFINITY,
      }).ok,
    ).toBe(false);
    expect(
      calculateMortgage({
        ...EXAMPLE_MORTGAGE_INPUT,
        propertyPrice: Number.NaN,
      }).ok,
    ).toBe(false);
  });

  it("adds one-time costs and insurance without changing the monthly loan payment", () => {
    const base = example();
    const withExtras = calculateMortgage({
      ...EXAMPLE_MORTGAGE_INPUT,
      oneTimeExpenses: 100_000,
      annualInsurance: 12_000,
    });
    expect(base.ok && withExtras.ok).toBe(true);
    if (!base.ok || !withExtras.ok) return;
    expect(withExtras.scenario.monthlyPayment).toBe(
      base.scenario.monthlyPayment,
    );
    expect(withExtras.scenario.insuranceTotal).toBe(12_000 * 20);
    expect(withExtras.scenario.additionalExpenses).toBe(100_000 + 240_000);
    expect(withExtras.scenario.totalAcquisitionCost).toBe(
      base.scenario.totalAcquisitionCost + 340_000,
    );
  });

  it("compares scenarios without choosing a winner", () => {
    const first = example();
    const second = calculateMortgage({
      ...EXAMPLE_MORTGAGE_INPUT,
      annualRatePercent: 10,
      termYears: 15,
    });
    expect(first.ok && second.ok).toBe(true);
    if (!first.ok || !second.ok) return;
    const difference = compareMortgageScenarios(
      first.scenario,
      second.scenario,
    );
    expect(difference.monthlyPayment).toBeLessThan(0);
    expect(difference.months).toBe(-60);
    expect(difference).not.toHaveProperty("winner");
  });

  it("calculates the checked Crimea example only inside the subsidy term", () => {
    const input = crimeaExampleInput();
    const result = calculateCrimeaProgram(input);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.scenario.downPaymentAmount).toBe(1_206_000);
    expect(result.scenario.loanAmount).toBe(4_794_000);
    expect(roundRubles(result.scenario.monthlyPayment)).toBe(45_814);
    expect(result.scenario.monthlyRate * 12 * 100).toBeCloseTo(8, 6);

    const longer = calculateCrimeaProgram({ ...input, termYears: 16 });
    expect(longer.ok).toBe(false);
    if (!longer.ok) expect(longer.message).toContain("15 лет");

    const overLimit = calculateCrimeaProgram({
      ...input,
      propertyPrice: 12_000_000,
      downPaymentAmount: 2_412_000,
    });
    expect(overLimit.ok).toBe(false);
    if (!overLimit.ok) expect(overLimit.message).toContain("8 000 000");

    const exactLimit = calculateCrimeaProgram({
      propertyPrice: 10_012_516,
      downPaymentAmount: 2_012_516,
      annualRatePercent: 8,
      termYears: 15,
      oneTimeExpenses: 0,
      annualInsurance: 0,
    });
    expect(exactLimit.ok).toBe(true);
    if (exactLimit.ok) expect(exactLimit.scenario.loanAmount).toBe(8_000_000);

    const oneRubleOver = calculateCrimeaProgram({
      propertyPrice: 10_012_517,
      downPaymentAmount: 2_012_516,
      annualRatePercent: 8,
      termYears: 15,
      oneTimeExpenses: 0,
      annualInsurance: 0,
    });
    expect(oneRubleOver.ok).toBe(false);

    const displayedAsMinimum = calculateCrimeaProgram({
      ...input,
      downPaymentAmount: 1_205_999,
    });
    expect(displayedAsMinimum.ok).toBe(false);
    if (!displayedAsMinimum.ok) {
      expect(displayedAsMinimum.message).toMatch(/1[\s\u00a0]206[\s\u00a0]000/);
      expect(displayedAsMinimum.message).toContain("Не хватает");
      expect(displayedAsMinimum.message).not.toContain("20,1000");
    }

    expect(minimumDownPaymentRubles(6_000_400, 20.1)).toBe(1_206_081);
    const shortByOneRuble = calculateCrimeaProgram({
      propertyPrice: 6_000_400,
      downPaymentAmount: 1_206_080,
      annualRatePercent: 8,
      termYears: 15,
      oneTimeExpenses: 0,
      annualInsurance: 0,
    });
    expect(shortByOneRuble.ok).toBe(false);
    if (!shortByOneRuble.ok) {
      expect(shortByOneRuble.message).toMatch(/1[\s\u00a0]206[\s\u00a0]081/);
      expect(shortByOneRuble.message).toMatch(/1[\s\u00a0]₽/);
      expect(shortByOneRuble.message).not.toMatch(/20,1000/);
    }
    expect(
      calculateCrimeaProgram({
        propertyPrice: 6_000_400,
        downPaymentAmount: 1_206_081,
        annualRatePercent: 8,
        termYears: 15,
        oneTimeExpenses: 0,
        annualInsurance: 0,
      }).ok,
    ).toBe(true);

    expect(crimeaSubsidyOpen(new Date("2026-12-12T12:00:00+03:00"))).toBe(true);
    expect(crimeaSubsidyOpen(new Date("2027-05-01T00:00:00+03:00"))).toBe(
      false,
    );
    expect(CRIMEA_SBER_PROGRAM.checkedOn).toBe("2026-12-30");
  });

  it("rounds displayed money to the nearest ruble only at the end", () => {
    expect(roundRubles(10.5)).toBe(11);
    expect(roundRubles(10.4)).toBe(10);
    const result = example();
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const roundedPayment = roundRubles(result.scenario.monthlyPayment);
    expect(roundedPayment * 240 - 4_200_000).not.toBe(
      roundRubles(result.scenario.totalInterest),
    );
  });
});
