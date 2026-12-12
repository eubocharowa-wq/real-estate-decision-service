"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import {
  commercialNavigation,
  commercialPathname,
  propertyNavigation,
} from "../../src/site-content/commercial-navigation";

const headerSwitch = "(max-width: 1180px)";

function isCurrentPage(href: string, pathname: string, hash: string): boolean {
  const [path, anchor] = href.split("#");
  if (commercialPathname(path ?? href) !== commercialPathname(pathname)) {
    return false;
  }
  if (anchor) return hash === `#${anchor}`;
  if (commercialPathname(path ?? href) === "/about" && hash === "#contacts") {
    return false;
  }
  return true;
}

export function SiteNavigation() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  const desktopRef = useRef<HTMLDetailsElement>(null);
  const mobileRef = useRef<HTMLDetailsElement>(null);
  const desktopSummaryRef = useRef<HTMLElement>(null);
  const mobileSummaryRef = useRef<HTMLElement>(null);

  const closeMenus = () => {
    if (desktopRef.current) desktopRef.current.open = false;
    if (mobileRef.current) mobileRef.current.open = false;
  };

  useEffect(() => {
    closeMenus();
  }, [pathname]);

  useEffect(() => {
    const readHash = () => setHash(window.location.hash);
    readHash();
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (desktopRef.current?.open && !desktopRef.current.contains(target)) {
        desktopRef.current.open = false;
      }
      if (mobileRef.current?.open && !mobileRef.current.contains(target)) {
        mobileRef.current.open = false;
      }
    };
    const media =
      typeof window.matchMedia === "function"
        ? window.matchMedia(headerSwitch)
        : null;
    const onLayout = () => closeMenus();
    const onKeyCapture = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const desktopOpen = desktopRef.current?.open === true;
      const mobileOpen = mobileRef.current?.open === true;
      if (!desktopOpen && !mobileOpen) return;
      event.preventDefault();
      event.stopPropagation();
      closeMenus();
      const summary = desktopOpen
        ? desktopSummaryRef.current
        : mobileSummaryRef.current;
      summary?.focus();
    };
    window.addEventListener("hashchange", readHash);
    window.addEventListener("keydown", onKeyCapture, true);
    document.addEventListener("pointerdown", onPointerDown);
    media?.addEventListener("change", onLayout);
    return () => {
      window.removeEventListener("hashchange", readHash);
      window.removeEventListener("keydown", onKeyCapture, true);
      document.removeEventListener("pointerdown", onPointerDown);
      media?.removeEventListener("change", onLayout);
    };
  }, []);

  const propertyCurrent = propertyNavigation.some((item) =>
    isCurrentPage(item.href, pathname, hash),
  );

  return (
    <>
      <nav className="site-nav" aria-label="Основная навигация">
        <details className="site-nav-group" ref={desktopRef}>
          <summary
            className={propertyCurrent ? "is-current" : undefined}
            ref={desktopSummaryRef}
          >
            Недвижимость
          </summary>
          <div>
            {propertyNavigation.map((item) => (
              <Link
                key={item.href}
                aria-current={
                  isCurrentPage(item.href, pathname, hash) ? "page" : undefined
                }
                href={item.href}
                onClick={closeMenus}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </details>
        {commercialNavigation.slice(propertyNavigation.length).map((item) => (
          <Link
            key={item.href}
            aria-current={
              isCurrentPage(item.href, pathname, hash) ? "page" : undefined
            }
            href={item.href}
            onClick={closeMenus}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <details className="site-menu" ref={mobileRef}>
        <summary ref={mobileSummaryRef}>Меню</summary>
        <nav aria-label="Меню разделов">
          {commercialNavigation.map((item) => (
            <Link
              key={item.href}
              aria-current={
                isCurrentPage(item.href, pathname, hash) ? "page" : undefined
              }
              href={item.href}
              onClick={closeMenus}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </details>
    </>
  );
}
