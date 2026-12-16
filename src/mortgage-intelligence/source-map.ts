/**
 * Official pages found for the ten-bank queue.
 * A missing program is recorded as not found. It is not treated as closed.
 * Domclick is outside this map.
 * robots.txt permission is not approval to collect.
 */

export type SourceTopic =
  | "overview"
  | "new_build"
  | "secondary"
  | "family"
  | "izhs"
  | "refinance"
  | "news"
  | "terms";

export type SourceMapStatus = "found" | "not_found" | "on_overview_only" | "news_not_terms";

export type SourceCollectionState = "not_approved" | "proposed" | "completed_once";

export type SourceMapRow = {
  readonly bankId: string;
  readonly topic: SourceTopic;
  readonly url: string | null;
  readonly status: SourceMapStatus;
  readonly collection: SourceCollectionState;
  readonly note: string;
};

const TOPICS: readonly SourceTopic[] = [
  "overview",
  "new_build",
  "secondary",
  "family",
  "izhs",
  "refinance",
  "news",
  "terms",
];

type RowInput = {
  readonly url?: string;
  readonly status: SourceMapStatus;
  readonly collection?: SourceCollectionState;
  readonly note: string;
};

function rows(
  bankId: string,
  topics: Partial<Record<SourceTopic, RowInput>>,
): SourceMapRow[] {
  return TOPICS.map((topic) => {
    const row = topics[topic] ?? {
      status: "not_found" as const,
      note: "Отдельная официальная страница в этом проходе не найдена.",
    };
    return {
      bankId,
      topic,
      url: row.url ?? null,
      status: row.status,
      collection: row.collection ?? "not_approved",
      note: row.note,
    };
  });
}

const notSeparate = "Отдельный адрес не найден. Отсутствие на обзоре не считается закрытием программы.";

export const MORTGAGE_SOURCE_MAP: readonly SourceMapRow[] = [
  ...rows("vtb", {
    overview: {
      url: "https://www.vtb.ru/personal/ipoteka/",
      status: "found",
      collection: "completed_once",
      note: "Разовый просмотр 12.12.2026. robots.txt разрешает этот адрес без параметров и запрещает PDF и адреса с вопросом. Это не допуск на остальные страницы.",
    },
    new_build: {
      url: "https://www.vtb.ru/personal/ipoteka/novostrojki/",
      status: "found",
      collection: "completed_once",
      note: "12.12.2026 страница открыта. Ставка «от 18,0%» привязана к подписи «Ставка». В блоке условий указано построенное жильё, это конфликт с заголовком новостройки. PDF не запрашивались: robots.txt их запрещает.",
    },
    secondary: {
      url: "https://www.vtb.ru/personal/ipoteka/vtorichnoe-zhile/",
      status: "found",
      collection: "completed_once",
      note: "12.12.2026 страница открыта. Ставка «от 18,0%» подписана отдельно от взноса 20,1%.",
    },
    family: {
      url: "https://www.vtb.ru/personal/ipoteka/dlya-semej-s-detmi/",
      status: "found",
      collection: "completed_once",
      note: "12.12.2026 таблица ставок разобрана по регионам и числу детей. Одна ставка на всю программу не ставилась.",
    },
    izhs: {
      url: "https://www.vtb.ru/personal/ipoteka/stroitelstvo-doma/",
      status: "found",
      collection: "completed_once",
      note: "12.12.2026 страница открыта. Ставка «от 18,9%». Сумма 60 млн ₽ подписана как максимальная; на странице она также указана для Москвы, Московской области, Санкт-Петербурга и Ленинградской области.",
    },
    refinance: { status: "on_overview_only", note: "На обзоре есть раздел «Рефинансирование». Отдельная карточка не выделялась." },
    news: {
      status: "not_found",
      note: "В robots.txt от 12.12.2026 запрещён раздел /about/press/news/. Адрес новостей в сбор не внесён.",
    },
    terms: {
      url: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
      status: "found",
      note: "Страница ставок из ручного пилота 11.12.2026. Повторно не открывалась.",
    },
  }),
  ...rows("sber", {
    overview: {
      url: "https://www.sberbank.ru/ru/person/credits/home",
      status: "found",
      collection: "proposed",
      note: "Адрес предложен для разового просмотра. 12.12.2026 изолированный headless-профиль получил служебную страницу Сбера вместо robots.txt. Обход не выполнялся. Нужно отдельное согласие на адрес и метод.",
    },
    new_build: {
      url: "https://www.sberbank.ru/ru/person/credits/home/buying_project",
      status: "found",
      note: "Страница найдена с посторонним параметром. В перечень внесён путь без параметров.",
    },
    secondary: { status: "not_found", note: notSeparate },
    family: {
      url: "https://www.sberbank.ru/ru/person/credits/home/family",
      status: "found",
      note: "Параметр вкладки отброшен.",
    },
    izhs: {
      url: "https://www.sberbank.ru/ru/person/credits/home/building",
      status: "found",
      note: "Страница строительства дома. Параметр вкладки отброшен.",
    },
    refinance: {
      url: "https://www.sberbank.ru/ru/person/credits/home/refinancing_mortgages",
      status: "found",
      note: "Отдельная страница рефинансирования.",
    },
    news: {
      status: "not_found",
      note: "Пресс-релизы Сбера найдены только с параметрами в адресе. Стабильный индекс без параметров не выделен.",
    },
    terms: {
      url: "https://www.sberbank.ru/common/img/uploaded/pdf/usl_sub.pdf",
      status: "found",
      note: "PDF условий уже был в реестре. Текст в этом проходе не разбирался и ставки из него не записывались.",
    },
  }),
  ...rows("domrf_bank", {
    overview: {
      url: "https://domrfbank.ru/mortgage/",
      status: "found",
      note: "Обзор Банка ДОМ.РФ, не института развития.",
    },
    new_build: {
      url: "https://domrfbank.ru/mortgage/programs/novostrojki/",
      status: "found",
      collection: "completed_once",
      note: "12.12.2026 страница открыта. Взнос, сумма и срок взяты из карточки программы. Ставка 18,8% и ПСК внутри калькулятора не записаны. Раздел «Процентные ставки» после нажатия чисел не показал.",
    },
    secondary: {
      url: "https://domrfbank.ru/mortgage/programs/gotovoe-zhile/",
      status: "found",
      collection: "completed_once",
      note: "12.12.2026 страница открыта. Ставка калькулятора не записана.",
    },
    family: {
      url: "https://domrfbank.ru/mortgage/programs/family-mortgage/",
      status: "found",
      collection: "completed_once",
      note: "12.12.2026 страница открыта. Ставка зависит от детей и региона, но таблица ставок в тексте не открылась. Число 12% из калькулятора не записано.",
    },
    izhs: {
      status: "not_found",
      note: "Страница строительства дома не найдена. Найдена и 12.12.2026 открыта покупка готового дома, это не ИЖС: https://domrfbank.ru/mortgage/programs/ipoteka-na-pokupku-zhilogo-doma/. Ставка 6% из калькулятора не записана.",
    },
    refinance: { status: "not_found", note: notSeparate },
    news: { status: "not_found", note: "Официальный раздел новостей не выделен." },
    terms: { status: "not_found", note: "Отдельный документ условий не найден." },
  }),
  ...rows("alfa", {
    overview: {
      url: "https://alfabank.ru/get-money/mortgage/",
      status: "found",
      note: "Обзор программ. На нём есть блоки новостроек, своего дома и рефинансирования. Автоматический просмотр robots.txt получил отказ защиты сайта. Обход не выполнялся.",
    },
    new_build: { status: "on_overview_only", note: "Блок «Новостройки» на обзоре. Отдельный адрес не найден." },
    secondary: { status: "not_found", note: notSeparate },
    family: {
      url: "https://alfabank.ru/get-money/mortgage/family/",
      status: "found",
      note: "Отдельная страница семейной ипотеки.",
    },
    izhs: { status: "on_overview_only", note: "Блок «Свой дом» на обзоре. Отдельный адрес не найден." },
    refinance: {
      status: "on_overview_only",
      note: "Блок рефинансирования на обзоре. Найденные статьи не считаются карточкой программы.",
    },
    news: {
      status: "news_not_terms",
      note: "Поясняющие статьи банка не заменяют карточку условий и не внесены как лента новостей.",
    },
    terms: { status: "not_found", note: "Отдельный документ условий не найден." },
  }),
  ...rows("gazprombank", {
    overview: { status: "not_found", note: "Единый обзор ипотеки не выделен." },
    new_build: {
      url: "https://www.gazprombank.ru/personal/take_credit/mortgage/5546683/",
      status: "found",
      note: "Страница новостройки. Автоматический просмотр robots.txt получил отказ защиты сайта. Обход не выполнялся.",
    },
    secondary: {
      url: "https://www.gazprombank.ru/personal/take_credit/mortgage/6383789/",
      status: "found",
      note: "Страница вторичного жилья.",
    },
    family: {
      url: "https://www.gazprombank.ru/personal/take_credit/mortgage/144895/",
      status: "found",
      note: "Страница семейной ипотеки.",
    },
    izhs: { status: "not_found", note: notSeparate },
    refinance: { status: "not_found", note: notSeparate },
    news: { status: "not_found", note: "Официальный раздел новостей не выделен." },
    terms: { status: "not_found", note: "Отдельный документ условий не найден. Цифры со страниц не записывались." },
  }),
  ...rows("rshb", {
    overview: {
      url: "https://www.rshb.ru/natural/mortgage",
      status: "found",
      note: "Обзор жилищной ипотеки.",
    },
    new_build: { status: "not_found", note: notSeparate },
    secondary: { status: "not_found", note: notSeparate },
    family: {
      status: "on_overview_only",
      note: "Обзор в результатах поиска открывается условиями семейной программы. Отдельный адрес не найден.",
    },
    izhs: {
      url: "https://www.rshb.ru/natural/mortgage-building",
      status: "found",
      note: "Страница строительства своего дома.",
    },
    refinance: { status: "not_found", note: notSeparate },
    news: {
      status: "news_not_terms",
      note: "Новости банка публикуются на www.rshb.ru/news/…. Индекс раздела не открывался и в допуск не внесён.",
    },
    terms: { status: "not_found", note: "Отдельный документ условий не найден." },
  }),
  ...rows("sovcombank", {
    news: {
      url: "https://journal.sovcombank.ru/",
      status: "news_not_terms",
      note: "Журнал банка. Это не карточка ипотечных условий и не замена официальной программы.",
    },
  }),
  ...rows("psb", {
    overview: {
      url: "https://www.psbank.ru/personal/mortgage",
      status: "found",
      note: "Обзор ипотечных кредитов.",
    },
    new_build: {
      url: "https://www.psbank.ru/personal/mortgage/newbuilding",
      status: "found",
      note: "Страница новостройки.",
    },
    secondary: { status: "not_found", note: notSeparate },
    family: {
      url: "https://www.psbank.ru/personal/mortgage/familymortgage",
      status: "found",
      note: "Страница семейной ипотеки.",
    },
    izhs: { status: "not_found", note: notSeparate },
    refinance: { status: "not_found", note: notSeparate },
    news: {
      url: "https://www.psbank.ru/articles",
      status: "news_not_terms",
      note: "Статьи банка. Не заменяют карточку программы.",
    },
    terms: { status: "not_found", note: "Отдельный документ условий не найден." },
  }),
  ...rows("uralsib", {
    news: {
      url: "https://journal.uralsib.ru/",
      status: "news_not_terms",
      note: "Журнал банка. Страницы ипотечных программ на uralsib.ru в этом проходе не выделены.",
    },
  }),
  ...rows("akbars", {
    news: {
      url: "https://life.akbars.ru/",
      status: "news_not_terms",
      note: "Журнал банка. Страницы ипотечных программ на akbars.ru не выделены. Автоматический просмотр robots.txt остановила защита сайта. Обход не выполнялся.",
    },
  }),
];

export const SBER_ONE_TIME_PROPOSAL = {
  bankId: "sber",
  sourceUrl: "https://www.sberbank.ru/ru/person/credits/home",
  method: "isolated_yandex",
  approved: false,
  limits: {
    navigations: 1,
    modelCalls: 0,
    followLinks: false,
    estimatedCostRub: 0,
  },
} as const;

export const MONITOR_COST_ESTIMATE = {
  banks: 10,
  navigationsPerApprovedUrl: 1,
  modelCallsWhenUnchanged: 0,
  estimatedCostRub: 0,
  paidResources: false,
} as const;
