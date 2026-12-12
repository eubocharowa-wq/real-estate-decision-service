// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import { MortgageCalculator } from "../../app/(public)/mortgage/mortgage-calculator";
import {
  EXAMPLE_MORTGAGE_INPUT,
  calculateMortgage,
  roundRubles,
} from "../../src/mortgage-calculator/calculate";

afterEach(() => {
  cleanup();
});

const examplePayment = () => {
  const result = calculateMortgage({ ...EXAMPLE_MORTGAGE_INPUT });
  if (!result.ok) throw new Error("example should calculate");
  return new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(
    roundRubles(result.scenario.monthlyPayment),
  );
};

describe("mortgage calculator interaction", () => {
  it("shows the labelled example and keeps the payment local", () => {
    const { container } = render(<MortgageCalculator />);
    expect(
      screen.getByRole("heading", {
        name: "Рассчитайте будущий ипотечный платёж.",
      }),
    ).toBeDefined();
    expect(screen.getByText(/условный пример/)).toBeDefined();
    expect(screen.getByLabelText("Стоимость недвижимости").getAttribute("value") ??
      (screen.getByLabelText("Стоимость недвижимости") as HTMLInputElement).value,
    ).toBe("6000000");
    expect(screen.getByText((_, element) =>
      element?.tagName === "DD" &&
      (element.textContent ?? "").includes(examplePayment()),
    )).toBeDefined();
    expect(container.querySelector("form")).toBeNull();
    expect(screen.queryByText(/полной стоимости кредита|ПСК/)).toBeNull();
    expect(
      screen.getByRole("link", { name: "Обсудить условия ипотеки" }).getAttribute("href"),
    ).toBe("/about#contacts");
    expect(container.innerHTML).not.toContain("localStorage");
    expect(container.innerHTML).not.toContain("t.me/");
  });

  it("synchronizes the down payment and can compare a copied scenario", async () => {
    const user = userEvent.setup();
    render(<MortgageCalculator />);
    const percent = screen.getByLabelText("Первоначальный взнос в процентах");
    await user.clear(percent);
    await user.type(percent, "40");
    expect(
      (screen.getByLabelText("Первоначальный взнос в рублях") as HTMLInputElement)
        .value,
    ).toBe("2400000");

    await user.click(screen.getByRole("button", { name: "Сравнить условия" }));
    expect(screen.getByRole("heading", { name: "Второй сценарий" })).toBeDefined();
    expect(
      screen.getByText(/не назначает лучший вариант/),
    ).toBeDefined();
    const prices = screen.getAllByLabelText("Стоимость недвижимости");
    expect(prices).toHaveLength(2);
    prices[1].focus();
    expect(document.activeElement).toBe(prices[1]);
  });
});
