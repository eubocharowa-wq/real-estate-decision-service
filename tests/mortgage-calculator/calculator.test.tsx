// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import { CrimeaProgramCard } from "../../app/(public)/mortgage/crimea-program-card";
import { MortgageCalculator } from "../../app/(public)/mortgage/mortgage-calculator";
import { MortgageTermExample } from "../../app/(public)/mortgage/term-example";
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
    const { container } = render(
      <MortgageCalculator aside={<MortgageTermExample />} />,
    );
    expect(
      screen.getByRole("heading", {
        name: "Как изменится ежемесячный платёж при разных условиях ипотеки?",
      }),
    ).toBeDefined();
    expect(screen.getByText(/условный пример/)).toBeDefined();
    expect(screen.getByText(/Отдельный учебный пример/)).toBeDefined();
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
    expect(screen.queryByText(/Отдельный учебный пример/)).toBeNull();
    const prices = screen.getAllByLabelText("Стоимость недвижимости");
    expect(prices).toHaveLength(2);
    expect((prices[1] as HTMLInputElement).value).toBe("6000000");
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
    const price = screen.getByLabelText("Стоимость недвижимости");
    await user.clear(price);
    await user.type(price, "8000000");
    await user.click(
      screen.getByRole("link", { name: "Рассчитать по программе" }),
    );
    expect(screen.getByText(/Режим программы/)).toBeDefined();
    expect(
      (screen.getByLabelText("Стоимость недвижимости") as HTMLInputElement)
        .value,
    ).toBe("8000000");
    expect(
      (screen.getByLabelText("Годовая процентная ставка") as HTMLInputElement)
        .value,
    ).toBe("8");
    expect(screen.queryByText(/Отдельный учебный пример/)).toBeNull();

    const term = screen.getByLabelText("Срок кредитования");
    await user.clear(term);
    await user.type(term, "16");
    expect(screen.getByRole("alert").textContent).toContain("15 лет");

    await user.click(
      screen.getByRole("button", { name: "Вернуться к обычному расчёту" }),
    );
    expect(screen.getByText(/условный пример/)).toBeDefined();
    expect(
      (screen.getByLabelText("Стоимость недвижимости") as HTMLInputElement)
        .value,
    ).toBe("8000000");
    expect(
      (screen.getByLabelText("Годовая процентная ставка") as HTMLInputElement)
        .value,
    ).toBe("12");
    expect(
      (screen.getByLabelText("Срок кредитования") as HTMLInputElement).value,
    ).toBe("20");
  });

  it("keeps entered values when comparing, clearing a field, and checking the Crimea minimum", async () => {
    const user = userEvent.setup();
    render(
      <>
        <CrimeaProgramCard today={new Date("2026-12-12T12:00:00+03:00")} />
        <MortgageCalculator aside={<p>Отдельный учебный пример</p>} />
      </>,
    );

    const price = screen.getByLabelText("Стоимость недвижимости");
    await user.clear(price);
    await user.type(price, "8000000");
    const insurance = screen.getByLabelText("Ежегодные расходы на страхование");
    await user.clear(insurance);
    await user.type(insurance, "20000");
    await user.click(screen.getByRole("button", { name: "Сравнить условия" }));
    const prices = screen.getAllByLabelText("Стоимость недвижимости");
    const insurances = screen.getAllByLabelText(
      "Ежегодные расходы на страхование",
    );
    expect((prices[0] as HTMLInputElement).value).toBe("8000000");
    expect((prices[1] as HTMLInputElement).value).toBe("8000000");
    expect((insurances[1] as HTMLInputElement).value).toBe("20000");
    expect(screen.queryByText("6000000")).toBeNull();

    await user.click(screen.getByRole("button", { name: "Закрыть сравнение" }));
    await user.clear(screen.getByLabelText("Стоимость недвижимости"));
    expect(screen.getByRole("alert")).toBeDefined();
    expect(screen.queryByText(/Ежемесячный аннуитетный платёж/)).toBeNull();

    await user.type(screen.getByLabelText("Стоимость недвижимости"), "6000400");
    await user.click(
      screen.getByRole("link", { name: "Рассчитать по программе" }),
    );
    const downPercent = screen.getByLabelText("Первоначальный взнос в процентах");
    await user.clear(downPercent);
    await user.type(downPercent, "20.1");
    expect(
      (screen.getByLabelText("Первоначальный взнос в рублях") as HTMLInputElement)
        .value,
    ).toBe("1206081");

    const downAmount = screen.getByLabelText("Первоначальный взнос в рублях");
    await user.clear(downAmount);
    await user.type(downAmount, "1206080");
    expect(screen.getByRole("alert").textContent).toMatch(
      /1[\s\u00a0]206[\s\u00a0]081/,
    );
    expect(screen.getByRole("alert").textContent).toContain("Не хватает");
    expect(screen.getByRole("alert").textContent).not.toMatch(/20,1000/);
  });

  it("does not offer the subsidy calculation after the published deadline", () => {
    render(<CrimeaProgramCard today={new Date("2027-05-01T00:00:00+03:00")} />);
    expect(
      screen.queryByRole("link", { name: "Рассчитать по программе" }),
    ).toBeNull();
    expect(screen.getByText(/Продление\s+не подтверждено/)).toBeDefined();
  });
});
