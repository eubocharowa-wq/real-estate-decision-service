// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import { CrimeaProgramCard } from "../../app/(public)/mortgage/crimea-program-card";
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
        name: "Какой ежемесячный платёж подходит вашей семье?",
      }),
    ).toBeDefined();
    expect(screen.getByText(/условный пример/)).toBeDefined();
    expect(
      screen.getByLabelText("Стоимость недвижимости").getAttribute("value") ??
        (screen.getByLabelText("Стоимость недвижимости") as HTMLInputElement)
          .value,
    ).toBe("6000000");
    expect(
      screen.getByText(
        (_, element) =>
          element?.tagName === "DD" &&
          (element.textContent ?? "").includes(examplePayment()),
      ),
    ).toBeDefined();
    expect(container.querySelector("form")).toBeNull();
    expect(screen.queryByText(/полной стоимости кредита|ПСК/)).toBeNull();
    expect(
      screen
        .getByRole("link", { name: "Обсудить условия ипотеки" })
        .getAttribute("href"),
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
      (
        screen.getByLabelText(
          "Первоначальный взнос в рублях",
        ) as HTMLInputElement
      ).value,
    ).toBe("2400000");

    await user.click(screen.getByRole("button", { name: "Сравнить условия" }));
    expect(
      screen.getByRole("heading", { name: "Второй сценарий" }),
    ).toBeDefined();
    expect(screen.getByText(/не назначает лучший вариант/)).toBeDefined();
    const prices = screen.getAllByLabelText("Стоимость недвижимости");
    expect(prices).toHaveLength(2);
    prices[1].focus();
    expect(document.activeElement).toBe(prices[1]);
  });

  it("applies the Crimea program and drops the result when the term is too long", async () => {
    const user = userEvent.setup();
    render(
      <>
        <CrimeaProgramCard today={new Date("2026-12-12T12:00:00+03:00")} />
        <MortgageCalculator />
      </>,
    );
    await user.click(
      screen.getByRole("link", { name: "Рассчитать по программе" }),
    );
    expect(screen.getByText(/Режим программы/)).toBeDefined();
    expect(screen.getByText(/45[\s\u00a0]814/)).toBeDefined();

    const term = screen.getByLabelText("Срок кредитования");
    await user.clear(term);
    await user.type(term, "16");
    expect(screen.getByRole("alert").textContent).toContain("15 лет");
    expect(screen.queryByText(/45[\s\u00a0]814/)).toBeNull();

    await user.click(
      screen.getByRole("button", { name: "Вернуться к обычному расчёту" }),
    );
    expect(screen.getByText(/условный пример/)).toBeDefined();
    expect(
      (screen.getByLabelText("Годовая процентная ставка") as HTMLInputElement)
        .value,
    ).toBe("12");
  });

  it("does not offer the subsidy calculation after the published deadline", () => {
    render(<CrimeaProgramCard today={new Date("2027-05-01T00:00:00+03:00")} />);
    expect(
      screen.queryByRole("link", { name: "Рассчитать по программе" }),
    ).toBeNull();
    expect(screen.getByText(/Продление не подтверждено/)).toBeDefined();
  });
});
