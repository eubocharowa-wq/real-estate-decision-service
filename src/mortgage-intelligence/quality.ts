import type { ProgramTerms } from "./intake";

export type QualityIssue =
  | "source_host_mismatch"
  | "stale_or_undated"
  | "rate_labeled_as_down_payment"
  | "psk_incomplete"
  | "effective_date_missing"
  | "regional_limit_unparsed"
  | "document_conflict"
  | "evidence_missing"
  | "number_not_bound"
  | "ambiguous_change";

export type QualityReview = {
  readonly publish: false;
  readonly ownerReview: boolean;
  readonly issues: readonly QualityIssue[];
};

const FRESH_MS = 24 * 60 * 60 * 1000;

/**
 * Independent of the collector. It cannot confirm or publish.
 * A dispute is returned to the owner. Automatic publication stays closed.
 */
export function reviewCollectedTerms(input: {
  readonly bankHost: string;
  readonly sourceUrl: string;
  readonly observedAt: string;
  readonly now: string;
  readonly terms: ProgramTerms;
  readonly pageText: string;
  readonly evidenceIds: readonly string[];
  readonly documentsDisagree?: boolean;
  readonly ambiguous?: boolean;
}): QualityReview {
  const issues: QualityIssue[] = [];
  let host = "";
  try {
    host = new URL(input.sourceUrl).hostname;
  } catch {
    issues.push("source_host_mismatch");
  }
  if (host && host !== input.bankHost) issues.push("source_host_mismatch");
  const observed = Date.parse(input.observedAt);
  const now = Date.parse(input.now);
  if (!Number.isFinite(observed) || !Number.isFinite(now) || now - observed > FRESH_MS || observed > now) {
    issues.push("stale_or_undated");
  }
  if (downPaymentUsedAsRate(input.pageText, input.terms)) {
    issues.push("rate_labeled_as_down_payment");
  }
  if (!rateQuoteIsBound(input.pageText, input.terms) || !downPaymentQuoteIsBound(input.pageText, input.terms)) {
    issues.push("number_not_bound");
  }
  if (input.terms.psk.state === "range" && input.terms.psk.minPercent > input.terms.psk.maxPercent) {
    issues.push("psk_incomplete");
  }
  if (input.terms.effectiveFrom === null && mentionsEffectiveDate(input.pageText)) {
    issues.push("effective_date_missing");
  }
  if (/регион/i.test(input.pageText) && input.terms.regionalLimits.length === 0) {
    issues.push("regional_limit_unparsed");
  }
  if (input.documentsDisagree) issues.push("document_conflict");
  if (input.evidenceIds.length === 0) issues.push("evidence_missing");
  if (input.ambiguous) issues.push("ambiguous_change");
  return {
    publish: false,
    ownerReview: issues.length > 0,
    issues,
  };
}

export function collectorCannotConfirm(): {
  readonly ok: false;
  readonly reason: "collector_cannot_confirm";
} {
  return { ok: false, reason: "collector_cannot_confirm" };
}

function rateQuoteIsBound(text: string, terms: ProgramTerms): boolean {
  const rate = terms.rate;
  if (rate.kind !== "fixed" && rate.kind !== "minimum") return true;
  const page = compact(text);
  const form = String(rate.percent).replace(".", ",");
  const quoted = terms.rateConditions.map(compact).filter((line) => page.includes(line));
  const percentLine = quoted.find((line) => line.includes(form) || line.includes(String(rate.percent)));
  if (!percentLine || /скидк|калькулятор|платёж в месяц/i.test(percentLine)) return false;
  return quoted.some((line) => /ставк/i.test(line));
}

function downPaymentQuoteIsBound(text: string, terms: ProgramTerms): boolean {
  if (terms.downPaymentMinPercent.state !== "value") return true;
  const page = compact(text);
  const form = String(terms.downPaymentMinPercent.value).replace(".", ",");
  const at = page.indexOf(form);
  if (at < 0) return false;
  return /взнос/i.test(page.slice(Math.max(0, at - 60), at + 60));
}

function compact(value: string): string {
  return value.replace(/\u00a0/g, " ").replace(/[ \t]+/g, " ");
}

function downPaymentUsedAsRate(text: string, terms: ProgramTerms): boolean {
  if (terms.rate.kind !== "fixed" && terms.rate.kind !== "minimum") return false;
  const percent = terms.rate.kind === "fixed" ? terms.rate.percent : terms.rate.percent;
  const labeled = text.match(/взнос[^\n%]{0,40}(\d+(?:[,.]\d+)?)\s*%/i);
  if (!labeled?.[1]) return false;
  return Number(labeled[1].replace(",", ".")) === percent;
}

function mentionsEffectiveDate(text: string): boolean {
  return /вступ|действует с|с\s+\d{1,2}\s+[а-я]+/i.test(text);
}
