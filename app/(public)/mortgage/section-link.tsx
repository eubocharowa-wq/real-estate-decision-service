"use client";

import Link from "next/link";
import { useEffect } from "react";

const VIEW_KEY = "osnovanie-mortgage-view";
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
  openIds: string[];
  scrollY: number;
  hash: string;
  calculator?: MortgageCalculatorSnapshot;
};

let calculatorSnapshot: (() => MortgageCalculatorSnapshot) | null = null;
let pendingCalculator: MortgageCalculatorSnapshot | null = null;
let restoredLocationHash: string | null = null;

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

function restoreScroll(scrollY: number) {
  window.scrollTo(0, scrollY);
  requestAnimationFrame(() => {
    window.scrollTo(0, scrollY);
    requestAnimationFrame(() => window.scrollTo(0, scrollY));
  });
}

export function captureMortgageView() {
  const view: MortgageView = {
    openIds: programDetails()
      .filter((details) => details.open)
      .map((details) => details.id)
      .filter(Boolean),
    scrollY: window.scrollY,
    hash: window.location.hash,
    calculator: calculatorSnapshot?.(),
  };
  sessionStorage.setItem(VIEW_KEY, JSON.stringify(view));
}

function restoreMortgageView() {
  const raw = sessionStorage.getItem(VIEW_KEY);
  if (!raw) return false;
  try {
    const view = JSON.parse(raw) as MortgageView;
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
    sessionStorage.removeItem(VIEW_KEY);
    pendingCalculator = null;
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
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest("a");
      if (!link) return;
      if (isContactsHref(link.getAttribute("href"))) captureMortgageView();
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("pageshow", onPageShow);
    document.addEventListener("click", onClick, true);
    return () => {
      restoredLocationHash = null;
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("pageshow", onPageShow);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}
