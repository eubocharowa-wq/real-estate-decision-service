import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterEach, describe, expect, it } from "vitest";

import { readFileSync } from "node:fs";

import {
  FileMortgageStore,
  MORTGAGE_COLLECTOR,
  MortgageConditionStore,
  NewsJournal,
  importPilotObservations,
  issueReviewerGrant,
  observedValue,
  publicSnapshot,
  runSyntheticDemonstration,
} from "../../src/mortgage-intelligence";

const NOW = "2026-12-11T21:00:00+03:00";

afterEach(() => {
  delete process.env.MORTGAGE_REVIEWER_PASSPHRASE;
});

const operatorTerms = {
  rate: { kind: "fixed" as const, percent: 16 },
  rateConditions: ["Условие указано в тесте механизма."],
  psk: { state: "unknown" as const },
  loanAmountMin: { state: "unknown" as const },
  loanAmountMax: observedValue(100_000_000),
  downPaymentMinPercent: observedValue(20),
  downPaymentMaxPercent: { state: "unknown" as const },
  termMonthsMin: { state: "unknown" as const },
  termMonthsMax: observedValue(240),
  borrowerRequirements: ["Гражданство в тесте."],
  propertyRequirements: [],
  regionalLimits: ["пример"],
  insurance: [],
  effectiveFrom: null,
  effectiveUntil: null,
  programStatus: "listed" as const,
  fieldSources: { rate: "https://www.sberbank.ru/ru/person/credits/home" },
};

describe("mortgage intelligence pilot", () => {
  it("keeps history across a restart and ignores a repeated import", () => {
    const directory = mkdtempSync(join(tmpdir(), "mortgage-pilot-"));
    const file = new FileMortgageStore(join(directory, "store.json"));
    const store = file.load();
    const first = importPilotObservations(store);
    expect(first.imported.every((item) => item.ok)).toBe(true);
    file.save(store);
    const reloaded = file.load();
    expect(reloaded.history("vtb_new_build")).toHaveLength(1);
    const again = reloaded.observe({
      ...{
        importKey: "vtb-new-build-2026-12-11",
        programId: "vtb_new_build",
        bankId: "vtb",
        programName: "ВТБ, новостройка",
        dataset: "operator" as const,
        sourceId: "vtb",
        sourceUrl: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
        observedAt: "2026-12-11T20:00:00+03:00",
        now: NOW,
        propertyKinds: ["new_build"],
        evidenceIds: ["evidence:vtb-stavki-2026-12-11"],
        terms: operatorTerms,
      },
    });
    expect(again.ok && again.duplicate).toBe(true);
    expect(reloaded.history("vtb_new_build")).toHaveLength(1);
    expect(reloaded.latest("vtb_family")?.terms.rate).toEqual({
      kind: "minimum",
      percent: 6,
    });
    expect(publicSnapshot(reloaded, ["vtb_family", "vtb_new_build"], NOW)).toEqual([]);
  });

  it("rejects a bad rate, a foreign url, a future date and a bank mismatch", () => {
    const store = new MortgageConditionStore();
    const base = {
      importKey: "bad-1",
      programId: "vtb_new_build",
      bankId: "vtb",
      programName: "ВТБ",
      dataset: "operator" as const,
      sourceId: "vtb",
      sourceUrl: "https://www.vtb.ru/personal/ipoteka/",
      observedAt: "2026-12-11T20:00:00+03:00",
      now: NOW,
      propertyKinds: ["new_build"],
      evidenceIds: ["evidence:1"],
      terms: {
        ...operatorTerms,
        rate: { kind: "fixed" as const, percent: 120 },
        fieldSources: { rate: "https://www.vtb.ru/personal/ipoteka/" },
      },
    };
    expect(store.observe(base).ok).toBe(false);
    expect(
      store.observe({
        ...base,
        importKey: "bad-2",
        terms: { ...base.terms, rate: { kind: "fixed", percent: 10 } },
        sourceUrl: "https://evil.example/rate",
      }).ok,
    ).toBe(false);
    expect(
      store.observe({
        ...base,
        importKey: "bad-3",
        bankId: "sber",
        sourceId: "vtb",
        terms: { ...base.terms, rate: { kind: "fixed", percent: 10 } },
      }).ok,
    ).toBe(false);
    expect(
      store.observe({
        ...base,
        importKey: "bad-4",
        observedAt: "2026-12-12T20:00:00+03:00",
        terms: { ...base.terms, rate: { kind: "fixed", percent: 10 } },
      }).ok,
    ).toBe(false);
  });

  it("does not let an agent grant confirm or publish a version", () => {
    const demo = runSyntheticDemonstration();
    expect(demo.first.ok).toBe(true);
    expect(demo.publishAttempt).toEqual({
      ok: false,
      reason: "reviewer_grant_required",
    });
    expect(demo.unavailable).toMatchObject({ checkedAtUpdated: false });
    expect(demo.checkedAtAfterOutage).toBe("2026-12-01T08:00:00+03:00");
    expect(demo.store.changeLog().some((change) => change.field === "rate")).toBe(true);
    expect(demo.store.latest("test_program_new_build")?.reviewStatus).toBe("conflicting");
    expect(demo.snapshot).toEqual([]);
    process.env.MORTGAGE_REVIEWER_PASSPHRASE = "pilot-test-passphrase";
    const grant = issueReviewerGrant({
      reviewerId: "reviewer_elena",
      passphrase: "pilot-test-passphrase",
      issuedAt: NOW,
    });
    expect(grant.ok).toBe(true);
    if (!grant.ok) return;
    const store = new MortgageConditionStore();
    const saved = store.observe({
      importKey: "operator-1",
      programId: "operator_program",
      bankId: "sber",
      programName: "Проверка механизма",
      dataset: "operator",
      sourceId: "sber",
      sourceUrl: "https://www.sberbank.ru/ru/person/credits/home",
      observedAt: "2026-12-11T20:00:00+03:00",
      now: NOW,
      propertyKinds: ["new_build"],
      evidenceIds: ["evidence:test"],
      terms: operatorTerms,
    });
    expect(saved.ok).toBe(true);
    expect(
      store.confirmVersion({
        programId: "operator_program",
        versionNumber: 1,
        grant: { reviewerId: "reviewer_elena" },
        evidenceIds: ["evidence:test"],
        confirmedAt: NOW,
        now: NOW,
      }),
    ).toEqual({ ok: false, reason: "reviewer_grant_required" });
    expect(
      store.confirmVersion({
        programId: "operator_program",
        versionNumber: 1,
        grant: grant.grant,
        evidenceIds: ["evidence:test"],
        confirmedAt: NOW,
        now: NOW,
      }).ok,
    ).toBe(true);
    expect(store.history("operator_program")[0]?.confirmation?.versionNumber).toBe(1);
    expect(
      store.approvePublication({
        programId: "operator_program",
        versionNumber: 1,
        grant: grant.grant,
        approvedAt: NOW,
        now: NOW,
      }).ok,
    ).toBe(true);
    expect(publicSnapshot(store, ["operator_program"], NOW)).toHaveLength(1);
    expect(
      publicSnapshot(store, ["operator_program"], "2026-12-13T20:00:00+03:00"),
    ).toEqual([]);
  });

  it("records an unavailable source without inventing a rate", () => {
    const store = new MortgageConditionStore();
    const result = importPilotObservations(store);
    expect(result.sber).toMatchObject({
      status: "source_unavailable",
      checkedAtUpdated: false,
    });
    expect(result.domrf).toMatchObject({ status: "source_unavailable" });
    expect(store.latest("sber_programs")).toBeNull();
    expect(store.latest("vtb_new_build")?.terms.rate).toEqual({ kind: "unknown" });
  });

  it("does not let a future news item replace current terms", () => {
    const news = new NewsJournal();
    const item = {
      newsId: "news_1",
      sourceId: "vtb",
      title: "Изменение условий",
      publishedAt: "2026-12-11T10:00:00+03:00",
      effectiveAt: "2027-01-01T00:00:00+03:00",
      sourceUrl: "https://www.vtb.ru/personal/ipoteka/",
      summary: "Проверка дедупликации. Не заменяет условия.",
      programIds: ["vtb_family"],
      reviewStatus: "needs_review" as const,
    };
    const firstNews = news.add(item);
    const secondNews = news.add({ ...item, newsId: "news_2" });
    expect(firstNews.ok && firstNews.duplicate).toBe(false);
    expect(secondNews.ok && secondNews.duplicate).toBe(true);
    expect(news.applyToPrograms()).toEqual({
      ok: false,
      reason: "news_does_not_replace_terms",
    });
    expect(MORTGAGE_COLLECTOR.enabled).toBe(false);
    expect(MORTGAGE_COLLECTOR.denied).toContain("confirm_version");
    expect(MORTGAGE_COLLECTOR.openclaw).toBe(false);
  });

  it("is not imported by the public mortgage page", () => {
    const page = readFileSync("app/(public)/mortgage/page.tsx", "utf8");
    expect(page).not.toContain("mortgage-intelligence");
    expect(page).not.toContain("vtb_family");
  });
});
