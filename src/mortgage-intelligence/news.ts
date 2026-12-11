import { sourceAllowsUrl } from "./sources";
import type { ReviewStatus } from "./review";

export type BankingNews = {
  readonly newsId: string;
  readonly sourceId: string;
  readonly title: string;
  readonly publishedAt: string;
  readonly effectiveAt: string | null;
  readonly sourceUrl: string;
  readonly summary: string;
  readonly programIds: readonly string[];
  readonly reviewStatus: ReviewStatus;
};

export class NewsJournal {
  private readonly items: BankingNews[] = [];

  add(
    item: BankingNews,
  ):
    | { readonly ok: true; readonly duplicate: boolean; readonly item: BankingNews }
    | { readonly ok: false; readonly reason: string } {
    if (!sourceAllowsUrl(item.sourceId, item.sourceUrl)) {
      return { ok: false, reason: "source_url_not_allowed" };
    }
    const duplicate = this.items.find(
      (existing) =>
        existing.sourceUrl === item.sourceUrl &&
        existing.publishedAt === item.publishedAt &&
        existing.title.trim().toLowerCase() === item.title.trim().toLowerCase(),
    );
    if (!Object.hasOwn(item, "effectiveAt")) {
      return { ok: false, reason: "effective_date_required" };
    }
    if (duplicate) return { ok: true, duplicate: true, item: duplicate };
    this.items.push(item);
    return { ok: true, duplicate: false, item };
  }

  /**
   * A news item, including one about a future change, does not replace
   * the current program terms.
   */
  applyToPrograms(): { readonly ok: false; readonly reason: "news_does_not_replace_terms" } {
    return { ok: false, reason: "news_does_not_replace_terms" };
  }

  all(): readonly BankingNews[] {
    return this.items;
  }
}
