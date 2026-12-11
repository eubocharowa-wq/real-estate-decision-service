/**
 * Autonomous mortgage pass.
 * Navigation stays in the isolated Yandex adapter. OpenClaw is not given a
 * browser: this OpenClaw version cannot pin one profile, and host control on
 * the shared gateway would also expose personal browsers.
 * A model is not called until a budget is approved.
 */
import { MANDATORY_MONITOR_SEQUENCE } from "./collector";
import { accessRestriction, extractBoundPage, extractLabeledTerms } from "./extract";
import type { BoundPage } from "./extract";
import type { ObservationDraft } from "./intake";
import { reviewCollectedTerms } from "./quality";
import type { QualityIssue } from "./quality";
import { runIsolatedCollection } from "./runner";
import type { IsolatedBrowser } from "./runner";
import { MORTGAGE_SOURCE_MAP } from "./source-map";
import type { SourceTopic } from "./source-map";
import type { MortgageConditionStore } from "./store";

export const OPENCLAW_ISOLATION = {
  choice: "isolated_yandex_adapter",
  hostBrowserControl: false,
  separateGateway: false,
  versionUpgrade: false,
  reason:
    "OpenClaw 2026.7.1 has no per-agent browser allowlist. Host control on the shared gateway would also allow the personal profiles. A second gateway and an upgrade would change the gateway already used by other agents. The mortgage agent receives no browser.",
} as const;

export const AUTONOMOUS_MONITOR = {
  timezone: "Europe/Moscow",
  installed: false,
  enabled: false,
  monthlyBudgetRub: null,
  maxNavigationsPerRun: 10,
  modelCallsPerRun: 0,
  continueAfterSourceFailure: true,
  catchUpBurst: false,
  jobs: [
    { id: "rates_and_programs", cron: "0 8 * * *" },
    { id: "bank_news", cron: "0 */4 * * *" },
    { id: "weekly_report", cron: "0 9 * * 1" },
  ],
} as const;

const PROGRAM_TOPICS: readonly SourceTopic[] = [
  "overview",
  "new_build",
  "secondary",
  "family",
  "izhs",
  "refinance",
];

export function pilotTargets(): readonly { readonly bankId: string; readonly sourceUrl: string }[] {
  const targets: { bankId: string; sourceUrl: string }[] = [];
  for (const bankId of MANDATORY_MONITOR_SEQUENCE) {
    const pages = MORTGAGE_SOURCE_MAP.filter(
      (row) => row.bankId === bankId && row.url && row.status === "found" && PROGRAM_TOPICS.includes(row.topic),
    );
    const overview = pages.find((row) => row.topic === "overview");
    const page = overview ?? pages[0];
    if (page?.url) targets.push({ bankId, sourceUrl: page.url });
  }
  return targets;
}

export function banksAfterSourceFailure<T extends { readonly bankId: string }>(
  items: readonly T[],
  failedBankId: string,
): readonly T[] {
  if (!AUTONOMOUS_MONITOR.continueAfterSourceFailure) return [];
  const index = items.findIndex((item) => item.bankId === failedBankId);
  if (index < 0) return items;
  return items.slice(index + 1);
}

export function openClawMayAnalyze(input: {
  readonly complex: boolean;
  readonly monthlyBudgetRub: number | null;
}): { readonly calls: number; readonly reason: "standard_extraction" | "budget_not_approved" | "complex_budget_approved" } {
  if (!input.complex) return { calls: 0, reason: "standard_extraction" };
  if (input.monthlyBudgetRub === null) return { calls: 0, reason: "budget_not_approved" };
  return { calls: 1, reason: "complex_budget_approved" };
}

export function dueJobs(input: {
  readonly enabled: boolean;
  readonly now: string;
  readonly lastRatesAt: string | null;
  readonly lastNewsAt: string | null;
  readonly lastReportAt: string | null;
}): readonly { readonly id: string; readonly due: boolean; readonly reason: string }[] {
  if (!input.enabled) {
    return AUTONOMOUS_MONITOR.jobs.map((job) => ({
      id: job.id,
      due: false,
      reason: "schedule_not_installed",
    }));
  }
  const now = Date.parse(input.now);
  return [
    {
      id: "rates_and_programs",
      due: !input.lastRatesAt || now - Date.parse(input.lastRatesAt) >= 20 * 60 * 60 * 1000,
      reason: "once_per_day",
    },
    {
      id: "bank_news",
      due: !input.lastNewsAt || now - Date.parse(input.lastNewsAt) >= 4 * 60 * 60 * 1000,
      reason: "once_per_interval",
    },
    {
      id: "weekly_report",
      due: moscowMonday(input.now) && (!input.lastReportAt || now - Date.parse(input.lastReportAt) >= 6 * 24 * 60 * 60 * 1000),
      reason: "monday_once",
    },
  ];
}

function moscowMonday(iso: string): boolean {
  const moscow = new Date(Date.parse(iso) + 3 * 60 * 60 * 1000);
  return moscow.getUTCDay() === 1;
}

export type PassBankResult = {
  readonly bankId: string;
  readonly sourceUrl: string | null;
  readonly status: "opened" | "blocked" | "no_program_page" | "not_attempted";
  readonly issues: readonly QualityIssue[];
};

export async function runAutonomousPass(input: {
  readonly browser: IsolatedBrowser;
  readonly profile: {
    readonly candidateDir: string;
    readonly dedicatedRoot: string;
    readonly cdpPort: number;
    readonly profileName: string;
  };
  readonly store: MortgageConditionStore;
  readonly now: string;
  readonly only?: readonly string[];
}): Promise<{
  readonly banksAttempted: number;
  readonly banksOpened: number;
  readonly banksBlocked: number;
  readonly programsStored: number;
  readonly documents: number;
  readonly modelCalls: number;
  readonly openclawCalls: number;
  readonly estimatedCostRub: number;
  readonly banks: readonly PassBankResult[];
}> {
  const banks: PassBankResult[] = [];
  let attempted = 0;
  let opened = 0;
  let blocked = 0;
  let stored = 0;
  await input.browser.start({
    userDataDir: input.profile.candidateDir,
    cdpPort: input.profile.cdpPort,
  });
  try {
  for (const bankId of MANDATORY_MONITOR_SEQUENCE) {
    if (input.only && !input.only.includes(bankId)) continue;
    if (attempted >= AUTONOMOUS_MONITOR.maxNavigationsPerRun) {
      banks.push({ bankId, sourceUrl: null, status: "not_attempted", issues: [] });
      continue;
    }
    const target = pilotTargets().find((item) => item.bankId === bankId);
    if (!target) {
      banks.push({ bankId, sourceUrl: null, status: "no_program_page", issues: [] });
      continue;
    }
    attempted += 1;
    let pageText = "";
    let restriction = "empty" as "open" | "blocked" | "empty";
    const analysis = openClawMayAnalyze({
      complex: false,
      monthlyBudgetRub: AUTONOMOUS_MONITOR.monthlyBudgetRub,
    });
    const result = await runIsolatedCollection({
      request: {
        bankId,
        sourceUrl: target.sourceUrl,
        approved: true,
        limits: {
          navigations: 1,
          modelCalls: analysis.calls,
          followLinks: false,
          estimatedCostRub: 0,
        },
      },
      profile: input.profile,
      browser: input.browser,
      now: input.now,
      extract: (capture) => {
        pageText = capture.text;
        restriction = accessRestriction(capture.text);
        if (restriction !== "open") return [];
        const terms = extractLabeledTerms(capture.text);
        const draft = observationDraft({
          bankId,
          sourceUrl: target.sourceUrl,
          now: input.now,
          terms,
        });
        const review = reviewCollectedTerms({
          bankHost: new URL(target.sourceUrl).hostname,
          sourceUrl: target.sourceUrl,
          observedAt: draft.observedAt,
          now: input.now,
          terms: draft.terms,
          pageText: capture.text,
          evidenceIds: draft.evidenceIds,
        });
        if (review.issues.includes("rate_labeled_as_down_payment")) {
          return [{ ...draft, terms: { ...draft.terms, rate: { kind: "unknown" }, rateConditions: [] } }];
        }
        return [draft];
      },
      store: input.store,
      manageBrowser: false,
    });
    const failed =
      restriction !== "open" ||
      result.navigationsUsed === 0 ||
      result.errors.some((error) => error.step === "tls" || error.step === "url" || error.step === "browser");
    if (failed || !input.store.latest(`${bankId}_overview`)) {
      if (!input.store.latest(`${bankId}_overview`)) {
        input.store.recordUnavailable({
          programId: `${bankId}_overview`,
          bankId,
          sourceId: bankId,
          at: input.now,
        });
      }
      blocked += 1;
      banks.push({ bankId, sourceUrl: target.sourceUrl, status: "blocked", issues: [] });
      continue;
    }
    const storedVersion = input.store.latest(`${bankId}_overview`);
    const issues = storedVersion
      ? reviewCollectedTerms({
          bankHost: new URL(target.sourceUrl).hostname,
          sourceUrl: target.sourceUrl,
          observedAt: storedVersion.observedAt,
          now: input.now,
          terms: storedVersion.terms,
          pageText,
          evidenceIds: storedVersion.evidenceIds,
        }).issues
      : [];
    if (storedVersion) stored += 1;
    opened += 1;
    banks.push({ bankId, sourceUrl: target.sourceUrl, status: "opened", issues });
  }
  } finally {
    await input.browser.stop();
  }
  return {
    banksAttempted: attempted,
    banksOpened: opened,
    banksBlocked: blocked,
    programsStored: stored,
    documents: 0,
    modelCalls: 0,
    openclawCalls: 0,
    estimatedCostRub: 0,
    banks,
  };
}

export const PROGRAM_PAGES = [
  {
    bankId: "vtb",
    sourceUrl: "https://www.vtb.ru/personal/ipoteka/novostrojki/",
    programId: "vtb_new_build",
    programName: "ВТБ, новостройка",
    propertyKinds: ["new_build"],
  },
  {
    bankId: "vtb",
    sourceUrl: "https://www.vtb.ru/personal/ipoteka/vtorichnoe-zhile/",
    programId: "vtb_secondary",
    programName: "ВТБ, вторичное жильё",
    propertyKinds: ["secondary"],
  },
  {
    bankId: "vtb",
    sourceUrl: "https://www.vtb.ru/personal/ipoteka/dlya-semej-s-detmi/",
    programId: "vtb_family",
    programName: "ВТБ, семейная ипотека",
    propertyKinds: ["new_build", "secondary"],
  },
  {
    bankId: "vtb",
    sourceUrl: "https://www.vtb.ru/personal/ipoteka/stroitelstvo-doma/",
    programId: "vtb_izhs",
    programName: "ВТБ, строительство дома",
    propertyKinds: ["house"],
  },
  {
    bankId: "domrf_bank",
    sourceUrl: "https://domrfbank.ru/mortgage/programs/novostrojki/",
    programId: "domrf_bank_new_build",
    programName: "Банк ДОМ.РФ, новостройка",
    propertyKinds: ["new_build"],
  },
  {
    bankId: "domrf_bank",
    sourceUrl: "https://domrfbank.ru/mortgage/programs/gotovoe-zhile/",
    programId: "domrf_bank_secondary",
    programName: "Банк ДОМ.РФ, готовое жильё",
    propertyKinds: ["secondary"],
  },
  {
    bankId: "domrf_bank",
    sourceUrl: "https://domrfbank.ru/mortgage/programs/family-mortgage/",
    programId: "domrf_bank_family",
    programName: "Банк ДОМ.РФ, семейная ипотека",
    propertyKinds: ["new_build", "secondary"],
  },
  {
    bankId: "domrf_bank",
    sourceUrl: "https://domrfbank.ru/mortgage/programs/ipoteka-na-pokupku-zhilogo-doma/",
    programId: "domrf_bank_house",
    programName: "Банк ДОМ.РФ, покупка жилого дома",
    propertyKinds: ["house"],
  },
] as const;

export function programPageTargets(): readonly { readonly bankId: string; readonly sourceUrl: string }[] {
  return PROGRAM_PAGES.map((page) => ({ bankId: page.bankId, sourceUrl: page.sourceUrl }));
}

export const OPENCLAW_ANALYSIS = {
  called: false,
  reason: "budget_not_approved",
  scheduler: "openclaw cron",
  jobsInstalled: false,
} as const;

export async function runProgramPagePass(input: {
  readonly browser: IsolatedBrowser;
  readonly profile: {
    readonly candidateDir: string;
    readonly dedicatedRoot: string;
    readonly cdpPort: number;
    readonly profileName: string;
  };
  readonly store: MortgageConditionStore;
  readonly now: string;
}): Promise<{
  readonly pagesAttempted: number;
  readonly pagesOpened: number;
  readonly programsStored: number;
  readonly ratesStored: number;
  readonly modelCalls: number;
  readonly openclawCalls: number;
  readonly estimatedCostRub: number;
  readonly cards: readonly {
    readonly programId: string;
    readonly programName: string;
    readonly sourceUrl: string;
    readonly status: "opened" | "blocked";
    readonly rate: string;
    readonly issues: readonly QualityIssue[];
  }[];
}> {
  const cards: {
    programId: string;
    programName: string;
    sourceUrl: string;
    status: "opened" | "blocked";
    rate: string;
    issues: QualityIssue[];
  }[] = [];
  let opened = 0;
  let stored = 0;
  let ratesStored = 0;
  await input.browser.start({
    userDataDir: input.profile.candidateDir,
    cdpPort: input.profile.cdpPort,
  });
  try {
    for (const page of PROGRAM_PAGES) {
      const captured: { bound: BoundPage | null; pageText: string } = { bound: null, pageText: "" };
      const result = await runIsolatedCollection({
        request: {
          bankId: page.bankId,
          sourceUrl: page.sourceUrl,
          approved: true,
          limits: { navigations: 1, modelCalls: 0, followLinks: false, estimatedCostRub: 0 },
        },
        profile: input.profile,
        browser: input.browser,
        now: input.now,
        extract: (capture) => {
          captured.pageText = capture.text;
          if (accessRestriction(capture.text) !== "open") return [];
          captured.bound = extractBoundPage(capture.text);
          const bound = captured.bound;
          const drafts = draftsFromPage({ page, bound, now: input.now });
          return drafts.flatMap((draft) => {
            const review = reviewCollectedTerms({
              bankHost: new URL(page.sourceUrl).hostname,
              sourceUrl: page.sourceUrl,
              observedAt: draft.observedAt,
              now: input.now,
              terms: draft.terms,
              pageText: captured.pageText,
              evidenceIds: draft.evidenceIds,
              documentsDisagree: bound.documentsDisagree,
            });
            if (review.issues.includes("number_not_bound") || review.issues.includes("rate_labeled_as_down_payment")) {
              return [{ ...draft, terms: { ...draft.terms, rate: { kind: "unknown" }, rateConditions: [] } }];
            }
            return [draft];
          });
        },
        store: input.store,
        manageBrowser: false,
      });
      const bound = captured.bound;
      const failed =
        bound === null ||
        result.navigationsUsed === 0 ||
        result.errors.some((error) => error.step === "tls" || error.step === "url" || error.step === "browser");
      if (failed) {
        cards.push({
          programId: page.programId,
          programName: page.programName,
          sourceUrl: page.sourceUrl,
          status: "blocked",
          rate: "unknown",
          issues: [],
        });
        continue;
      }
      opened += 1;
      const ids = [page.programId, ...bound.rows.map((row) => `${page.programId}_${row.key}`)];
      for (const programId of ids) {
        const version = input.store.latest(programId);
        if (!version) continue;
        stored += 1;
        if (version.terms.rate.kind === "fixed" || version.terms.rate.kind === "minimum") ratesStored += 1;
        const issues = reviewCollectedTerms({
          bankHost: new URL(page.sourceUrl).hostname,
          sourceUrl: page.sourceUrl,
          observedAt: version.observedAt,
          now: input.now,
          terms: version.terms,
          pageText: captured.pageText,
          evidenceIds: version.evidenceIds,
          documentsDisagree: bound.documentsDisagree,
        }).issues;
        cards.push({
          programId,
          programName: version.programName,
          sourceUrl: page.sourceUrl,
          status: "opened",
          rate: rateLabel(version.terms.rate),
          issues: [...issues],
        });
      }
    }
  } finally {
    await input.browser.stop();
  }
  return {
    pagesAttempted: PROGRAM_PAGES.length,
    pagesOpened: opened,
    programsStored: stored,
    ratesStored,
    modelCalls: 0,
    openclawCalls: OPENCLAW_ANALYSIS.called ? 1 : 0,
    estimatedCostRub: 0,
    cards,
  };
}

function draftsFromPage(input: {
  readonly page: (typeof PROGRAM_PAGES)[number];
  readonly bound: BoundPage;
  readonly now: string;
}): ObservationDraft[] {
  const pageDraft = observationDraft({
    bankId: input.page.bankId,
    sourceUrl: input.page.sourceUrl,
    now: input.now,
    terms: input.bound.terms,
    programId: input.page.programId,
    programName: input.page.programName,
    propertyKinds: input.page.propertyKinds,
  });
  const rows = input.bound.rows.map((row) =>
    observationDraft({
      bankId: input.page.bankId,
      sourceUrl: input.page.sourceUrl,
      now: input.now,
      terms: {
        ...input.bound.terms,
        rate: { kind: "fixed", percent: row.rate },
        rateConditions: [row.header, row.quote, row.amountQuote, ...input.bound.terms.rateConditions].filter(Boolean).slice(0, 8),
        loanAmountMax: row.amount === null ? { state: "unknown" } : { state: "value", value: row.amount },
        regionalLimits: row.region ? [row.region] : input.bound.terms.regionalLimits,
      },
      programId: `${input.page.programId}_${row.key}`,
      programName: row.programName,
      propertyKinds: input.page.propertyKinds,
    }),
  );
  return [pageDraft, ...rows];
}

function rateLabel(rate: ObservationDraft["terms"]["rate"]): string {
  if (rate.kind === "minimum") return `от ${rate.percent}%`;
  if (rate.kind === "fixed") return `${rate.percent}%`;
  if (rate.kind === "range") return `${rate.minPercent}–${rate.maxPercent}%`;
  return rate.kind;
}

export function observationDraft(input: {
  readonly bankId: string;
  readonly sourceUrl: string;
  readonly now: string;
  readonly terms: ObservationDraft["terms"];
  readonly programId?: string;
  readonly programName?: string;
  readonly propertyKinds?: readonly string[];
}): ObservationDraft {
  const day = input.now.slice(0, 19).replace(/[T:]/g, "-");
  const programId = input.programId ?? `${input.bankId}_overview`;
  return {
    importKey: `${programId}-${day}`,
    programId,
    bankId: input.bankId,
    programName: input.programName ?? `${input.bankId}, автоматический обзор`,
    dataset: "operator",
    sourceId: input.bankId,
    sourceUrl: input.sourceUrl,
    observedAt: input.now,
    now: input.now,
    propertyKinds: input.propertyKinds ? [...input.propertyKinds] : [],
    evidenceIds: [`evidence:${programId}-${day}`],
    terms: {
      ...input.terms,
      fieldSources: fieldSourceUrls(input.terms, input.sourceUrl),
    },
  };
}

function fieldSourceUrls(
  terms: ObservationDraft["terms"],
  sourceUrl: string,
): ObservationDraft["terms"]["fieldSources"] {
  const sources: Record<string, string> = {};
  if (terms.rate.kind === "fixed" || terms.rate.kind === "minimum" || terms.rate.kind === "range") sources.rate = sourceUrl;
  if (terms.psk.state === "range") sources.psk = sourceUrl;
  if (terms.loanAmountMax.state === "value") sources.loanAmountMax = sourceUrl;
  if (terms.downPaymentMinPercent.state === "value") sources.downPaymentMinPercent = sourceUrl;
  if (terms.termMonthsMax.state === "value") sources.termMonthsMax = sourceUrl;
  return sources;
}
