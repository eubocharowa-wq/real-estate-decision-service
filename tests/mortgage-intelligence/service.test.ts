import { mkdirSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  AUTONOMOUS_MONITOR,
  MANDATORY_MONITOR_SEQUENCE,
  MortgageConditionStore,
  OPENCLAW_ISOLATION,
  banksAfterSourceFailure,
  collectorCannotConfirm,
  dueJobs,
  extractLabeledTerms,
  openClawMayAnalyze,
  pilotTargets,
  publicSnapshot,
  reviewCollectedTerms,
  runAutonomousPass,
} from "../../src/mortgage-intelligence";
import type { IsolatedBrowser } from "../../src/mortgage-intelligence/runner";

const NOW = "2026-12-12T01:20:00+03:00";

function profile() {
  const root = mkdtempSync(join(tmpdir(), "mortgage-service-"));
  const dedicated = join(root, "user-data");
  mkdirSync(dedicated);
  return {
    candidateDir: dedicated,
    dedicatedRoot: dedicated,
    cdpPort: 18811,
    profileName: "mortgage-collector",
  };
}

function browser(): IsolatedBrowser {
  return {
    async start() {},
    async open(url) {
      if (url.startsWith("https://www.rshb.ru/")) {
        return {
          requestedUrl: url,
          finalUrl: url,
          tlsVerified: true,
          text: "Первоначальный взнос от 20,1%\nСтавка от 16,5%\nСрок до 30 лет\nСумма до 12 млн",
          error: null,
        };
      }
      return {
        requestedUrl: url,
        finalUrl: url,
        tlsVerified: true,
        text: "Forbidden\nIf you are not a bot",
        error: null,
      };
    },
    async stop() {},
  };
}

describe("autonomous mortgage service", () => {
  it("keeps the collector off the personal browser and off the model", () => {
    expect(OPENCLAW_ISOLATION.hostBrowserControl).toBe(false);
    expect(OPENCLAW_ISOLATION.choice).toBe("isolated_yandex_adapter");
    expect(openClawMayAnalyze({ complex: true, monthlyBudgetRub: null })).toEqual({
      calls: 0,
      reason: "budget_not_approved",
    });
    expect(collectorCannotConfirm()).toEqual({ ok: false, reason: "collector_cannot_confirm" });
    expect(AUTONOMOUS_MONITOR.enabled).toBe(false);
    expect(AUTONOMOUS_MONITOR.continueAfterSourceFailure).toBe(true);
    expect(dueJobs({
      enabled: false,
      now: NOW,
      lastRatesAt: null,
      lastNewsAt: null,
      lastReportAt: null,
    }).every((job) => job.due === false)).toBe(true);
    expect(banksAfterSourceFailure(MANDATORY_MONITOR_SEQUENCE.map((bankId) => ({ bankId })), "sber").map((item) => item.bankId)).not.toContain("sber");
    expect(pilotTargets().some((item) => item.bankId === "domclick")).toBe(false);
    expect(pilotTargets().some((item) => item.bankId === "sovcombank")).toBe(false);
  });

  it("does not treat a down payment as a rate", () => {
    const terms = extractLabeledTerms("Калькулятор\nСтавка 20,4%\nПервоначальный взнос от 20,1%");
    expect(terms.rate).toEqual({ kind: "unknown" });
    expect(terms.downPaymentMinPercent).toEqual({ state: "value", value: 20.1 });
    const labeled = extractLabeledTerms("Первоначальный взнос от 20,1%\nСтавка от 16,5%\nПСК 18,1–22,4%");
    expect(labeled.rate).toEqual({ kind: "minimum", percent: 16.5 });
    expect(labeled.psk).toEqual({ state: "range", minPercent: 18.1, maxPercent: 22.4 });
  });

  it("continues after a blocked bank and does not publish", async () => {
    const store = new MortgageConditionStore();
    const pass = await runAutonomousPass({
      browser: browser(),
      profile: profile(),
      store,
      now: NOW,
    });
    expect(pass.banksOpened).toBe(1);
    expect(pass.banksBlocked).toBeGreaterThan(1);
    expect(pass.modelCalls).toBe(0);
    expect(pass.openclawCalls).toBe(0);
    expect(pass.estimatedCostRub).toBe(0);
    expect(store.latest("rshb_overview")?.terms.downPaymentMinPercent).toEqual({
      state: "value",
      value: 20.1,
    });
    expect(store.latest("sber_overview")).toBeNull();
    expect(pass.banks.find((item) => item.bankId === "sber")?.status).toBe("blocked");
    expect(pass.banks.find((item) => item.bankId === "psb")?.status).toBe("blocked");
    const review = reviewCollectedTerms({
      bankHost: "www.rshb.ru",
      sourceUrl: "https://www.rshb.ru/natural/mortgage",
      observedAt: NOW,
      now: NOW,
      terms: store.latest("rshb_overview")!.terms,
      pageText: "Первоначальный взнос от 20,1%\nСтавка от 16,5%",
      evidenceIds: ["evidence:rshb-auto-2026-12-12"],
    });
    expect(review.publish).toBe(false);
    expect(publicSnapshot(store, ["rshb_overview", "sber_overview"], NOW)).toEqual([]);
  });
});
