import type { ProgramTerms, RateQuote } from "./intake";

export function accessRestriction(text: string): "open" | "blocked" | "empty" {
  const sample = text.trim();
  if (!sample) return "empty";
  if (
    /forbidden/i.test(sample) ||
    sample.includes("Запрос заблокирован") ||
    sample.includes("Возникла проблема при открытии сайта") ||
    sample.includes("If you are not a bot") ||
    sample.includes("сертификаты Национального УЦ")
  ) {
    return "blocked";
  }
  return "open";
}

export type BoundRow = {
  readonly key: string;
  readonly programName: string;
  readonly rate: number;
  readonly amount: number | null;
  readonly region: string;
  readonly quote: string;
  readonly header: string;
  readonly amountQuote: string;
};

export type BoundPage = {
  readonly terms: ProgramTerms;
  readonly rows: readonly BoundRow[];
  readonly documentsDisagree: boolean;
};

export function extractLabeledTerms(text: string): ProgramTerms {
  return extractBoundPage(text).terms;
}

/**
 * Numbers bind only to the label on the same line or the neighbouring line.
 * A calculator scenario, a discount and a rate table row stay out of the
 * page-level rate. Table rows come back separately with their own quote.
 */
export function extractBoundPage(text: string): BoundPage {
  const lines = normalize(text);
  const source = linesOutsideCalculator(lines);
  let down: number | null = null;
  let downQuote = "";
  let rate: RateQuote = { kind: "unknown" };
  let rateQuote: string[] = [];
  let pskMin: number | null = null;
  let pskMax: number | null = null;
  let pskQuote = "";
  let amountMax: number | null = null;
  let amountQuote = "";
  let termMonths: number | null = null;
  let termQuote = "";
  const conditions: string[] = [];
  const regionalLimits: string[] = [];
  const rows: BoundRow[] = [];
  let region = "";
  let header = "";

  for (let index = 0; index < source.length; index += 1) {
    const line = source[index] ?? "";
    const previous = source[index - 1] ?? "";
    const next = source[index + 1] ?? "";
    if (
      ((/регион/i.test(line) && line.length > 24) ||
        /^москва,/i.test(line) ||
        /^другие регионы/i.test(line) ||
        /территории москвы/i.test(line)) &&
      line.length <= 240 &&
      regionalLimits.length < 4 &&
      !regionalLimits.includes(line)
    ) {
      regionalLimits.push(line);
    }
    if (/москва|другие регионы/i.test(line) && !line.includes("%")) region = line;
    if (/количество детей/i.test(line) && /ставк/i.test(line)) header = line;
    if (isRateRow(line) && header) {
      const parsed = parseRateRow(line, region, header, next);
      if (parsed) rows.push(parsed);
      continue;
    }
    if (isDiscount(line) || isDiscount(next)) {
      if (/скидк|дисконт/i.test(line)) conditions.push(line);
      continue;
    }
    if (/взнос/i.test(line) && /ставк/i.test(line)) {
      conditions.push(line);
      continue;
    }
    const percent = firstPercent(line);
    const field = fieldLabel(line, previous, next);
    if (percent !== null && down === null && field === "down") {
      down = percent;
      downQuote = line;
    }
    if (percent !== null && rate.kind === "unknown" && field === "rate") {
      const quoteLine = /ставк/i.test(line) ? line : nearest(line, previous, next, /ставк/i);
      rate = /от\s+\d/i.test(`${line} ${quoteLine}`) ? { kind: "minimum", percent } : { kind: "fixed", percent };
      rateQuote = [line, quoteLine].filter((item, itemIndex, all) => item && all.indexOf(item) === itemIndex);
    }
    if (pskMin === null && /пск|полная стоимость/i.test(`${previous} ${line} ${next}`)) {
      const range = `${line} ${next}`.match(/(\d+(?:[,.]\d+)?)\s*[–—-]\s*(\d+(?:[,.]\d+)?)\s*%/);
      if (range?.[1] && range[2]) {
        pskMin = numberFrom(range[1]);
        pskMax = numberFrom(range[2]);
        pskQuote = /%/.test(line) ? line : next;
      }
    }
    const millions = millionValue(line, next);
    if (millions !== null && amountMax === null && !/комбо/i.test(`${previous} ${line} ${next}`)) {
      amountMax = millions;
      amountQuote = /млн/i.test(line) ? line : next;
    }
    const years = yearValue(line);
    if (years !== null && termMonths === null && /срок/i.test(`${line} ${previous} ${next}`) && !/максимум/i.test(line)) {
      termMonths = years * 12;
      termQuote = line;
    }
  }

  if (rows.length > 0) rate = { kind: "unknown" };
  const terms = emptyTerms();
  return {
    terms: {
      ...terms,
      rate,
      rateConditions: [...rateQuote, downQuote, pskQuote, amountQuote, termQuote, ...conditions].filter(Boolean).slice(0, 8),
      psk:
        pskMin !== null && pskMax !== null && pskMin <= pskMax
          ? { state: "range", minPercent: pskMin, maxPercent: pskMax }
          : { state: "unknown" },
      loanAmountMax: amountMax === null ? { state: "unknown" } : { state: "value", value: amountMax },
      downPaymentMinPercent: down === null ? { state: "unknown" } : { state: "value", value: down },
      termMonthsMax: termMonths === null ? { state: "unknown" } : { state: "value", value: termMonths },
      regionalLimits,
      fieldSources: {},
    },
    rows,
    documentsDisagree: /новострой/i.test(text) && /построенное жилье/i.test(text),
  };
}

function emptyTerms(): ProgramTerms {
  return {
    rate: { kind: "unknown" },
    rateConditions: [],
    psk: { state: "unknown" },
    loanAmountMin: { state: "unknown" },
    loanAmountMax: { state: "unknown" },
    downPaymentMinPercent: { state: "unknown" },
    downPaymentMaxPercent: { state: "unknown" },
    termMonthsMin: { state: "unknown" },
    termMonthsMax: { state: "unknown" },
    borrowerRequirements: [],
    propertyRequirements: [],
    regionalLimits: [],
    insurance: [],
    effectiveFrom: null,
    effectiveUntil: null,
    programStatus: "listed",
    fieldSources: {},
  };
}

function normalize(text: string): string[] {
  return text
    .replace(/\u00a0/g, " ")
    .split(/\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function linesOutsideCalculator(lines: readonly string[]): string[] {
  const kept: string[] = [];
  let skipping = false;
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index] ?? "";
    const previous = lines[index - 1] ?? "";
    if (/параметры кредита|рассчитайте ипотеку|^платёж в месяц/i.test(line)) skipping = true;
    if (skipping && /^(условия|требования|о программе|частые вопросы|ипотека — это просто)/i.test(line)) {
      skipping = false;
    }
    if (skipping || /калькулятор/i.test(line) || /калькулятор/i.test(previous)) continue;
    kept.push(line);
  }
  return kept;
}

function isDiscount(line: string): boolean {
  return /скидк|дисконт/i.test(line) || /^[−-]\s*\d/.test(line);
}

function isRateRow(line: string): boolean {
  return /ребенок|ребенка|и более/i.test(line) && line.includes("%");
}

function parseRateRow(line: string, region: string, header: string, amountLine: string): BoundRow | null {
  const percents = [...line.matchAll(/(\d+(?:[,.]\d+)?)\s*%/g)];
  const first = percents[0]?.[1];
  if (!first) return null;
  const amount = line.match(/(\d+(?:[,.]\d+)?)\s*млн/i) ?? (
    /^(\d+(?:[,.]\d+)?)\s*млн/i.test(amountLine) ? amountLine.match(/(\d+(?:[,.]\d+)?)\s*млн/i) : null
  );
  const child = /^(\d+)/.exec(line)?.[1] ?? "5";
  const place = /другие регионы/i.test(region) ? "other" : "capitals";
  const placeName = place === "other" ? "другие регионы" : "Москва, Санкт-Петербург и области";
  const childLabel = /и более/i.test(line) ? "5 и более" : `${child} ребёнок`;
  const amountQuote = line.includes("млн") ? "" : /^(\d+(?:[,.]\d+)?)\s*млн/i.test(amountLine) ? amountLine : "";
  return {
    key: `${place}_c${child}`,
    programName: `Семейная ипотека, ${placeName}, ${childLabel}, квартира или таунхаус`,
    rate: numberFrom(first),
    amount: amount?.[1] ? numberFrom(amount[1]) * 1_000_000 : null,
    region,
    quote: line,
    header,
    amountQuote,
  };
}

function fieldLabel(line: string, previous: string, next: string): "rate" | "down" | "psk" | "other" {
  if (/взнос/i.test(line) && /ставк/i.test(line)) return "other";
  if (/ставк/i.test(line) && !/взнос|пск|полн\w*\s+стоимост/i.test(line)) return "rate";
  if (/взнос/i.test(line)) return "down";
  if (/пск|полн\w*\s+стоимост/i.test(line)) return "psk";
  if (/^ставк/i.test(next)) return "rate";
  if (/взнос/i.test(next)) return "down";
  if (/^ставк/i.test(previous)) return "rate";
  if (/взнос/i.test(previous)) return "down";
  return "other";
}

function nearest(line: string, previous: string, next: string, pattern: RegExp): string {
  if (pattern.test(next)) return next;
  if (pattern.test(previous)) return previous;
  return line;
}

function millionValue(line: string, next: string): number | null {
  const same = line.match(/до\s+(\d+(?:[,.]\d+)?)\s*млн/i);
  if (same?.[1] && /сумм/i.test(`${line} ${next}`)) return numberFrom(same[1]) * 1_000_000;
  const bare = line.match(/^(\d+(?:[,.]\d+)?)\s*млн/i);
  if (bare?.[1] && /сумм/i.test(next)) return numberFrom(bare[1]) * 1_000_000;
  const nextAmount = next.match(/^до\s+(\d+(?:[,.]\d+)?)\s*млн/i);
  if (nextAmount?.[1] && /сумм/i.test(line)) return numberFrom(nextAmount[1]) * 1_000_000;
  return null;
}

function yearValue(line: string): number | null {
  const match = line.match(/до\s+(\d+)\s*(?:лет|года|год)/i);
  return match?.[1] ? Number(match[1]) : null;
}

function firstPercent(line: string): number | null {
  const match = line.match(/(\d+(?:[,.]\d+)?)\s*%/);
  return match?.[1] ? numberFrom(match[1]) : null;
}

function numberFrom(value: string): number {
  return Number(value.replace(",", "."));
}
