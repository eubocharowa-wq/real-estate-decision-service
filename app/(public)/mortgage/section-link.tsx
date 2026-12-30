"use client";

import Link from "next/link";
import { useEffect } from "react";

const VIEW_KEY = "osnovanie-mortgage-view";
const HISTORY_TOKEN_KEY = "osnovanieMortgageView";
export const MORTGAGE_RESTORE_EVENT = "osnovanie-mortgage-restore";

export type MortgageCalculatorDraft = {
  propertyPrice: string;
  downPaymentAmount: string;
  downPaymentPercent: string;
  annualRatePercent: string;
  termYears: string;
  oneTimeExpenses: string;
  annualInsurance: string;
};

export type MortgageCalculatorSnapshot = {
  programMode: boolean;
  current: MortgageCalculatorDraft;
  ordinaryDraft: MortgageCalculatorDraft;
  alternative: MortgageCalculatorDraft | null;
};

type MortgageView = {
  token: string;
  openIds: string[];
  scrollY: number;
  hash: string;
  calculator?: MortgageCalculatorSnapshot;
};

let calculatorSnapshot: (() => MortgageCalculatorSnapshot) | null = null;
let pendingCalculator: MortgageCalculatorSnapshot | null = null;
let restoredLocationHash: string | null = null;
let pointerScrollY: number | null = null;

export function registerMortgageCalculator(
  snapshot: () => MortgageCalculatorSnapshot,
) {
  calculatorSnapshot = snapshot;
  return () => {
    if (calculatorSnapshot === snapshot) calculatorSnapshot = null;
  };
}

export function takePendingMortgageCalculator() {
  const value = pendingCalculator;
  pendingCalculator = null;
  return value;
}

function openDetails(id: string) {
  const node = document.getElementById(id);
  if (!node) return;
  const details =
    node instanceof HTMLDetailsElement ? node : node.closest("details");
  if (details instanceof HTMLDetailsElement) details.open = true;
}

function programDetails(): HTMLDetailsElement[] {
  return [
    ...document.querySelectorAll<HTMLDetailsElement>(
      "details.mortgage-program-detail",
    ),
  ];
}

function historyRecord(): Record<string, unknown> {
  const state = window.history.state;
  return state && typeof state === "object"
    ? { ...(state as Record<string, unknown>) }
    : {};
}

function historyToken(): string | null {
  const token = historyRecord()[HISTORY_TOKEN_KEY];
  return typeof token === "string" && token ? token : null;
}

function stampHistoryToken(token: string) {
  window.history.replaceState(
    { ...historyRecord(), [HISTORY_TOKEN_KEY]: token },
    "",
  );
}

function newToken() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `mortgage-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function restoreScroll(scrollY: number) {
  const apply = () => {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, scrollY);
    root.style.scrollBehavior = previous;
  };
  apply();
  requestAnimationFrame(() => {
    apply();
    requestAnimationFrame(apply);
  });
  window.setTimeout(apply, 0);
  window.setTimeout(apply, 50);
  window.setTimeout(apply, 120);
}

function readSavedView(): MortgageView | null {
  const raw = sessionStorage.getItem(VIEW_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as MortgageView;
  } catch {
    sessionStorage.removeItem(VIEW_KEY);
    return null;
  }
}

function discardSavedView() {
  sessionStorage.removeItem(VIEW_KEY);
  pendingCalculator = null;
}

export function captureMortgageView() {
  const token = newToken();
  const view: MortgageView = {
    token,
    openIds: programDetails()
      .filter((details) => details.open)
      .map((details) => details.id)
      .filter(Boolean),
    scrollY: pointerScrollY ?? window.scrollY,
    hash: window.location.hash,
    calculator: calculatorSnapshot?.(),
  };
  stampHistoryToken(token);
  sessionStorage.setItem(VIEW_KEY, JSON.stringify(view));
  pointerScrollY = null;
}

function restoreMortgageView() {
  const view = readSavedView();
  if (!view) return false;
  if (!view.token || view.token !== historyToken()) {
    discardSavedView();
    return false;
  }
  try {
    restoredLocationHash = window.location.hash;
    for (const details of programDetails()) {
      details.open = view.openIds.includes(details.id);
    }
    pendingCalculator = view.calculator ?? null;
    window.dispatchEvent(new Event(MORTGAGE_RESTORE_EVENT));
    restoreScroll(view.scrollY);
    sessionStorage.removeItem(VIEW_KEY);
    return true;
  } catch {
    discardSavedView();
    restoredLocationHash = null;
    return false;
  }
}

function isContactsHref(href: string | null): boolean {
  if (!href) return false;
  return href === "/about#contacts" || href.endsWith("/about#contacts");
}

/**
 * A native #anchor is not a Next.js history entry. The link stays on
 * /mortgage, and a closed program opens again even when the hash is unchanged.
 */
export function MortgageSectionLink({
  section,
  className,
  children,
}: {
  section: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      className={className}
      href={`/mortgage#${section}`}
      onClick={() => openDetails(section)}
    >
      {children}
    </Link>
  );
}

export function RestoreMortgageSection() {
  useEffect(() => {
    const openFromHash = () => {
      if (restoredLocationHash !== null) return;
      const id = window.location.hash.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (target instanceof HTMLDetailsElement) {
        target.open = true;
      } else {
        openDetails(id);
      }
      target?.scrollIntoView({ block: "start" });
    };

    const restored = restoreMortgageView();
    const frame = restored ? 0 : requestAnimationFrame(openFromHash);

    const onHashChange = () => {
      if (
        restoredLocationHash !== null &&
        window.location.hash === restoredLocationHash
      ) {
        return;
      }
      restoredLocationHash = null;
      openFromHash();
    };
    const onPageShow = () => {
      if (sessionStorage.getItem(VIEW_KEY)) {
        restoreMortgageView();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      if (!link) return;
      if (isContactsHref(link.getAttribute("href"))) {
        pointerScrollY = window.scrollY;
      }
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      if (!link) return;
      if (isContactsHref(link.getAttribute("href"))) captureMortgageView();
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("pageshow", onPageShow);
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("click", onClick, true);
    return () => {
      restoredLocationHash = null;
      pointerScrollY = null;
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("pageshow", onPageShow);
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}
