/**
 * Moscow schedule for a future monitor.
 * The runner stays off until sources, infrastructure and budget are approved.
 * Property refresh retries are a different queue and are not started here.
 */

/**
 * Prepared daily pass. It is not registered with the operating system.
 * A sleeping or powered-off Mac misses 08:00 and this plan does not catch up.
 * The same executor can move to an always-on host after a budget is approved.
 * No host is provisioned here.
 */
export const DAILY_MONITOR_PREPARATION = {
  timezone: "Europe/Moscow",
  cron: "0 8 * * *",
  enabled: false,
  stopOnAccessError: true,
  catchUpWhenMacWakes: false,
  alwaysOnHost: "not_provisioned",
} as const;

export function remainderAfterAccessError<T>(
  items: readonly T[],
  failedIndex: number,
): { readonly skipped: readonly T[] } {
  if (!DAILY_MONITOR_PREPARATION.stopOnAccessError || failedIndex < 0) {
    return { skipped: [] };
  }
  return { skipped: items.slice(failedIndex + 1) };
}

export const MORTGAGE_INTELLIGENCE_SCHEDULE = {
  timezone: "Europe/Moscow",
  enabled: false,
  monthlyBudgetRub: null,
  maxRequestsPerRun: 0,
  maxAttempts: 3,
  minIntervalMinutes: 180,
  jobs: [
    {
      id: "rates_and_programs",
      cron: "0 8 * * *",
      label: "Ставки и программы, ежедневно в 08:00 МСК",
    },
    {
      id: "bank_news",
      cron: "0 */4 * * *",
      label: "Банковские новости, каждые четыре часа",
    },
    {
      id: "weekly_report",
      cron: "0 9 * * 1",
      label: "Еженедельный аналитический отчёт, понедельник 09:00 МСК",
    },
  ],
} as const;

export type ScheduleRefusal =
  | "scheduler_disabled"
  | "budget_not_approved"
  | "request_budget_empty"
  | "overlap"
  | "too_frequent"
  | "attempts_exhausted"
  | "network_collection_not_approved";

export function runMortgageIntelligenceSchedule(input?: {
  readonly alreadyRunning?: boolean;
  readonly minutesSinceLastRun?: number;
  readonly attempt?: number;
}): { readonly ok: false; readonly reason: ScheduleRefusal } {
  const decision = scheduleGuard({
    enabled: MORTGAGE_INTELLIGENCE_SCHEDULE.enabled,
    monthlyBudgetRub: MORTGAGE_INTELLIGENCE_SCHEDULE.monthlyBudgetRub,
    maxRequestsPerRun: MORTGAGE_INTELLIGENCE_SCHEDULE.maxRequestsPerRun,
    alreadyRunning: input?.alreadyRunning ?? false,
    minutesSinceLastRun: input?.minutesSinceLastRun ?? Number.POSITIVE_INFINITY,
    minIntervalMinutes: MORTGAGE_INTELLIGENCE_SCHEDULE.minIntervalMinutes,
    attempt: input?.attempt ?? 1,
    maxAttempts: MORTGAGE_INTELLIGENCE_SCHEDULE.maxAttempts,
  });
  if (!decision.ok) return decision;
  return { ok: false, reason: "network_collection_not_approved" };
}

/** Guard checks used by tests. They do not enable the live runner. */
export function scheduleGuard(input: {
  readonly enabled: boolean;
  readonly monthlyBudgetRub: number | null;
  readonly maxRequestsPerRun: number;
  readonly alreadyRunning: boolean;
  readonly minutesSinceLastRun: number;
  readonly minIntervalMinutes: number;
  readonly attempt: number;
  readonly maxAttempts: number;
}): { readonly ok: false; readonly reason: ScheduleRefusal } | { readonly ok: true } {
  if (!input.enabled) return { ok: false, reason: "scheduler_disabled" };
  if (input.monthlyBudgetRub === null) {
    return { ok: false, reason: "budget_not_approved" };
  }
  if (input.maxRequestsPerRun <= 0) {
    return { ok: false, reason: "request_budget_empty" };
  }
  if (input.alreadyRunning) return { ok: false, reason: "overlap" };
  if (input.minutesSinceLastRun < input.minIntervalMinutes) {
    return { ok: false, reason: "too_frequent" };
  }
  if (input.attempt > input.maxAttempts) {
    return { ok: false, reason: "attempts_exhausted" };
  }
  return { ok: true };
}
