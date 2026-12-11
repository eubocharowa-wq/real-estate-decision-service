import { z } from "zod";

import { verificationStatusSchema } from "../domain/common/schema";

type VerificationStatus = z.infer<typeof verificationStatusSchema>;

/**
 * Pipeline status of a mortgage observation.
 * It is not a replacement for verification_status.
 * An agent cannot move a record to confirmed or publication_approved.
 */
export const reviewStatuses = [
  "discovered",
  "extracted",
  "needs_review",
  "confirmed",
  "conflicting",
  "stale",
  "archived",
  "publication_approved",
] as const;

export type ReviewStatus = (typeof reviewStatuses)[number];

export const REVIEW_STATUS_LABELS: Record<ReviewStatus, string> = {
  discovered: "обнаружено",
  extracted: "извлечено",
  needs_review: "требует проверки",
  confirmed: "подтверждено",
  conflicting: "противоречие",
  stale: "устарело",
  archived: "архив",
  publication_approved: "допущено к публикации",
};

export type ReviewActor = "agent" | "reviewer";

const AGENT_STATUSES: readonly ReviewStatus[] = [
  "discovered",
  "extracted",
  "needs_review",
  "conflicting",
  "stale",
];

export function reviewTransition(input: {
  readonly actor: ReviewActor;
  readonly to: ReviewStatus;
  readonly dataset: "synthetic" | "operator";
}): { readonly ok: true } | { readonly ok: false; readonly reason: string } {
  if (input.actor === "agent" && !AGENT_STATUSES.includes(input.to)) {
    return {
      ok: false,
      reason: "agent_cannot_confirm_or_publish",
    };
  }
  if (input.to === "publication_approved" && input.dataset !== "operator") {
    return { ok: false, reason: "synthetic_data_cannot_be_published" };
  }
  return { ok: true };
}

export function verificationForReview(
  status: ReviewStatus,
): VerificationStatus {
  switch (status) {
    case "confirmed":
    case "publication_approved":
      return "confirmed";
    case "conflicting":
      return "conflicting";
    case "stale":
    case "archived":
      return "stale";
    case "discovered":
    case "extracted":
    case "needs_review":
      return "unconfirmed";
    default: {
      const exhaustive: never = status;
      return exhaustive;
    }
  }
}
