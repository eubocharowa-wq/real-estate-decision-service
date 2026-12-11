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

export function extractLabeledTerms(text: string): ProgramTerms {
  const lines = text.split(/\n/).map((line) => line.trim()).filter(Boolean);
  let down: number | null = null;
  let rate: RateQuote = { kind: "unknown" };
  let pskMin: number | null = null;
  let pskMax: number | null = null;
  let amountMax: number | null = null;
  let termMonths: number | null = null;
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index] ?? "";
    const around = [lines[index - 1], line, lines[index + 1]].filter(Boolean).join(" ");
    if (/калькулятор/i.test(around)) continue;
    const percent = firstPercent(line);
    const label = /взнос|ставк|пск|полн\w*\s+стоимост|сумм|срок/i.test(line) ? line : around;
    if (percent !== null && /взнос/i.test(label) && down === null) down = percent;
    if (
      percent !== null &&
      /ставк/i.test(label) &&
      !/взнос|пск|полн\w*\s+стоимост/i.test(label) &&
      rate.kind === "unknown"
    ) {
      rate = /от\s+\d/i.test(label) ? { kind: "minimum", percent } : { kind: "fixed", percent };
    }
    if (/пск|полн\w*\s+стоимост/i.test(label) && pskMin === null) {
      const range = label.match(/(\d+(?:[,.]\d+)?)\s*[–—-]\s*(\d+(?:[,.]\d+)?)/);
      if (range?.[1] && range[2]) {
        pskMin = numberFrom(range[1]);
        pskMax = numberFrom(range[2]);
      }
    }
    const millions = label.match(/до\s+(\d+(?:[,.]\d+)?)\s*млн/i);
    if (millions?.[1] && /сумм/i.test(label) && amountMax === null) {
      amountMax = numberFrom(millions[1]) * 1_000_000;
    }
    const years = label.match(/до\s+(\d+)\s*(?:лет|года|год)/i);
    if (years?.[1] && /срок/i.test(label) && termMonths === null) termMonths = Number(years[1]) * 12;
  }
  return {
    rate,
    rateConditions: rate.kind === "unknown" ? [] : ["Процент стоит в строке со словом «ставка»."],
    psk:
      pskMin !== null && pskMax !== null && pskMin <= pskMax
        ? { state: "range", minPercent: pskMin, maxPercent: pskMax }
        : { state: "unknown" },
    loanAmountMin: { state: "unknown" },
    loanAmountMax: amountMax === null ? { state: "unknown" } : { state: "value", value: amountMax },
    downPaymentMinPercent: down === null ? { state: "unknown" } : { state: "value", value: down },
    downPaymentMaxPercent: { state: "unknown" },
    termMonthsMin: { state: "unknown" },
    termMonthsMax: termMonths === null ? { state: "unknown" } : { state: "value", value: termMonths },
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

function firstPercent(line: string): number | null {
  const match = line.match(/(\d+(?:[,.]\d+)?)\s*%/);
  return match?.[1] ? numberFrom(match[1]) : null;
}

function numberFrom(value: string): number {
  return Number(value.replace(",", "."));
}
