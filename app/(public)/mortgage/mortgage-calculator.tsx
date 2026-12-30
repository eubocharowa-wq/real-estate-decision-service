"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";

import {
  CRIMEA_SBER_PROGRAM,
  EXAMPLE_MORTGAGE_INPUT,
  MORTGAGE_LIMITS,
  calculateCrimeaProgram,
  calculateMortgage,
  compareMortgageScenarios,
  downPaymentPercentFromAmount,
  minimumDownPaymentRubles,
  roundRubles,
  type MortgageCalculation,
  type MortgageScenario,
  type MortgageScenarioInput,
} from "../../../src/mortgage-calculator/calculate";
import { publicProfile } from "../../../src/site-content/public-profile";
import {
  MORTGAGE_RESTORE_EVENT,
  registerMortgageCalculator,
  takePendingMortgageCalculator,
  type MortgageCalculatorDraft,
} from "./section-link";

type Draft = MortgageCalculatorDraft;

const exampleDraft = (): Draft => ({
  propertyPrice: String(EXAMPLE_MORTGAGE_INPUT.propertyPrice),
  downPaymentAmount: String(EXAMPLE_MORTGAGE_INPUT.downPaymentAmount),
  downPaymentPercent: "30",
  annualRatePercent: String(EXAMPLE_MORTGAGE_INPUT.annualRatePercent),
  termYears: String(EXAMPLE_MORTGAGE_INPUT.termYears),
  oneTimeExpenses: "0",
  annualInsurance: "0",
});

const readNumber = (value: string): number => {
  const normalized = value.replace(/\s/g, "").replace(",", ".");
  if (normalized.trim() === "") return Number.NaN;
  return Number(normalized);
};

const toInput = (draft: Draft): MortgageScenarioInput => ({
  propertyPrice: readNumber(draft.propertyPrice),
  downPaymentAmount: readNumber(draft.downPaymentAmount),
  annualRatePercent: readNumber(draft.annualRatePercent),
  termYears: readNumber(draft.termYears),
  oneTimeExpenses: readNumber(draft.oneTimeExpenses),
  annualInsurance: readNumber(draft.annualInsurance),
});

const formatRubles = (value: number): string =>
  `${new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(roundRubles(value))} ₽`;

const formatPercent = (value: number): string => {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2);
};

const formatSignedRubles = (value: number): string => {
  const rounded = roundRubles(value);
  if (rounded === 0) return "без изменений";
  const amount = formatRubles(Math.abs(rounded));
  return rounded > 0 ? `на ${amount} больше` : `на ${amount} меньше`;
};

function Field({
  id,
  label,
  value,
  min,
  max,
  step,
  suffix,
  onChange,
  slider = false,
}: {
  id: string;
  label: string;
  value: string;
  min: number;
  max: number;
  step: number;
  suffix: string;
  onChange: (value: string) => void;
  slider?: boolean;
}) {
  return (
    <div className="mortgage-calc-field">
      <label id={`${id}-label`} htmlFor={id}>
        {label}
      </label>
      <div className="mortgage-calc-control">
        <input
          id={id}
          inputMode="decimal"
          min={min}
          max={max}
          step={step}
          type="number"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        <span>{suffix}</span>
      </div>
      {slider ? (
        <input
          aria-label={`${label}, ползунок`}
          min={min}
          max={max}
          step={step}
          type="range"
          value={Number.isFinite(readNumber(value)) ? readNumber(value) : min}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : null}
    </div>
  );
}

function ScenarioFields({
  draft,
  idPrefix,
  lockRate = false,
  downPaymentStep = 1,
  onChange,
}: {
  draft: Draft;
  idPrefix: string;
  lockRate?: boolean;
  downPaymentStep?: number;
  onChange: (draft: Draft) => void;
}) {
  const price = readNumber(draft.propertyPrice);
  const set = (patch: Partial<Draft>) => onChange({ ...draft, ...patch });

  return (
    <div className="mortgage-calc-fields">
      <Field
        id={`${idPrefix}-price`}
        label="Стоимость недвижимости"
        max={MORTGAGE_LIMITS.propertyPrice.max}
        min={MORTGAGE_LIMITS.propertyPrice.min}
        slider
        step={50_000}
        suffix="₽"
        value={draft.propertyPrice}
        onChange={(propertyPrice) => {
          const nextPrice = readNumber(propertyPrice);
          const percent = readNumber(draft.downPaymentPercent);
          const nextAmount =
            Number.isFinite(nextPrice) && Number.isFinite(percent)
              ? String(minimumDownPaymentRubles(nextPrice, percent))
              : draft.downPaymentAmount;
          set({ propertyPrice, downPaymentAmount: nextAmount });
        }}
      />
      <Field
        id={`${idPrefix}-down-amount`}
        label="Первоначальный взнос в рублях"
        max={Number.isFinite(price) ? price : MORTGAGE_LIMITS.propertyPrice.max}
        min={0}
        step={10_000}
        suffix="₽"
        value={draft.downPaymentAmount}
        onChange={(downPaymentAmount) => {
          const amount = readNumber(downPaymentAmount);
          const percent =
            Number.isFinite(price) && price > 0 && Number.isFinite(amount)
              ? formatPercent(downPaymentPercentFromAmount(price, amount))
              : draft.downPaymentPercent;
          set({ downPaymentAmount, downPaymentPercent: percent });
        }}
      />
      <Field
        id={`${idPrefix}-down-percent`}
        label="Первоначальный взнос в процентах"
        max={100}
        min={0}
        slider
        step={downPaymentStep}
        suffix="%"
        value={draft.downPaymentPercent}
        onChange={(downPaymentPercent) => {
          const percent = readNumber(downPaymentPercent);
          const amount =
            Number.isFinite(price) && Number.isFinite(percent)
              ? String(minimumDownPaymentRubles(price, percent))
              : draft.downPaymentAmount;
          set({ downPaymentPercent, downPaymentAmount: amount });
        }}
      />
      <Field
        id={`${idPrefix}-rate`}
        label="Годовая процентная ставка"
        max={MORTGAGE_LIMITS.annualRatePercent.max}
        min={0}
        slider
        step={0.1}
        suffix="%"
        value={draft.annualRatePercent}
        onChange={(annualRatePercent) => {
          if (!lockRate) set({ annualRatePercent });
        }}
      />
      {lockRate ? (
        <p className="mortgage-calc-note">
          Ставка программы зафиксирована:{" "}
          {CRIMEA_SBER_PROGRAM.annualRatePercent}% на срок до{" "}
          {CRIMEA_SBER_PROGRAM.subsidyYears} лет.
        </p>
      ) : null}
      <Field
        id={`${idPrefix}-term`}
        label="Срок кредитования"
        max={MORTGAGE_LIMITS.termYears.max}
        min={MORTGAGE_LIMITS.termYears.min}
        slider
        step={1}
        suffix="лет"
        value={draft.termYears}
        onChange={(termYears) => set({ termYears })}
      />
      <Field
        id={`${idPrefix}-once`}
        label="Дополнительные разовые расходы"
        max={MORTGAGE_LIMITS.oneTimeExpenses.max}
        min={0}
        step={10_000}
        suffix="₽"
        value={draft.oneTimeExpenses}
        onChange={(oneTimeExpenses) => set({ oneTimeExpenses })}
      />
      <Field
        id={`${idPrefix}-insurance`}
        label="Ежегодные расходы на страхование"
        max={MORTGAGE_LIMITS.annualInsurance.max}
        min={0}
        step={1_000}
        suffix="₽"
        value={draft.annualInsurance}
        onChange={(annualInsurance) => set({ annualInsurance })}
      />
    </div>
  );
}

function ResultList({ scenario }: { scenario: MortgageScenario }) {
  const rows = [
    ["Ежемесячный аннуитетный платёж", formatRubles(scenario.monthlyPayment)],
    ["Первоначальный взнос", formatRubles(scenario.downPaymentAmount)],
    ["Сумма кредита", formatRubles(scenario.loanAmount)],
    ["Сумма процентов за весь срок", formatRubles(scenario.totalInterest)],
    [
      "Сумма всех платежей по кредиту",
      formatRubles(scenario.totalLoanPayments),
    ],
    ["Дополнительные расходы", formatRubles(scenario.additionalExpenses)],
    [
      "Общие расчётные расходы на приобретение",
      formatRubles(scenario.totalAcquisitionCost),
    ],
  ] as const;

  return (
    <dl className="mortgage-calc-results">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ExpenseChart({ scenario }: { scenario: MortgageScenario }) {
  const parts = [
    ["Первоначальный взнос", scenario.downPaymentAmount, "#102337"],
    ["Основной долг", scenario.loanAmount, "#D4B576"],
    ["Проценты", scenario.totalInterest, "#8a6a32"],
    ["Дополнительные расходы", scenario.additionalExpenses, "#0A1929"],
  ] as const;
  const visible = parts.filter((part) => part[1] > 0);
  const total = visible.reduce((sum, part) => sum + part[1], 0);
  if (total <= 0) return null;

  return (
    <figure className="mortgage-calc-chart">
      <figcaption>Структура расходов</figcaption>
      <div
        aria-label="Доли взноса, долга, процентов и дополнительных расходов"
        className="mortgage-calc-bar"
        role="img"
      >
        {visible.map(([label, value, color]) => (
          <span
            key={label}
            style={{ width: `${(value / total) * 100}%`, background: color }}
            title={label}
          />
        ))}
      </div>
      <ul>
        {visible.map(([label, value, color]) => (
          <li key={label}>
            <span style={{ background: color }} />
            {label}: {formatRubles(value)}
          </li>
        ))}
      </ul>
    </figure>
  );
}

function ScenarioPanel({
  title,
  draft,
  idPrefix,
  split,
  lockRate = false,
  downPaymentStep = 1,
  calculate = calculateMortgage,
  onChange,
}: {
  title: string;
  draft: Draft;
  idPrefix: string;
  split: boolean;
  lockRate?: boolean;
  downPaymentStep?: number;
  calculate?: (input: MortgageScenarioInput) => MortgageCalculation;
  onChange: (draft: Draft) => void;
}) {
  const calculation = calculate(toInput(draft));
  return (
    <article
      className={
        split
          ? "mortgage-calc-panel mortgage-calc-split"
          : "mortgage-calc-panel"
      }
    >
      <div>
        <h3>{title}</h3>
        <ScenarioFields
          downPaymentStep={downPaymentStep}
          draft={draft}
          idPrefix={idPrefix}
          lockRate={lockRate}
          onChange={onChange}
        />
      </div>
      <div>
        {calculation.ok ? (
          <>
            <ResultList scenario={calculation.scenario} />
            <ExpenseChart scenario={calculation.scenario} />
          </>
        ) : (
          <p className="mortgage-calc-error" role="alert">
            {calculation.message}
          </p>
        )}
      </div>
    </article>
  );
}

const applyCrimeaTerms = (draft: Draft): Draft => {
  const term = readNumber(draft.termYears);
  return {
    ...draft,
    annualRatePercent: String(CRIMEA_SBER_PROGRAM.annualRatePercent),
    termYears:
      Number.isFinite(term) && term > CRIMEA_SBER_PROGRAM.subsidyYears
        ? String(CRIMEA_SBER_PROGRAM.subsidyYears)
        : draft.termYears,
  };
};

export function MortgageCalculator({ aside }: { aside?: ReactNode }) {
  const [programMode, setProgramMode] = useState(false);
  const [current, setCurrent] = useState<Draft>(exampleDraft);
  const [ordinaryDraft, setOrdinaryDraft] = useState<Draft>(exampleDraft);
  const [alternative, setAlternative] = useState<Draft | null>(null);
  const currentRef = useRef(current);
  const programModeRef = useRef(programMode);
  const ordinaryDraftRef = useRef(ordinaryDraft);
  const alternativeRef = useRef(alternative);

  useEffect(() => {
    currentRef.current = current;
    programModeRef.current = programMode;
    ordinaryDraftRef.current = ordinaryDraft;
    alternativeRef.current = alternative;
  }, [alternative, current, ordinaryDraft, programMode]);

  useEffect(() => {
    const applySnapshot = (
      snapshot: NonNullable<ReturnType<typeof takePendingMortgageCalculator>>,
    ) => {
      setProgramMode(snapshot.programMode);
      setCurrent(snapshot.current);
      setOrdinaryDraft(snapshot.ordinaryDraft);
      setAlternative(snapshot.alternative);
    };
    const pending = takePendingMortgageCalculator();
    if (pending) applySnapshot(pending);
    const onRestore = () => {
      const next = takePendingMortgageCalculator();
      if (next) applySnapshot(next);
    };
    const openProgram = () => {
      const draft = currentRef.current;
      if (!programModeRef.current) setOrdinaryDraft(draft);
      setCurrent(applyCrimeaTerms(draft));
      setProgramMode(true);
      setAlternative(null);
    };
    window.addEventListener(MORTGAGE_RESTORE_EVENT, onRestore);
    window.addEventListener("osnovanie-crimea-program", openProgram);
    const unregister = registerMortgageCalculator(() => ({
      programMode: programModeRef.current,
      current: currentRef.current,
      ordinaryDraft: ordinaryDraftRef.current,
      alternative: alternativeRef.current,
    }));
    return () => {
      window.removeEventListener(MORTGAGE_RESTORE_EVENT, onRestore);
      window.removeEventListener("osnovanie-crimea-program", openProgram);
      unregister();
    };
  }, []);

  const currentCalculation = (
    programMode ? calculateCrimeaProgram : calculateMortgage
  )(toInput(current));
  const alternativeCalculation = alternative
    ? calculateMortgage(toInput(alternative))
    : null;
  const difference =
    currentCalculation.ok && alternativeCalculation?.ok
      ? compareMortgageScenarios(
          currentCalculation.scenario,
          alternativeCalculation.scenario,
        )
      : null;

  return (
    <section
      aria-labelledby="mortgage-calculator-title"
      className="mortgage-band mortgage-band-light"
      id="calculator"
    >
      <div className="mortgage-wrap">
        <h2 id="mortgage-calculator-title">
          Как изменится ежемесячный платёж при разных условиях ипотеки?
        </h2>
        <p className="mortgage-lead">
          Сравните условия кредитования при разном первоначальном взносе, сроке и
          процентной ставке.
        </p>
        <div className="mortgage-calc-layout">
        <div>
        <p className="mortgage-calc-note">
          {programMode
            ? "Режим программы «Региональная ипотека Сбера · Крым и Севастополь»: ставка 8% считается только на срок до 15 лет. Это предварительный локальный расчёт, не решение банка и не проверка объекта."
            : "Начальные значения — условный пример, а не актуальная банковская программа: 6 млн ₽, взнос 30%, 20 лет, ставка 12%."}
        </p>
        <div className={alternative ? "mortgage-calc-compare" : undefined}>
          <ScenarioPanel
            calculate={programMode ? calculateCrimeaProgram : calculateMortgage}
            downPaymentStep={programMode ? 0.1 : 1}
            draft={current}
            idPrefix="current"
            lockRate={programMode}
            split={!alternative}
            title={
              programMode
                ? "Программа: льготные 15 лет"
                : alternative
                  ? "Первый сценарий"
                  : "Параметры"
            }
            onChange={setCurrent}
          />
          {alternative ? (
            <ScenarioPanel
              draft={alternative}
              idPrefix="alternative"
              split={false}
              title={programMode ? "Обычный расчёт" : "Второй сценарий"}
              onChange={setAlternative}
            />
          ) : null}
        </div>
        {difference ? (
          <div className="mortgage-calc-diff">
            <h3>Разница второго сценария относительно первого</h3>
            <ul>
              <li>Взнос: {formatSignedRubles(difference.downPaymentAmount)}</li>
              <li>
                Сумма кредита: {formatSignedRubles(difference.loanAmount)}
              </li>
              <li>
                Срок:{" "}
                {difference.months === 0
                  ? "без изменений"
                  : `${difference.months > 0 ? "длиннее" : "короче"} на ${Math.abs(difference.months / 12)} лет`}
              </li>
              <li>
                Ставка:{" "}
                {roundRubles(difference.annualRatePercent * 10) === 0
                  ? "без изменений"
                  : `${difference.annualRatePercent > 0 ? "выше" : "ниже"} на ${Math.abs(difference.annualRatePercent).toFixed(1)} п.п.`}
              </li>
              <li>Платёж: {formatSignedRubles(difference.monthlyPayment)}</li>
              <li>Проценты: {formatSignedRubles(difference.totalInterest)}</li>
              <li>
                Общие расходы:{" "}
                {formatSignedRubles(difference.totalAcquisitionCost)}
              </li>
            </ul>
            <p>
              Разница показывает, чем сценарии отличаются. Она не назначает
              лучший вариант: выбор зависит от финансовых возможностей.
            </p>
          </div>
        ) : null}
        <p className="mortgage-calc-included">
          В расчёт входят взнос, платежи по кредиту, указанные разовые расходы и
          страхование за весь срок. Ежемесячный платёж включает только долг и
          проценты. Это не официальная полная стоимость кредита.
        </p>
        <p>
          Расчёт предварительный. Он не является предложением банка или
          подтверждением доступности ипотечной программы. Фактические условия
          кредитования могут отличаться.
        </p>
        <div className="mortgage-calc-actions">
          <button
            className="button button-secondary"
            type="button"
            onClick={() =>
              setAlternative(alternative ? null : { ...current })
            }
          >
            {alternative ? "Закрыть сравнение" : "Сравнить условия"}
          </button>
          {programMode ? (
            <button
              className="button button-secondary"
              type="button"
              onClick={() => {
                setProgramMode(false);
                setCurrent(ordinaryDraft);
                setAlternative(null);
              }}
            >
              Вернуться к обычному расчёту
            </button>
          ) : null}
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Обсудить условия ипотеки
          </Link>
        </div>
        </div>
        {aside && !programMode && !alternative ? aside : null}
        </div>
      </div>
    </section>
  );
}
