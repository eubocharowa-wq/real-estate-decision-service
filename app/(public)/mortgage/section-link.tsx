"use client";

import Link from "next/link";
import { useEffect } from "react";

function openDetails(id: string) {
  const node = document.getElementById(id);
  if (!node) return;
  const details =
    node instanceof HTMLDetailsElement ? node : node.closest("details");
  if (details instanceof HTMLDetailsElement) details.open = true;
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
    const scroll = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      openDetails(id);
      document.getElementById(id)?.scrollIntoView({ block: "start" });
    };
    const frame = requestAnimationFrame(scroll);
    window.addEventListener("hashchange", scroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", scroll);
    };
  }, []);
  return null;
}
