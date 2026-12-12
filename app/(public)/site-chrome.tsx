import Link from "next/link";

import { resolvePilotRuntimeConfig } from "../../src/pilot-hardening/config";
import { brandAssets } from "../../src/site-content/brand-assets";
import { commercialNavigation } from "../../src/site-content/commercial-navigation";
import { publicProfile } from "../../src/site-content/public-profile";
import { BrandImage } from "./brand-media";
import { CommunitySubscribeCards } from "./community-subscribe";

/**
 * A pilot/demo deployment must say so, visibly, on every public page — not
 * just via robots/noindex — so nobody mistakes it for the live product.
 * REDS_APPLICATION_MODE (src/pilot-hardening/config.ts) is the only switch.
 */
export function PilotModeBanner() {
  if (resolvePilotRuntimeConfig().mode === "production") return null;
  return (
    <p className="pilot-mode-banner" role="note">
      Пилот. Данные ограничены.
    </p>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link className="site-identity" href="/" aria-label="На главную">
          <BrandImage
            className="site-logo"
            src={brandAssets.logo}
            alt=""
            width={1254}
            height={1254}
          />
          <span className="site-identity-text">
            <span className="site-identity-descriptor">
              {publicProfile.brandDescriptor}
            </span>
            <span className="brand-mark">{publicProfile.shortBrand}</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Основная навигация">
          <details className="site-nav-group">
            <summary>Недвижимость</summary>
            <div>
              {commercialNavigation.slice(0, 4).map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </details>
          {commercialNavigation.slice(4).map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          className="button button-primary button-small site-header-cta"
          href={publicProfile.contactsHref}
        >
          Обсудить задачу
        </Link>

        <details className="site-menu">
          <summary>Меню</summary>
          <nav aria-label="Меню разделов">
            {commercialNavigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <section
          className="site-footer-column site-footer-sections"
          aria-label="Разделы"
        >
          <h2>Разделы</h2>
          <nav aria-label="Разделы сайта">
            <ul>
              {commercialNavigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <section className="site-footer-column" aria-label="Связь и сообщества">
          <h2>Связь и сообщества</h2>
          <ul>
            <li>
              <Link href={publicProfile.contactsHref}>Контакты</Link>
            </li>
            <li>
              <a href={publicProfile.phone.href}>{publicProfile.phone.label}</a>
            </li>
            <li>
              <a href={publicProfile.telegram.href}>
                {publicProfile.telegram.label}
              </a>
            </li>
          </ul>
          <p className="site-footer-subscribe-lead">
            Подписывайтесь на сообщества
          </p>
          <CommunitySubscribeCards />
        </section>

        <section className="site-footer-column" aria-label="Правовое">
          <h2>Правовое</h2>
          <ul>
            <li>
              <Link href="/privacy">Обработка персональных данных</Link>
            </li>
            <li>
              <Link href="/terms">Пользовательское соглашение</Link>
            </li>
          </ul>
        </section>
      </div>
    </footer>
  );
}
