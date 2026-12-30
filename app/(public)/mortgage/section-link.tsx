"use client";

import Link from "next/link";
import { useEffect } from "react";

const VIEW_KEY = "osnovanie-mortgage-view";

type MortgageView = {
  openIds: string[];
  scrollY: number;
  hash: string;
};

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

export function captureMortgageView() {
  const view: MortgageView = {
    openIds: programDetails()
      .filter((details) => details.open)
      .map((details) => details.id)
      .filter(Boolean),
    scrollY: window.scrollY,
    hash: window.location.hash,
  };
  sessionStorage.setItem(VIEW_KEY, JSON.stringify(view));
}

function restoreMortgageView() {
  const raw = sessionStorage.getItem(VIEW_KEY);
  if (!raw) return false;
  try {
    const view = JSON.parse(raw) as MortgageView;
    for (const details of programDetails()) {
      details.open = view.openIds.includes(details.id);
    }
    if (view.hash) {
      const id = view.hash.slice(1);
      if (id) openDetails(id);
    }
    window.scrollTo(0, view.scrollY);
    return true;
  } catch {
    sessionStorage.removeItem(VIEW_KEY);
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
      const id = window.location.hash.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (target instanceof HTMLDetailsElement) {
        for (const details of programDetails()) {
          details.open = details.id === id;
        }
      } else {
        openDetails(id);
      }
      target?.scrollIntoView({ block: "start" });
    };

    const hashId = window.location.hash.slice(1);
    if (hashId) sessionStorage.removeItem(VIEW_KEY);
    const restored = hashId ? false : restoreMortgageView();
    const frame = restored ? 0 : requestAnimationFrame(openFromHash);

    const onHashChange = () => openFromHash();
    const onPageShow = () => {
      if (window.location.hash.slice(1)) {
        openFromHash();
        return;
      }
      restoreMortgageView();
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
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("pageshow", onPageShow);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}
