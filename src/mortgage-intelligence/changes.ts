import type { ProgramTerms } from "./intake";

export type ConditionChangeKind =
  | "rate_changed"
  | "down_payment_changed"
  | "limit_changed"
  | "requirements_changed"
  | "program_appeared"
  | "program_ended"
  | "document_changed"
  | "unchanged"
  | "source_unavailable"
  | "insufficient_evidence";

export function classifyConditionChange(input: {
  readonly previous: ProgramTerms | null;
  readonly next: ProgramTerms | null;
  readonly previousDocument?: string | null;
  readonly nextDocument?: string | null;
  readonly explicitClosure?: boolean;
  readonly absentFromOverview?: boolean;
  readonly sourceUnavailable?: boolean;
  readonly ambiguous?: boolean;
}): {
  readonly kinds: readonly ConditionChangeKind[];
  readonly modelCallRequired: boolean;
} {
  if (input.sourceUnavailable) {
    return { kinds: ["source_unavailable"], modelCallRequired: false };
  }
  if (input.absentFromOverview && !input.explicitClosure) {
    return { kinds: ["insufficient_evidence"], modelCallRequired: false };
  }
  if (input.explicitClosure && input.previous && !input.next) {
    return { kinds: ["program_ended"], modelCallRequired: false };
  }
  if (!input.previous && input.next) {
    return { kinds: ["program_appeared"], modelCallRequired: false };
  }
  if (!input.previous || !input.next) {
    return { kinds: ["unchanged"], modelCallRequired: false };
  }
  const kinds: ConditionChangeKind[] = [];
  if (JSON.stringify(input.previous.rate) !== JSON.stringify(input.next.rate)) {
    kinds.push("rate_changed");
  }
  if (
    JSON.stringify(input.previous.downPaymentMinPercent) !==
      JSON.stringify(input.next.downPaymentMinPercent) ||
    JSON.stringify(input.previous.downPaymentMaxPercent) !==
      JSON.stringify(input.next.downPaymentMaxPercent)
  ) {
    kinds.push("down_payment_changed");
  }
  if (
    JSON.stringify(input.previous.loanAmountMin) !== JSON.stringify(input.next.loanAmountMin) ||
    JSON.stringify(input.previous.loanAmountMax) !== JSON.stringify(input.next.loanAmountMax) ||
    JSON.stringify(input.previous.termMonthsMin) !== JSON.stringify(input.next.termMonthsMin) ||
    JSON.stringify(input.previous.termMonthsMax) !== JSON.stringify(input.next.termMonthsMax)
  ) {
    kinds.push("limit_changed");
  }
  if (
    JSON.stringify(input.previous.borrowerRequirements) !==
      JSON.stringify(input.next.borrowerRequirements) ||
    JSON.stringify(input.previous.propertyRequirements) !==
      JSON.stringify(input.next.propertyRequirements) ||
    JSON.stringify(input.previous.regionalLimits) !== JSON.stringify(input.next.regionalLimits) ||
    JSON.stringify(input.previous.insurance) !== JSON.stringify(input.next.insurance)
  ) {
    kinds.push("requirements_changed");
  }
  if ((input.previousDocument ?? null) !== (input.nextDocument ?? null)) {
    kinds.push("document_changed");
  }
  if (kinds.length === 0) return { kinds: ["unchanged"], modelCallRequired: false };
  return { kinds, modelCallRequired: input.ambiguous === true };
}

export function modelCallsForChange(input: {
  readonly modelCallRequired: boolean;
  readonly modelCallLimit: number;
  readonly modelConfigured: boolean;
}): { readonly calls: number; readonly reason: "model_not_needed" | "model_not_approved" | "model_not_configured" | "model_allowed" } {
  if (!input.modelCallRequired) return { calls: 0, reason: "model_not_needed" };
  if (input.modelCallLimit <= 0) return { calls: 0, reason: "model_not_approved" };
  if (!input.modelConfigured) return { calls: 0, reason: "model_not_configured" };
  return { calls: 1, reason: "model_allowed" };
}
