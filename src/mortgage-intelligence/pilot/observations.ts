import type { ObservationDraft, ProgramTerms } from "../intake";
import { MortgageConditionStore } from "../store";

const CHECKED_AT = "2026-12-11T20:00:00+03:00";
const unknown = { state: "unknown" } as const;

const baseTerms = (patch: Partial<ProgramTerms>): ProgramTerms => ({
  rate: { kind: "unknown" },
  rateConditions: [],
  psk: { state: "unknown" },
  loanAmountMin: unknown,
  loanAmountMax: unknown,
  downPaymentMinPercent: unknown,
  downPaymentMaxPercent: unknown,
  termMonthsMin: unknown,
  termMonthsMax: unknown,
  borrowerRequirements: [],
  propertyRequirements: [],
  regionalLimits: [],
  insurance: [],
  effectiveFrom: null,
  effectiveUntil: null,
  programStatus: "listed",
  fieldSources: {},
  ...patch,
});

const vtb = {
  bankId: "vtb",
  dataset: "operator" as const,
  sourceId: "vtb",
  observedAt: CHECKED_AT,
  now: "2026-12-11T21:00:00+03:00",
};

/**
 * Facts read on 11.12.2026 from public VTB pages.
 * A percent labeled «первый взнос» is not stored as an interest rate.
 * Sberbank and DOM.RF Bank pages were not readable from this environment.
 */
export const PILOT_OBSERVATIONS: readonly ObservationDraft[] = [
  {
    ...vtb,
    importKey: "vtb-new-build-2026-12-11",
    programId: "vtb_new_build",
    programName: "ВТБ, новостройка",
    sourceUrl: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
    propertyKinds: ["new_build"],
    evidenceIds: ["evidence:vtb-stavki-2026-12-11"],
    terms: baseTerms({
      loanAmountMax: { state: "value", value: 100_000_000 },
      downPaymentMinPercent: { state: "value", value: 20.1 },
      termMonthsMax: { state: "value", value: 360 },
      propertyRequirements: [
        "Карточка: квартира, апартаменты или таунхаус от застройщика.",
      ],
      fieldSources: {
        loanAmountMax: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
        downPaymentMinPercent: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
        termMonthsMax: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
      },
    }),
  },
  {
    ...vtb,
    importKey: "vtb-secondary-2026-12-11",
    programId: "vtb_secondary",
    programName: "ВТБ, вторичное жильё",
    sourceUrl: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
    propertyKinds: ["secondary"],
    evidenceIds: ["evidence:vtb-stavki-2026-12-11"],
    terms: baseTerms({
      loanAmountMax: { state: "value", value: 100_000_000 },
      downPaymentMinPercent: { state: "value", value: 20.1 },
      termMonthsMax: { state: "value", value: 360 },
      propertyRequirements: [
        "Карточка: квартира, апартаменты или таунхаус на вторичном рынке.",
      ],
      fieldSources: {
        loanAmountMax: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
        downPaymentMinPercent: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
      },
    }),
  },
  {
    ...vtb,
    importKey: "vtb-family-2026-12-11",
    programId: "vtb_family",
    programName: "ВТБ, семейная ипотека",
    sourceUrl: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
    propertyKinds: ["new_build", "house"],
    evidenceIds: ["evidence:vtb-stavki-2026-12-11", "evidence:vtb-family-2026-12-11"],
    terms: baseTerms({
      rate: { kind: "minimum", percent: 6 },
      rateConditions: [
        "На странице ставок в пояснении сказано: сумма до 6 млн ₽, в Московской и Ленинградской областях до 12 млн ₽, ставка от 6% годовых. Это не карточка программы и не допуск к публикации.",
      ],
      downPaymentMinPercent: { state: "value", value: 20.1 },
      termMonthsMax: { state: "value", value: 360 },
      borrowerRequirements: [
        "Страница семейной программы: ребёнок до 7 лет или ребёнок до 18 лет с инвалидностью.",
      ],
      regionalLimits: [
        "Пояснение на странице ставок различает 6 млн ₽ и 12 млн ₽ для Москвы, Санкт-Петербурга и областей. Одна максимальная сумма не зафиксирована.",
      ],
      insurance: [
        "На странице семейной программы: без комплексного страхования ставка выше на 1 процентный пункт. Годовая цена страхования не указана.",
      ],
      fieldSources: {
        rate: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
        downPaymentMinPercent: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
        borrowerRequirements: "https://www.vtb.ru/personal/ipoteka/dlya-semej-s-detmi/",
        insurance: "https://www.vtb.ru/personal/ipoteka/dlya-semej-s-detmi/",
      },
    }),
  },
  {
    ...vtb,
    importKey: "vtb-izhs-2026-12-11",
    programId: "vtb_izhs",
    programName: "ВТБ, строительство дома",
    sourceUrl: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
    propertyKinds: ["house"],
    evidenceIds: ["evidence:vtb-stavki-2026-12-11"],
    terms: baseTerms({
      loanAmountMax: { state: "value", value: 60_000_000 },
      downPaymentMinPercent: { state: "value", value: 20.1 },
      termMonthsMax: { state: "value", value: 360 },
      propertyRequirements: [
        "Карточка: построить дом на своём участке или завершить строительство.",
      ],
      fieldSources: {
        loanAmountMax: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
      },
    }),
  },
  {
    ...vtb,
    importKey: "vtb-refinance-2026-12-11",
    programId: "vtb_refinance",
    programName: "ВТБ, рефинансирование",
    sourceUrl: "https://www.vtb.ru/personal/ipoteka/",
    propertyKinds: ["refinance"],
    evidenceIds: ["evidence:vtb-index-2026-12-11"],
    terms: baseTerms({
      programStatus: "conditions_unavailable",
      rateConditions: [
        "На обзорной странице есть раздел «Рефинансирование», но отдельная карточка ставки, взноса и суммы для обычного рефинансирования в прочитанном фрагменте не выделилась.",
      ],
    }),
  },
];

export function importPilotObservations(store: MortgageConditionStore) {
  const imported = PILOT_OBSERVATIONS.map((observation) => store.observe(observation));
  const sber = store.recordUnavailable({
    programId: "sber_programs",
    bankId: "sber",
    sourceId: "sber",
    at: CHECKED_AT,
  });
  const domrf = store.recordUnavailable({
    programId: "domrf_bank_programs",
    bankId: "domrf_bank",
    sourceId: "domrf_bank",
    at: CHECKED_AT,
  });
  return { imported, sber, domrf };
}
