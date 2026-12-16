import { entityIdSchema } from "../domain/common/schema";

import { mortgageSource, sourceAllowsUrl } from "./sources";

export type ObservedNumber =
  | { readonly state: "unknown" }
  | { readonly state: "absent" }
  | { readonly state: "value"; readonly value: number };

export type RateQuote =
  | { readonly kind: "unknown" }
  | { readonly kind: "absent" }
  | { readonly kind: "fixed"; readonly percent: number }
  | { readonly kind: "minimum"; readonly percent: number }
  | { readonly kind: "range"; readonly minPercent: number; readonly maxPercent: number };

export type PskRange =
  | { readonly state: "unknown" }
  | { readonly state: "absent" }
  | { readonly state: "range"; readonly minPercent: number; readonly maxPercent: number };

export type ProgramStatus =
  | "listed"
  | "conditions_unavailable"
  | "not_found"
  | "source_unavailable";

export type ProgramTerms = {
  readonly rate: RateQuote;
  readonly rateConditions: readonly string[];
  readonly psk: PskRange;
  readonly loanAmountMin: ObservedNumber;
  readonly loanAmountMax: ObservedNumber;
  readonly downPaymentMinPercent: ObservedNumber;
  readonly downPaymentMaxPercent: ObservedNumber;
  readonly termMonthsMin: ObservedNumber;
  readonly termMonthsMax: ObservedNumber;
  readonly borrowerRequirements: readonly string[];
  readonly propertyRequirements: readonly string[];
  readonly regionalLimits: readonly string[];
  readonly insurance: readonly string[];
  readonly effectiveFrom: string | null;
  readonly effectiveUntil: string | null;
  readonly programStatus: ProgramStatus;
  readonly fieldSources: Readonly<Record<string, string>>;
};

export type ObservationDraft = {
  readonly importKey: string;
  readonly programId: string;
  readonly bankId: string;
  readonly programName: string;
  readonly dataset: "synthetic" | "operator";
  readonly sourceId: string;
  readonly sourceUrl: string;
  readonly observedAt: string;
  readonly now: string;
  readonly propertyKinds: readonly string[];
  readonly terms: ProgramTerms;
  readonly evidenceIds: readonly string[];
};

const DATE_TIME =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?[+-]\d{2}:\d{2}$/;

export function observedValue(value: number): ObservedNumber {
  const parsed = parseAmount(value);
  if (!parsed.ok) throw new Error(parsed.reason);
  return { state: "value", value: parsed.value };
}

export function parseAmount(
  value: number,
): { readonly ok: true; readonly value: number } | { readonly ok: false; readonly reason: string } {
  if (!Number.isFinite(value) || value < 0) {
    return { ok: false, reason: "invalid_amount" };
  }
  return { ok: true, value };
}

export function parsePercent(
  value: number,
): { readonly ok: true; readonly value: number } | { readonly ok: false; readonly reason: string } {
  if (!Number.isFinite(value) || value < 0 || value > 100) {
    return { ok: false, reason: "invalid_percent" };
  }
  return { ok: true, value };
}

export function parseTimestamp(
  value: string,
  now: string,
): { readonly ok: true; readonly value: string } | { readonly ok: false; readonly reason: string } {
  if (!DATE_TIME.test(value) || Number.isNaN(Date.parse(value))) {
    return { ok: false, reason: "invalid_datetime" };
  }
  if (!DATE_TIME.test(now) || Number.isNaN(Date.parse(now))) {
    return { ok: false, reason: "invalid_datetime" };
  }
  if (Date.parse(value) > Date.parse(now)) {
    return { ok: false, reason: "datetime_in_future" };
  }
  return { ok: true, value };
}

function checkObserved(
  value: ObservedNumber,
  kind: "amount" | "percent",
): { readonly ok: true } | { readonly ok: false; readonly reason: string } {
  if (value.state !== "value") return { ok: true };
  return kind === "amount" ? parseAmount(value.value) : parsePercent(value.value);
}

function checkRate(
  rate: RateQuote,
): { readonly ok: true } | { readonly ok: false; readonly reason: string } {
  if (rate.kind === "unknown" || rate.kind === "absent") return { ok: true };
  if (rate.kind === "range") {
    const min = parsePercent(rate.minPercent);
    if (!min.ok) return min;
    const max = parsePercent(rate.maxPercent);
    if (!max.ok) return max;
    if (rate.minPercent > rate.maxPercent) {
      return { ok: false, reason: "invalid_range" };
    }
    return { ok: true };
  }
  return parsePercent(rate.percent);
}

export function validateObservation(
  input: ObservationDraft,
): { readonly ok: true } | { readonly ok: false; readonly reason: string } {
  if (!entityIdSchema.safeParse(input.programId).success) {
    return { ok: false, reason: "invalid_program_id" };
  }
  if (!entityIdSchema.safeParse(input.bankId).success) {
    return { ok: false, reason: "invalid_bank_id" };
  }
  if (!input.importKey.trim()) return { ok: false, reason: "invalid_import_key" };
  const source = mortgageSource(input.sourceId);
  if (!source) return { ok: false, reason: "source_not_allowed" };
  if (source.bankId !== input.bankId) {
    return { ok: false, reason: "source_bank_mismatch" };
  }
  if (!sourceAllowsUrl(input.sourceId, input.sourceUrl)) {
    return { ok: false, reason: "source_url_not_allowed" };
  }
  if (input.dataset === "operator" && source.queue === "fixture") {
    return { ok: false, reason: "fixture_source_cannot_be_operator" };
  }
  const observed = parseTimestamp(input.observedAt, input.now);
  if (!observed.ok) return observed;
  const rate = checkRate(input.terms.rate);
  if (!rate.ok) return rate;
  if (input.terms.rate.kind !== "unknown" && input.terms.rate.kind !== "absent") {
    if (input.terms.rateConditions.length === 0) {
      return { ok: false, reason: "rate_without_conditions" };
    }
  }
  const psk = input.terms.psk;
  if (psk.state === "range") {
    const min = parsePercent(psk.minPercent);
    if (!min.ok) return min;
    const max = parsePercent(psk.maxPercent);
    if (!max.ok) return max;
    if (psk.minPercent > psk.maxPercent) return { ok: false, reason: "invalid_range" };
  }
  for (const field of [
    input.terms.loanAmountMin,
    input.terms.loanAmountMax,
    input.terms.termMonthsMin,
    input.terms.termMonthsMax,
  ]) {
    const amount = checkObserved(field, "amount");
    if (!amount.ok) return amount;
  }
  for (const field of [
    input.terms.downPaymentMinPercent,
    input.terms.downPaymentMaxPercent,
  ]) {
    const percent = checkObserved(field, "percent");
    if (!percent.ok) return percent;
  }
  if (
    input.terms.loanAmountMin.state === "value" &&
    input.terms.loanAmountMax.state === "value" &&
    input.terms.loanAmountMin.value > input.terms.loanAmountMax.value
  ) {
    return { ok: false, reason: "invalid_range" };
  }
  for (const [field, url] of Object.entries(input.terms.fieldSources)) {
    if (!sourceAllowsUrl(input.sourceId, url)) {
      return { ok: false, reason: `field_source_not_allowed:${field}` };
    }
  }
  for (const date of [input.terms.effectiveFrom, input.terms.effectiveUntil]) {
    if (date !== null && !DATE_TIME.test(date)) {
      return { ok: false, reason: "invalid_datetime" };
    }
  }
  if (input.evidenceIds.length === 0 || input.evidenceIds.some((id) => !id.trim())) {
    return { ok: false, reason: "evidence_required" };
  }
  return { ok: true };
}

export const SUBSTANTIAL_FIELDS = [
  "rate",
  "psk",
  "loanAmountMin",
  "loanAmountMax",
  "downPaymentMinPercent",
  "downPaymentMaxPercent",
  "termMonthsMin",
  "termMonthsMax",
  "borrowerRequirements",
  "propertyRequirements",
  "regionalLimits",
  "insurance",
  "effectiveFrom",
  "effectiveUntil",
  "programStatus",
] as const;
