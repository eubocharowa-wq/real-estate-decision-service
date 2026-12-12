import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import {
  FileMortgageStore,
  MANDATORY_MONITOR_SEQUENCE,
  MORTGAGE_COLLECTOR,
  MORTGAGE_COLLECTOR_SKILL,
  MORTGAGE_COLLECTOR_TOOLS,
  MORTGAGE_INTELLIGENCE_SCHEDULE,
  MORTGAGE_SOURCES,
  MortgageStoreError,
  VTB_ONE_TIME_LIMITS,
  browserProfileIsIsolated,
  importPilotObservations,
  importVtbIndexObservations,
  ingestCollectorObservation,
  prepareVtbCollectorRun,
  publicSnapshot,
} from "../../src/mortgage-intelligence";
import type { CollectorRuntimeProbe } from "../../src/mortgage-intelligence/collector";

const NOW = "2026-12-12T00:30:00+03:00";

const readyProbe: CollectorRuntimeProbe = {
  commandPresent: true,
  gatewayLoopback: true,
  browserProcess: true,
  mortgageAgentRegistered: true,
  mortgageSkillInstalled: true,
  schedulerRegistered: false,
  sourceReachableWithTls: true,
  browserProfileIsolated: true,
};

const draft = {
  importKey: "collector-packet-vtb",
  programId: "vtb_new_build",
  bankId: "vtb",
  programName: "ВТБ, проверка пакета",
  dataset: "operator" as const,
  sourceId: "vtb",
  sourceUrl: "https://www.vtb.ru/personal/ipoteka/stavki-po-ipoteke/",
  observedAt: "2026-12-12T00:10:00+03:00",
  now: NOW,
  propertyKinds: ["new_build"],
  evidenceIds: ["evidence:packet"],
  terms: {
    rate: { kind: "unknown" as const },
    rateConditions: [],
    psk: { state: "unknown" as const },
    loanAmountMin: { state: "unknown" as const },
    loanAmountMax: { state: "unknown" as const },
    downPaymentMinPercent: { state: "unknown" as const },
    downPaymentMaxPercent: { state: "unknown" as const },
    termMonthsMin: { state: "unknown" as const },
    termMonthsMax: { state: "unknown" as const },
    borrowerRequirements: [],
    propertyRequirements: [],
    regionalLimits: [],
    insurance: [],
    effectiveFrom: null,
    effectiveUntil: null,
    programStatus: "source_unavailable" as const,
    fieldSources: {},
  },
};

describe("mortgage collector runtime", () => {
  it("does not start a VTB run while collection is unapproved", () => {
    const run = prepareVtbCollectorRun(readyProbe);
    expect(run.started).toBe(false);
    expect(run.blockers).toContain("network_collection_not_approved");
    expect(run.bankId).toBe("vtb");
    expect(MORTGAGE_COLLECTOR.enabled).toBe(false);
    expect(MORTGAGE_COLLECTOR.openclaw).toBe(false);
    expect(MORTGAGE_COLLECTOR.networkCollection).toBe(false);
    expect(MORTGAGE_COLLECTOR_SKILL.registeredInGateway).toBe(false);
    expect(MORTGAGE_COLLECTOR_TOOLS.allow).toEqual(["browser"]);
    expect(MORTGAGE_COLLECTOR_TOOLS.deny).toEqual(
      expect.arrayContaining(["shell", "read", "write", "web_fetch", "cron"]),
    );
    expect(MORTGAGE_INTELLIGENCE_SCHEDULE.enabled).toBe(false);
    expect(run.blockers).not.toContain("source_not_reachable_with_tls");
    expect(prepareVtbCollectorRun({ ...readyProbe, sourceReachableWithTls: false }).blockers).toContain(
      "source_not_reachable_with_tls",
    );
    expect(browserProfileIsIsolated({
      profileName: "mortgage-collector",
      executablePath: "/Applications/Yandex.app/Contents/MacOS/Yandex",
      userDataDir: "/Users/elena/.openclaw/browser/mortgage-collector/user-data",
      cdpPort: 18811,
    })).toBe(true);
    expect(browserProfileIsIsolated({
      profileName: "user",
      executablePath: "/Applications/Yandex.app/Contents/MacOS/Yandex",
      userDataDir: "/Users/elena/Library/Application Support/Yandex/YandexBrowser",
      cdpPort: 18811,
    })).toBe(false);
    expect(MANDATORY_MONITOR_SEQUENCE).not.toContain("domclick");
    expect(MANDATORY_MONITOR_SEQUENCE).toHaveLength(10);
    expect(MORTGAGE_SOURCES.find((source) => source.id === "domclick")?.queue).toBe("extended");
    expect(VTB_ONE_TIME_LIMITS).toEqual({
      navigations: 1,
      modelCalls: 0,
      followLinks: false,
      estimatedCostRub: 0,
    });
  });

  it("stores the VTB index cards without the calculator rate", () => {
    const directory = mkdtempSync(join(tmpdir(), "mortgage-vtb-index-"));
    const file = new FileMortgageStore(join(directory, "store.json"));
    const store = file.load();
    importPilotObservations(store);
    const imported = importVtbIndexObservations(store);
    expect(imported.every((item) => item.ok)).toBe(true);
    expect(store.latest("vtb_secondary")?.terms.rate).toEqual({ kind: "unknown" });
    expect(store.latest("vtb_secondary")?.terms.downPaymentMinPercent).toEqual({
      state: "value",
      value: 20.1,
    });
    expect(store.latest("vtb_family")?.terms.loanAmountMax).toEqual({
      state: "value",
      value: 18_000_000,
    });
    expect(store.latest("vtb_combined")?.terms.loanAmountMax).toEqual({
      state: "value",
      value: 30_000_000,
    });
    expect(store.latest("vtb_izhs")?.terms.programStatus).toBe("conditions_unavailable");
    expect(publicSnapshot(store, ["vtb_secondary", "vtb_family", "vtb_new_build"], NOW)).toEqual([]);
    file.save(store);
    expect(file.load().history("vtb_secondary").length).toBeGreaterThan(1);
  });

  it("keeps the skill from confirming or publishing", () => {
    const skill = readFileSync("skills/mortgage-collector/SKILL.md", "utf8");
    expect(skill).toContain("mortgage-collector-v1");
    expect(skill).toContain("Never confirm");
    expect(skill).toContain("Do not use shell");
    expect(skill).toContain("Do not disable TLS");
    expect(skill).toContain("Never select the `user`, `chrome`, or `openclaw` profiles");
  });

  it("rejects a reviewer role and a synthetic packet", () => {
    const directory = mkdtempSync(join(tmpdir(), "mortgage-collector-"));
    const file = new FileMortgageStore(join(directory, "store.json"));
    const store = file.load();
    expect(
      ingestCollectorObservation(store, { reviewerId: "agent", draft }).ok,
    ).toBe(false);
    expect(
      ingestCollectorObservation(store, { draft: { ...draft, dataset: "synthetic" } }).ok,
    ).toBe(false);
    const accepted = ingestCollectorObservation(store, { draft });
    expect(accepted.ok).toBe(true);
    if (!accepted.ok) return;
    expect(accepted.version.reviewStatus).toBe("needs_review");
    expect(accepted.version.confirmation).toBeNull();
    file.save(store);
    const reloaded = file.load();
    expect(reloaded.latest("vtb_new_build")?.terms.downPaymentMinPercent).toEqual({
      state: "unknown",
    });
    expect(reloaded.latest("vtb_new_build")?.terms.rate).toEqual({ kind: "unknown" });
    expect(publicSnapshot(reloaded, ["vtb_new_build"], NOW)).toEqual([]);
  });

  it("rejects a conflicting writer, a live lock, and a broken checksum", () => {
    const directory = mkdtempSync(join(tmpdir(), "mortgage-store-"));
    const path = join(directory, "store.json");
    const first = new FileMortgageStore(path);
    const second = new FileMortgageStore(path, { lockTimeoutMs: 40 });
    const left = first.load();
    const right = second.load();
    ingestCollectorObservation(left, { draft });
    first.save(left);
    expect(() => second.save(right)).toThrow(MortgageStoreError);
    try {
      second.save(right);
    } catch (error) {
      expect((error as MortgageStoreError).code).toBe("store_conflict");
    }

    const locked = new FileMortgageStore(path, { lockTimeoutMs: 40 });
    locked.load();
    writeFileSync(`${path}.lock`, JSON.stringify({ pid: process.pid, at: Date.now() }));
    try {
      locked.save(locked.load());
      throw new Error("expected lock timeout");
    } catch (error) {
      expect((error as MortgageStoreError).code).toBe("store_lock_timeout");
    }

    const stale = new FileMortgageStore(path, { lockTimeoutMs: 500 });
    const staleStore = stale.load();
    writeFileSync(`${path}.lock`, JSON.stringify({ pid: 2147483000, at: Date.now() }));
    expect(() => stale.save(staleStore)).not.toThrow();

    const raw = JSON.parse(readFileSync(path, "utf8")) as { snapshot: { sequence: number } };
    raw.snapshot.sequence += 1;
    writeFileSync(path, JSON.stringify(raw));
    const broken = new FileMortgageStore(path);
    expect(broken.verify()).toEqual({ ok: false, reason: "integrity_failed" });
    expect(() => broken.load()).toThrow(MortgageStoreError);
    const restored = broken.restoreLatest();
    expect(restored.latest("vtb_new_build")?.terms.rate).toEqual({ kind: "unknown" });
    expect(broken.verify()).toEqual({ ok: true, format: "v1" });
  });

  it("reads a legacy snapshot and keeps the previous file as a backup", () => {
    const directory = mkdtempSync(join(tmpdir(), "mortgage-legacy-"));
    const path = join(directory, "store.json");
    writeFileSync(
      path,
      JSON.stringify({
        sequence: 0,
        programs: [],
        changes: [],
        runs: [],
        importKeys: [],
      }),
    );
    const file = new FileMortgageStore(path, { backupLimit: 2 });
    const store = file.load();
    expect(file.verify()).toEqual({ ok: true, format: "legacy" });
    ingestCollectorObservation(store, { draft });
    file.save(store);
    expect(file.verify()).toEqual({ ok: true, format: "v1" });
    const again = file.load();
    again.recordUnavailable({
      programId: "sber_programs",
      bankId: "sber",
      sourceId: "sber",
      at: NOW,
    });
    file.save(again);
    const backups = readdirSync(join(directory, "store.json.backups"));
    expect(backups.length).toBeGreaterThan(0);
  });
});
