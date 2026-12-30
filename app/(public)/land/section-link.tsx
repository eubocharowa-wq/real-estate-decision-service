"use client";

import Link from "next/link";
import { useEffect } from "react";

/**
 * A native #anchor push is not a Next.js history entry. Back from the next
 * page then restores the hash and leaves the previous page mounted.
 */
export function LandSectionLink({
  section,
  className,
  children,
}: {
  section: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link className={className} href={`/land#${section}`}>
      {children}
    </Link>
  );
}

export function RestoreLandSection() {
  useEffect(() => {
    const scroll = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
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
