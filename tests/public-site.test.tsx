// @vitest-environment jsdom

import { existsSync } from "node:fs";
import { join } from "node:path";

import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
  usePathname: () => "/",
}));
vi.mock("next/server", () => ({ connection: vi.fn(async () => undefined) }));

import robots from "../app/robots";
import sitemap from "../app/sitemap";
import AboutPage, {
  metadata as aboutMetadata,
} from "../app/(public)/about/page";
import ExpertReviewPage, {
  metadata as expertReviewMetadata,
} from "../app/(public)/expert-review/page";
import HowItWorksPage from "../app/(public)/how-it-works/page";
import MaterialsPage from "../app/(public)/materials/page";
import CaseStudyPage, {
  generateStaticParams as generateCaseStudyParams,
} from "../app/(public)/materials/[materialSlug]/page";
import MethodologyPage from "../app/(public)/methodology/page";
import HomePage, { metadata as homeMetadata } from "../app/(public)/page";
import HousesPage, {
  metadata as housesMetadata,
} from "../app/(public)/houses/page";
import InvestmentsPage, {
  metadata as investmentsMetadata,
} from "../app/(public)/investments/page";
import LandPage, { metadata as landMetadata } from "../app/(public)/land/page";
import MortgagePage, {
  metadata as mortgageMetadata,
} from "../app/(public)/mortgage/page";
import SecondaryHousingPage, {
  metadata as secondaryMetadata,
} from "../app/(public)/secondary/page";
import ServicesPage, {
  metadata as servicesMetadata,
} from "../app/(public)/services/page";
import NewBuildingsGuidePage, {
  metadata as newBuildingsMetadata,
} from "../app/(public)/new-buildings/page";
import PropertyCheckPage, {
  metadata as propertyCheckMetadata,
} from "../app/(public)/property-check/page";
import PrivacyPage, {
  metadata as privacyMetadata,
} from "../app/(public)/privacy/page";
import SelectionPage from "../app/(public)/selection/page";
import {
  PilotModeBanner,
  SiteFooter,
  SiteHeader,
} from "../app/(public)/site-chrome";
import TermsPage, {
  metadata as termsMetadata,
} from "../app/(public)/terms/page";
import RegionPage, {
  generateStaticParams as generateRegionParams,
} from "../app/(public)/[region]/page";
import {
  INTERNAL_ROUTE_PREFIXES,
  PLACEHOLDER_BLOCKED_ROUTES,
  allPublicRoutes,
} from "../src/public-site";
import { caseStudies } from "../src/site-content/case-studies";
import { commercialNavigation } from "../src/site-content/commercial-navigation";
import {
  editorialPublications,
  editorialTopics,
  publicationsForTopic,
  publicationsNewestFirst,
} from "../src/site-content/editorial-publications";
import editorialArchive from "../src/site-content/editorial-publications.json";
import { cbiContacts } from "../src/site-content/contacts";
import { siteRegions } from "../src/site-content/regions";

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  window.location.hash = "";
  window.history.replaceState({}, "", "/");
});

describe("public site chrome", () => {
  it("renders the header with its identity link and primary call to action", () => {
    render(<SiteHeader />);

    expect(screen.getByRole("banner")).toBeDefined();
    expect(screen.getByLabelText("На главную").getAttribute("href")).toBe("/");
    expect(
      screen
        .getByRole("link", { name: "Обсудить объект с Еленой" })
        .getAttribute("href"),
    ).toBe("/about#contacts");
  });

  it("shows the site name as «Основание», not the old working brand", () => {
    render(<SiteHeader />);

    expect(screen.getByText("Основание")).toBeDefined();
    expect(screen.queryByText(/Decision Service/)).toBeNull();
    expect(screen.queryByText(/\bREDS\b/)).toBeNull();
  });

  it("exposes every navigation item in the main navigation", () => {
    render(<SiteHeader />);

    const primaryNavigation = screen.getByRole("navigation", {
      name: "Основная навигация",
    });

    for (const item of commercialNavigation) {
      expect(
        within(primaryNavigation)
          .getByRole("link", { name: item.label })
          .getAttribute("href"),
      ).toBe(item.href);
    }

    expect(primaryNavigation.innerHTML).not.toContain('href="/#mortgage"');
    expect(primaryNavigation.innerHTML).not.toContain('href="/selection"');
  });

  it("repeats the same sections in the mobile menu", () => {
    render(<SiteHeader />);

    const menu = screen.getByRole("navigation", { name: "Меню разделов" });

    expect(screen.getByText("Меню")).toBeDefined();
    for (const item of commercialNavigation) {
      expect(
        within(menu)
          .getByRole("link", { name: item.label })
          .getAttribute("href"),
      ).toBe(item.href);
    }
    expect(within(menu).queryByRole("link", { name: "Подбор" })).toBeNull();
    expect(
      within(menu).queryByRole("link", { name: "Ищу недвижимость" }),
    ).toBeNull();
  });

  it("renders the footer columns", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("contentinfo")).toBeDefined();
    const sections = screen.getByRole("region", { name: "Разделы" });
    for (const item of commercialNavigation) {
      expect(
        within(sections)
          .getByRole("link", { name: item.label })
          .getAttribute("href"),
      ).toBe(item.href);
    }
    expect(sections.innerHTML).not.toContain('href="/selection"');
    expect(sections.innerHTML).not.toContain('href="/comparison"');

    const legal = screen.getByRole("region", { name: "Правовое" });
    expect(
      within(legal)
        .getByRole("link", { name: "Обработка персональных данных" })
        .getAttribute("href"),
    ).toBe("/privacy");
    expect(
      within(legal)
        .getByRole("link", { name: "Пользовательское соглашение" })
        .getAttribute("href"),
    ).toBe("/terms");
    expect(legal.textContent).toContain(
      "проекты от 7 декабря 2026 года, не согласованные документы",
    );
  });

  it("shows the pilot banner outside production, and nothing in production", () => {
    vi.stubEnv("REDS_APPLICATION_MODE", "pilot");
    const { unmount } = render(<PilotModeBanner />);
    expect(screen.getByRole("note").textContent).toBe(
      "Пилот. Данные ограничены.",
    );
    unmount();

    vi.stubEnv("REDS_APPLICATION_MODE", "production");
    const { container } = render(<PilotModeBanner />);
    expect(container.textContent).toBe("");
  });

  it("keeps direct expert contact separate from the two community destinations", () => {
    render(<SiteFooter />);
    const contacts = screen.getByRole("region", { name: "Связь и сообщества" });
    for (const [label, href] of [
      ["Контакты", "/about#contacts"],
      ["+7 (910) 943-44-22", "tel:+79109434422"],
      ["Написать Елене в Telegram", "https://t.me/ELENA_BOCHAROWA"],
      ["ВКонтакте Подписаться на сообщество", "https://vk.ru/club231315767"],
      [
        "Telegram Подписаться на канал",
        "https://t.me/centr_nedvegemosti_osnovanie",
      ],
    ]) {
      expect(
        within(contacts)
          .getByRole("link", { name: label })
          .getAttribute("href"),
      ).toBe(href);
    }
  });

  it("points every navigation link at a route that exists", () => {
    render(
      <>
        <SiteHeader />
        <SiteFooter />
      </>,
    );

    const appDirectory = join(process.cwd(), "app");
    const hrefs = new Set(
      screen
        .getAllByRole("link")
        .map((link) => link.getAttribute("href") ?? "")
        .filter((href) => href.startsWith("/")),
    );

    expect(hrefs.size).toBeGreaterThan(0);
    for (const href of hrefs) {
      const pathname = href.split("#")[0];
      const segment = pathname === "/" ? "" : pathname.slice(1);
      // Public pages live in the (public) route group, internal screens sit
      // directly under app/ — either location answers the URL.
      const candidates = [
        join(appDirectory, "(public)", segment, "page.tsx"),
        join(appDirectory, segment, "page.tsx"),
      ];
      expect(
        candidates.some((candidate) => existsSync(candidate)),
        `no page renders ${href}`,
      ).toBe(true);
    }
  });
});

describe("public content pages", () => {
  it("renders the selection entry point for a synthetic test", async () => {
    vi.stubEnv("REDS_PUBLIC_DATA_WRITE_MODE", "synthetic_test");
    render(await SelectionPage());

    expect(
      screen.getByRole("heading", {
        name: "Опишите задачу — получите разобранный список",
      }),
    ).toBeDefined();
    expect(
      screen.getByText("Опишите, какую недвижимость вы ищете"),
    ).toBeDefined();
  });

  it("renders the how-it-works journey", () => {
    render(<HowItWorksPage />);

    expect(
      screen.getByRole("heading", { name: "Как работает подбор" }),
    ).toBeDefined();
    expect(
      screen.getByRole("heading", {
        name: "Каждый вариант получает две отдельные оценки",
      }),
    ).toBeDefined();
  });

  it("renders expert review without a placeholder or a digital-selection call", () => {
    const { container } = render(<ExpertReviewPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Сложные сделки с недвижимостью требуют особого внимания.",
      }),
    ).toBeDefined();
    expect(screen.getByText(/На этой странице нет тарифа/)).toBeDefined();
    expect(
      document.querySelector('img[src="/brand/experts/legal.webp"]'),
    ).not.toBeNull();
    expect(
      container.querySelector(
        'img[src="/brand/mkt-11c/expert-review-linked-homes.webp"]',
      ),
    ).not.toBeNull();
    expect(
      container.querySelector(
        'img[src="/brand/mkt-11c/expert-review-document-review.webp"]',
      ),
    ).not.toBeNull();
    expect(container.innerHTML).not.toContain(
      "/brand/property/secondary-interior.webp",
    );
    expect(container.innerHTML).not.toContain("/brand/property-check.webp");
    expect(
      screen
        .getByRole("link", { name: "Проверка недвижимости" })
        .getAttribute("href"),
    ).toBe("/property-check");
    expect(screen.queryByText(/ТРЕБУЕТСЯ ТЕКСТ/)).toBeNull();
    expect(screen.queryByText(/Центр Бизнес|скрининг/)).toBeNull();
    expect(container.querySelector("form, input, textarea")).toBeNull();
    expect(container.querySelector('[data-contour="invest"]')).not.toBeNull();
    expect(expertReviewMetadata.robots).toEqual({
      index: false,
      follow: false,
    });
  });

  it("renders the methodology page with the coverage note", () => {
    render(<MethodologyPage />);

    expect(
      screen.getByRole("heading", {
        name: "Соответствие и надёжность данных — разные величины",
      }),
    ).toBeDefined();
    expect(
      screen.getByRole("heading", { name: "Неизвестное — это не «нет»" }),
    ).toBeDefined();
    expect(
      screen.getByRole("heading", {
        name: "Процент соответствия не назначает языковая модель",
      }),
    ).toBeDefined();
    expect(
      screen.getByText(/Недоступный источник не исчезает из картины/),
    ).toBeDefined();
  });

  it("offers a factual expert profile and direct contact while intake is closed", () => {
    vi.stubEnv("REDS_PUBLIC_DATA_WRITE_MODE", "closed");
    const { container } = render(<AboutPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Елена Бочарова" }),
    ).toBeDefined();
    expect(screen.getByText("15 лет в недвижимости")).toBeDefined();
    expect(screen.getByText("Высшее юридическое образование")).toBeDefined();
    expect(
      screen.getByText(
        /Центр ипотеки и недвижимости «Основание»\. Проверяю документы, условия сделки и риски\. Показываю, что ещё нужно выяснить перед решением/,
      ),
    ).toBeDefined();
    expect(
      container.querySelector('img[src="/brand/about-cover.webp"]'),
    ).not.toBeNull();
    expect(
      screen.queryByText(/Центр Бизнес|скрининг|брокерскими по смыслу/),
    ).toBeNull();
    const contacts = screen.getByRole("region", {
      name: "Обсудим вашу задачу",
    });
    expect(contacts.id).toBe("contacts");
    expect(
      screen
        .getByRole("link", { name: "Обсудить объект с Еленой" })
        .getAttribute("href"),
    ).toBe("#contacts");
    expect(
      within(contacts)
        .getByRole("link", { name: "Написать Елене в Telegram" })
        .getAttribute("href"),
    ).toBe("https://t.me/ELENA_BOCHAROWA");
    expect(
      within(contacts)
        .getByRole("link", { name: "+7 (910) 943-44-22" })
        .getAttribute("href"),
    ).toBe("tel:+79109434422");
    expect(
      container.querySelector('form, input, textarea, a[href="/selection"]'),
    ).toBeNull();
    expect(screen.queryByText(/ТРЕБУЕТСЯ ТЕКСТ/)).toBeNull();
    expect(container.querySelector('[data-contour="invest"]')).not.toBeNull();
    expect(aboutMetadata.robots).toEqual({ index: false, follow: false });
  });

  it("keeps public metadata on concrete expert actions", () => {
    const descriptions = [
      homeMetadata.description,
      aboutMetadata.description,
      servicesMetadata.description,
      newBuildingsMetadata.description,
      secondaryMetadata.description,
      housesMetadata.description,
      landMetadata.description,
      mortgageMetadata.description,
      propertyCheckMetadata.description,
      expertReviewMetadata.description,
      investmentsMetadata.description,
      termsMetadata.description,
      privacyMetadata.description,
    ].map((value) => String(value ?? ""));

    for (const description of descriptions) {
      expect(description).not.toMatch(/помога|помогу|помочь/i);
    }
    expect(homeMetadata.description).toContain(
      "проверяет недвижимость и сопровождает сделки",
    );
  });

  it("links each commercial direction to its own page", () => {
    const { container } = render(
      <>
        <SiteHeader />
        <HomePage />
        <SiteFooter />
      </>,
    );

    const menu = screen.getByRole("navigation", { name: "Меню разделов" });
    const footer = screen.getByRole("region", { name: "Разделы" });
    for (const item of commercialNavigation) {
      expect(
        within(menu)
          .getByRole("link", { name: item.label })
          .getAttribute("href"),
      ).toBe(item.href);
      expect(
        within(footer)
          .getByRole("link", { name: item.label })
          .getAttribute("href"),
      ).toBe(item.href);
    }

    const home = container.querySelector(".home-concept");
    expect(home).not.toBeNull();
    const directions = home as HTMLElement;
    expect(
      within(directions)
        .getByRole("link", { name: "Новостройки" })
        .getAttribute("href"),
    ).toBe("/new-buildings");
    expect(
      within(directions)
        .getByRole("link", { name: "Вторичное жильё" })
        .getAttribute("href"),
    ).toBe("/secondary");
    expect(
      within(directions)
        .getByRole("link", { name: "Дома" })
        .getAttribute("href"),
    ).toBe("/houses");
    expect(
      within(directions)
        .getByRole("link", { name: "Земельные участки" })
        .getAttribute("href"),
    ).toBe("/land");
    expect(
      within(directions)
        .getByRole("link", { name: "Ипотека" })
        .getAttribute("href"),
    ).toBe("/mortgage");
    expect(
      within(directions)
        .getByRole("link", { name: "Инвестиции" })
        .getAttribute("href"),
    ).toBe("/investments");
    expect(
      within(directions)
        .getByRole("link", { name: "Услуги" })
        .getAttribute("href"),
    ).toBe("/services");
    expect(
      within(directions)
        .getByRole("link", { name: "Проверка недвижимости" })
        .getAttribute("href"),
    ).toBe("/property-check");
    expect(container.querySelector(".hero-cover figcaption")).toBeNull();
    expect(container.querySelector(".brand-cover figcaption")).toBeNull();
    expect(directions.querySelector("form, input, textarea")).toBeNull();
    expect(directions.innerHTML).not.toContain('href="/#mortgage"');
    expect(directions.innerHTML).not.toContain('href="/mortgage/complex"');
    expect(directions.innerHTML).not.toContain('href="/selection"');
    const discuss = screen.getAllByRole("link", {
      name: "Обсудить объект с Еленой",
    });
    expect(discuss.length).toBeGreaterThan(0);
    for (const link of discuss) {
      expect(link.getAttribute("href")).toBe("/about#contacts");
    }
  });

  it("does not link the static preview at the removed add-url route", () => {
    vi.stubEnv("GITHUB_PAGES_STATIC_PREVIEW", "1");
    const { container } = render(
      <>
        <SiteHeader />
        <HomePage />
        <SiteFooter />
      </>,
    );

    expect(container.innerHTML).not.toContain('href="/add-url"');
    expect(container.innerHTML).not.toContain('href="/comparison"');
    expect(container.innerHTML).not.toContain('href="/mortgage/complex"');
    expect(container.innerHTML).not.toContain('href="/selection"');
    expect(
      screen
        .getByRole("link", { name: "Проверка недвижимости" })
        .getAttribute("href"),
    ).toBe("/property-check");
    expect(container.innerHTML).toContain(
      'src="/real-estate-decision-service/brand/brand-logo.webp"',
    );
    expect(container.innerHTML).toContain(
      'src="/real-estate-decision-service/brand/elena-portrait.webp"',
    );
  });

  it("sends closed digital intake to Elena instead of promising a new request", () => {
    vi.stubEnv("REDS_PUBLIC_DATA_WRITE_MODE", "disabled");
    render(
      <>
        <SiteHeader />
        <HomePage />
      </>,
    );

    expect(screen.queryByText(/не принимает новые запросы/)).toBeNull();
    expect(
      screen.queryByRole("link", { name: "Начать бесплатный подбор" }),
    ).toBeNull();
    expect(
      screen.getByText(/Объём, срок и стоимость согласуем до начала/),
    ).toBeDefined();
    const discuss = screen.getAllByRole("link", {
      name: "Обсудить объект с Еленой",
    });
    expect(discuss.length).toBeGreaterThan(0);
    for (const link of discuss) {
      expect(link.getAttribute("href")).toBe("/about#contacts");
    }
    expect(screen.queryByRole("link", { name: "Ищу недвижимость" })).toBeNull();
    expect(screen.queryByRole("link", { name: "Начать подбор" })).toBeNull();
    expect(
      screen
        .getByRole("link", { name: "Проверка недвижимости" })
        .getAttribute("href"),
    ).toBe("/property-check");
    for (const link of screen.getAllByRole("link", { name: "Ипотека" })) {
      expect(link.getAttribute("href")).toBe("/mortgage");
    }
    expect(screen.queryByRole("textbox")).toBeNull();
  });

  it("starts new-building choice with buyer goals and keeps a direct expert path", () => {
    const { container } = render(<NewBuildingsGuidePage />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Покупка новостройки начинается с вашей цели",
      }),
    ).toBeDefined();
    expect(screen.queryByText(/Гид по новостройкам/)).toBeNull();
    expect(screen.queryByText(/Публичный каталог/)).toBeNull();
    expect(screen.queryByText(/Тула и область/)).toBeNull();
    expect(newBuildingsMetadata.description).not.toMatch(/Тул/);
    expect(
      screen.getByRole("heading", {
        name: "Цель покупки задаёт критерии выбора",
      }),
    ).toBeDefined();
    expect(
      screen.getByRole("heading", {
        name: "Что определяет круг подходящих вариантов",
      }),
    ).toBeDefined();
    expect(
      screen.getByRole("heading", { name: "Для сдачи в аренду" }),
    ).toBeDefined();
    expect(
      screen.getByRole("heading", { name: "С расчётом на будущую продажу" }),
    ).toBeDefined();
    expect(container.innerHTML.indexOf('id="goals"')).toBeLessThan(
      container.innerHTML.indexOf('id="criteria"'),
    );
    expect(
      screen.getByText(/Объём, срок и стоимость работы согласуем заранее/),
    ).toBeDefined();
    expect(
      screen.getByText(/Будущую доходность они не гарантируют/),
    ).toBeDefined();
    expect(screen.queryByText(/не техническое обследование/)).toBeNull();
    expect(
      screen.getByText(/не заменяет техническое обследование/),
    ).toBeDefined();
    expect(
      screen.getByText(/Решение об одобрении принимает банк/),
    ).toBeDefined();
    expect(container.querySelector("form, input, textarea")).toBeNull();
    expect(container.innerHTML).not.toMatch(/₽|\d[\d\s]*руб/);
    expect(container.innerHTML).not.toContain('href="/selection"');
    expect(
      screen
        .getByRole("link", { name: "Обсудить выбор новостройки" })
        .getAttribute("href"),
    ).toBe("/about#contacts");
    expect(
      screen
        .getByRole("link", { name: "Проверить выбранную квартиру" })
        .getAttribute("href"),
    ).toBe("/about#contacts");
    expect(
      screen
        .getByRole("link", { name: "Подробнее об ипотеке" })
        .getAttribute("href"),
    ).toBe("/mortgage");
    expect(
      container.querySelector('img[src="/brand/mkt-11c/newbuild-life.webp"]'),
    ).not.toBeNull();
    expect(
      container.querySelector('img[src="/brand/mkt-11c/newbuild-checks.webp"]'),
    ).not.toBeNull();
    expect(
      container.querySelector(
        'img[src="/brand/mkt-11c/materials-newbuild-investment.webp"]',
      ),
    ).not.toBeNull();
    expect(
      screen.getAllByText(/не конкретный объект и не панорама города/),
    ).toHaveLength(3);
    expect(newBuildingsMetadata.robots).toEqual({
      index: false,
      follow: false,
    });
    expect(newBuildingsMetadata.title).toBe("Новостройки — Основание");
    const portraits = [
      ...container.querySelectorAll('img[alt="Елена Бочарова"]'),
    ];
    expect(portraits.map((image) => image.getAttribute("src"))).toEqual([
      "/brand/experts/new-buildings.webp",
    ]);
  });

  it("explains a resale apartment without a catalogue or a guaranteed sale", () => {
    const { container } = render(<SecondaryHousingPage />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Покупка и продажа квартир на вторичном рынке",
      }),
    ).toBeDefined();
    expect(
      screen.getByText(
        /не является гарантией абсолютной юридической безопасности/,
      ),
    ).toBeDefined();
    expect(
      screen.getByText(
        /Визуальный осмотр не заменяет техническое обследование/,
      ),
    ).toBeDefined();
    expect(
      screen.getByText(/Срок продажи и цена не гарантируются/),
    ).toBeDefined();
    expect(
      screen.getByText(/Решение об одобрении принимает банк/),
    ).toBeDefined();
    expect(
      screen.getAllByText("Изображение носит иллюстративный характер"),
    ).toHaveLength(5);
    expect(
      screen.queryByText(/не конкретный объект и не панорама города/),
    ).toBeNull();
    expect(container.querySelector("form, input, textarea")).toBeNull();
    expect(container.innerHTML).not.toMatch(/₽|\d[\d\s]*руб/);
    expect(container.innerHTML).not.toContain('href="/selection"');
    expect(
      screen
        .getByRole("link", { name: "Перейти к сложным сделкам" })
        .getAttribute("href"),
    ).toBe("/expert-review");
    for (const [name, href] of [
      ["Купить квартиру", "/secondary#buy"],
      ["Продать квартиру", "/secondary#sell"],
      ["Продать и купить другую", "/secondary#linked"],
      ["Обсудить покупку", "/about#contacts"],
      ["Обсудить продажу", "/about#contacts"],
      ["Обсудить две сделки", "/about#contacts"],
    ] as const) {
      expect(screen.getByRole("link", { name }).getAttribute("href")).toBe(
        href,
      );
    }
    expect(
      screen
        .getByRole("link", { name: "Подробнее об ипотеке" })
        .getAttribute("href"),
    ).toBe("/mortgage");
    for (const src of [
      "/brand/secondary/night-river.webp",
      "/brand/secondary/blue-kitchen.webp",
      "/brand/secondary/family-breakfast.webp",
      "/brand/secondary/sunny-bedroom.webp",
      "/brand/secondary/city-dusk.webp",
    ]) {
      expect(container.querySelector(`img[src="${src}"]`)).not.toBeNull();
    }
    expect(
      container.querySelector('img[src="/brand/mkt-11c/secondary-tasks.webp"]'),
    ).toBeNull();
    expect(
      container.querySelector('img[alt="Елена Бочарова"]')?.getAttribute("src"),
    ).toBe("/brand/elena-portrait.webp");
    expect(secondaryMetadata.robots).toEqual({ index: false, follow: false });
    expect(secondaryMetadata.title).toBe("Вторичное жильё — Основание");
  });

  it("explains a country house without a catalogue or a building survey", () => {
    const { container } = render(<HousesPage />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Покупка, продажа и строительство загородных домов",
      }),
    ).toBeDefined();
    expect(
      screen.getByText(
        /Визуальный осмотр не заменяет профессионального строительного обследования/,
      ),
    ).toBeDefined();
    expect(
      screen.getByText(
        /Технический надзор и инженерные расчёты выполняет профильный специалист/,
      ),
    ).toBeDefined();
    expect(
      screen.getByText(/Решение об одобрении принимает банк/),
    ).toBeDefined();
    expect(
      screen.getByText(/Работаю с загородной недвижимостью по всей России/),
    ).toBeDefined();
    expect(container.textContent).not.toMatch(/Тул/);
    expect(housesMetadata.description).not.toMatch(/Тул/);
    expect(
      screen.getAllByText("Изображение носит иллюстративный характер"),
    ).toHaveLength(5);
    expect(container.querySelector("form, input, textarea")).toBeNull();
    expect(container.innerHTML).not.toMatch(/₽|\d[\d\s]*руб/);
    expect(container.innerHTML).not.toContain('href="/selection"');
    expect(container.innerHTML).not.toContain('href="/land"');
    for (const [name, href] of [
      ["Купить дом", "/houses#buy"],
      ["Продать дом", "/houses#sell"],
      ["Построить дом", "/houses#build"],
      ["Уже выбрали дом? Проверить перед покупкой", "/houses#inspect"],
      ["Обсудить покупку дома", "/about#contacts"],
      ["Обсудить продажу дома", "/about#contacts"],
      ["Обсудить выбранный дом", "/about#contacts"],
      ["Обсудить строительство дома", "/about#contacts"],
      ["Перейти к выездной проверке", "/property-check"],
      ["Перейти к сложным сделкам", "/expert-review"],
    ] as const) {
      expect(screen.getByRole("link", { name }).getAttribute("href")).toBe(
        href,
      );
    }
    expect(
      screen
        .getByRole("link", { name: "Подробнее об ипотеке" })
        .getAttribute("href"),
    ).toBe("/mortgage");
    for (const src of [
      "/brand/houses/01-house-garden.webp",
      "/brand/houses/02-house-plot.webp",
      "/brand/houses/03-living-room.webp",
      "/brand/houses/04-construction.webp",
      "/brand/houses/05-terrace-evening.webp",
    ]) {
      expect(container.querySelector(`img[src="${src}"]`)).not.toBeNull();
    }
    expect(
      container.querySelector('img[src="/brand/mkt-11c/houses-life.webp"]'),
    ).toBeNull();
    expect(
      container.querySelector(
        'img[src="/brand/mkt-11c/houses-construction.webp"]',
      ),
    ).toBeNull();
    expect(
      container.querySelector('img[alt="Елена Бочарова"]')?.getAttribute("src"),
    ).toBe("/brand/elena-portrait.webp");
    expect(housesMetadata.robots).toEqual({ index: false, follow: false });
    expect(housesMetadata.title).toBe("Дома — Основание");
  });

  it("explains a plot without a catalogue or a guaranteed yield", () => {
    const { container } = render(<LandPage />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Покупка, продажа и проверка земельных участков",
      }),
    ).toBeDefined();
    expect(
      screen.getByText(
        /не заменяет кадастровые работы, инженерные изыскания или профильное техническое обследование/,
      ),
    ).toBeDefined();
    expect(
      screen.getByText(
        /До покупки проверим, можно ли построить выбранный дом/,
      ),
    ).toBeDefined();
    expect(
      screen.getByText(/позволяет ли участок разместить дом выбранной площади/),
    ).toBeDefined();
    expect(
      screen.getByText(/транспортную доступность в разное время года/),
    ).toBeDefined();
    expect(
      screen.getByText(/подходит ли участок для реализации вашего проекта/),
    ).toBeDefined();
    expect(
      screen.getByText(/Более низкая цена участка ещё не означает экономию/),
    ).toBeDefined();
    expect(
      screen.getByText(/Проанализирую предложения о продаже аналогичных участков/),
    ).toBeDefined();
    expect(
      screen.getByText(
        /Определю преимущества, которые важно представить покупателю/,
      ),
    ).toBeDefined();
    expect(
      screen.getByText(/Предложу обоснованную стартовую цену/),
    ).toBeDefined();
    expect(
      screen.getByText(/Проверю имеющиеся документы и определю/),
    ).toBeDefined();
    expect(
      screen.getByText(/отсутствие оформленного доступа к/),
    ).toBeDefined();
    expect(
      screen.getByText(/Рассмотрим доступные варианты финансирования/),
    ).toBeDefined();
    expect(screen.getByText(/доходность не гарантируются/)).toBeDefined();
    expect(screen.getByText(/Срок продажи и цена не гарантируются/)).toBeDefined();
    expect(
      screen.getByText(/Окончательное решение об одобрении принимает банк/),
    ).toBeDefined();
    for (const retired of [
      /Поместится ли дом нужной площади/,
      /расстояние от города, приватность/,
      /Совпадает ли земля с предполагаемым проектом/,
      /Возможность строительства подтверждают документы/,
      /Сопоставлю стоимость приобретения, расходы на подготовку территории/,
      /какие затраты уже известны/,
      /Сравнить мои варианты/,
      /что уже продаётся рядом/,
      /Что стоит назвать сразу/,
      /Обосновываю цену выхода на рынок/,
      /каких не хватает до показов/,
      /неясный подъезд/,
      /Ставки и условия программы публикую/,
    ]) {
      expect(container.textContent).not.toMatch(retired);
    }
    expect(
      screen.getByText(/Работаю с земельными участками по всей России/),
    ).toBeDefined();
    expect(container.textContent).not.toMatch(/Тул/);
    expect(landMetadata.description).not.toMatch(/Тул/);
    expect(
      screen.getAllByText("Изображение носит иллюстративный характер"),
    ).toHaveLength(5);
    expect(container.querySelector("form, input, textarea")).toBeNull();
    expect(container.innerHTML).not.toMatch(/₽|\d[\d\s]*руб/);
    expect(container.innerHTML).not.toContain('href="/selection"');
    for (const [name, href] of [
      ["Купить участок", "/land#buy"],
      ["Продать участок", "/land#sell"],
      ["Земля для бизнеса и инвестиций", "/land#business"],
      ["Уже выбрали участок? Проверить перед покупкой", "/land#inspect"],
      ["Перейти к разделу о бизнесе и инвестициях", "/land#business"],
    ] as const) {
      expect(screen.getByRole("link", { name }).getAttribute("href")).toBe(href);
    }
    for (const name of [
      "Обсудить покупку участка",
      "Проверить выбранный участок",
      "Обсудить сравнение участков",
      "Обсудить продажу участка",
      "Обсудить инвестиционную задачу",
    ]) {
      expect(screen.getByRole("link", { name }).getAttribute("href")).toBe(
        "/about#contacts",
      );
    }
    expect(
      screen
        .getByRole("link", { name: "Подробнее о домах" })
        .getAttribute("href"),
    ).toBe("/houses");
    expect(
      screen
        .getByRole("link", { name: "Перейти к выездной проверке" })
        .getAttribute("href"),
    ).toBe("/property-check");
    expect(
      screen
        .getByRole("link", { name: "Перейти к сложным сделкам" })
        .getAttribute("href"),
    ).toBe("/expert-review");
    expect(
      screen
        .getByRole("link", { name: "Подробнее об инвестициях" })
        .getAttribute("href"),
    ).toBe("/investments");
    expect(
      screen
        .getByRole("link", { name: "Подробнее об ипотеке" })
        .getAttribute("href"),
    ).toBe("/mortgage");
    for (const src of [
      "/brand/land/01-land-view.webp",
      "/brand/land/02-road-access.webp",
      "/brand/land/03-orchard.webp",
      "/brand/land/04-land-business.webp",
      "/brand/land/05-land-sunset.webp",
    ]) {
      expect(container.querySelector(`img[src="${src}"]`)).not.toBeNull();
    }
    expect(
      container.querySelector('img[src="/brand/mkt-11c/land-house-site.webp"]'),
    ).toBeNull();
    expect(
      container.querySelector('img[alt="Елена Бочарова"]')?.getAttribute("src"),
    ).toBe("/brand/elena-portrait.webp");
    expect(landMetadata.robots).toEqual({ index: false, follow: false });
    expect(landMetadata.title).toBe("Земельные участки — Основание");
  });

  it("explains a mortgage without rates, a calculator, or a bank approval", () => {
    const { container } = render(<MortgagePage />);
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Ипотека для покупки и строительства недвижимости",
      }),
    ).toBeDefined();
    expect(screen.getByText(/не отдельная ипотечная программа/)).toBeDefined();
    expect(
      screen.getByText(/Недостоверное подтверждение дохода не используется/),
    ).toBeDefined();
    expect(container.querySelector("#refinance")?.textContent).toMatch(
      /Снижение ставки не всегда означает экономию/,
    );
    expect(
      screen.getByText(
        /Решение о предоставлении кредита, его размере и условиях принимает банк/,
      ),
    ).toBeDefined();
    expect(screen.queryByText(/ещё не выложены/)).toBeNull();
    expect(container.querySelector("form")).toBeNull();
    expect(screen.getByLabelText("Стоимость недвижимости")).toBeDefined();
    expect(
      screen
        .getByRole("link", { name: "Рассчитать ипотеку" })
        .getAttribute("href"),
    ).toBe("/mortgage#calculator");
    expect(container.innerHTML).not.toContain('href="/selection"');
    expect(container.textContent).not.toMatch(/Тул/);
    expect(mortgageMetadata.description).not.toMatch(/Тул/);
    for (const name of [
      "Получить консультацию",
      "Проверить условия для моей семьи",
      "Обсудить рефинансирование",
    ]) {
      expect(screen.getByRole("link", { name }).getAttribute("href")).toBe(
        "/about#contacts",
      );
    }
    expect(
      screen
        .getByRole("link", { name: "Выбрать ипотечную программу" })
        .getAttribute("href"),
    ).toBe("/mortgage#programs");
    for (const [name, href] of [
      [/^Подробнее о новостройках/, "/new-buildings"],
      [/^Подробнее о вторичном жилье/, "/secondary"],
      [/^Подробнее о домах/, "/houses"],
      [/^Подробнее о земельных участках/, "/land"],
    ] as const) {
      expect(screen.getByRole("link", { name }).getAttribute("href")).toBe(
        href,
      );
    }
    for (const src of [
      "/brand/mortgage-page/01-family.webp",
      "/brand/mortgage-page/02-courtyard.webp",
      "/brand/mortgage-page/03-kitchen.webp",
      "/brand/mortgage-page/04-house.webp",
      "/brand/mortgage-page/05-crimea.webp",
      "/brand/mortgage-page/06-city.webp",
    ]) {
      expect(container.querySelectorAll(`img[src="${src}"]`)).toHaveLength(1);
    }
    expect(
      container.querySelector('img[src="/brand/mkt-11c/mortgage-result.webp"]'),
    ).toBeNull();
    expect(
      screen.getAllByText("Изображение носит иллюстративный характер"),
    ).toHaveLength(6);
    expect(
      container.querySelector('img[alt="Елена Бочарова"]')?.getAttribute("src"),
    ).toBe("/brand/experts/mortgage.webp");
    expect(mortgageMetadata.robots).toEqual({ index: false, follow: false });
    expect(mortgageMetadata.title).toBe("Ипотека — Основание");
  });

  it("opens national mortgage guidance and keeps the regional offer secondary", () => {
    const { container } = render(<MortgagePage />);
    const programs = container.querySelector("#programs");
    const disclosures = programs?.querySelectorAll("details");
    expect(disclosures).toHaveLength(10);
    expect(disclosures?.[0].open).toBe(false);
    expect(disclosures?.[1].open).toBe(false);
    expect(disclosures?.[9].open).toBe(false);
    expect(
      screen.getByRole("heading", {
        name: "Рассчитать ежемесячный платёж и расходы",
      }),
    ).toBeDefined();
    expect(
      screen.getByRole("heading", {
        name: "Какие средства можно использовать для первоначального взноса",
      }),
    ).toBeDefined();
    expect(container.textContent).not.toMatch(
      /в этой проверке|не удалось|одобрение не обещается|не больше двух многоквартирных домов в год/,
    );
    expect(container.textContent).toMatch(/Если стоимость квартиры превышает лимит/);
    expect(container.textContent).toMatch(/1 608 000/);
    expect(container.textContent).toMatch(/450 000/);
    expect(container.textContent).toMatch(/1 октября 2026/);
    expect(container.textContent).toMatch(/4 процентных пункт/);
    expect(container.textContent).toMatch(/плюс 3 процентных пункта/);
    expect(container.textContent).toMatch(/плюс 3,5 процентного пункта/);
    expect(container.textContent).toMatch(/31 декабря 2026/);
    expect(container.textContent).toMatch(/1 января 2027/);
    expect(container.textContent).not.toMatch(/2030/);
    expect(container.textContent).toMatch(/350 000/);
    expect(container.textContent).toMatch(/31 октября 2026/);
    expect(
      container.querySelector(
        '#it a[href="https://www.consultant.ru/document/cons_doc_LAW_483101/1753c99d78296057da6deb06e501b28d4946a718/"]',
      ),
    ).not.toBeNull();
    expect(
      container.querySelector(
        '#crimea a[href="https://rulaws.ru/acts/Reshenie-Minfina-Rossii-ot-28.10.2026-N-24-68903-01277-R/"]',
      ),
    ).not.toBeNull();
    expect(
      container.querySelector("#down-payment")?.textContent,
    ).toMatch(/не источник\s+первоначального взноса/);
    expect(container.textContent).not.toMatch(/Другие программы/);
    expect(container.textContent).not.toMatch(/Тульск/);
    expect(
      within(disclosures?.[0] as HTMLElement).getAllByRole("row"),
    ).toHaveLength(12);

    const family = document.getElementById("family") as HTMLDetailsElement;
    family.open = false;
    fireEvent.click(
      screen.getByRole("link", { name: /Узнать условия семейной ипотеки/ }),
    );
    expect(family.open).toBe(true);

    fireEvent.click(
      within(programs as HTMLElement).getByText("Рыночная ипотека"),
    );
    expect(disclosures?.[1].open).toBe(true);
    fireEvent.click(
      within(programs as HTMLElement).getByText("ИТ-ипотека"),
    );
    expect(disclosures?.[2].open).toBe(true);
    expect(disclosures?.[8].open).toBe(false);

    const crimea = document.getElementById("crimea") as HTMLDetailsElement;
    crimea.open = true;
    fireEvent.click(screen.getByRole("link", { name: "Контакты на сайте" }));
    expect(sessionStorage.getItem("osnovanie-mortgage-view")).toContain(
      "crimea",
    );
  });

  it("reopens a mortgage program from a direct link and restores it after contacts", async () => {
    sessionStorage.clear();
    Element.prototype.scrollIntoView = vi.fn();
    window.scrollTo = vi.fn();
    window.location.hash = "";
    const fresh = render(<MortgagePage />);
    expect(
      [
        ...(fresh.container.querySelectorAll(
          "#programs details",
        ) as NodeListOf<HTMLDetailsElement>),
      ].every((details) => !details.open),
    ).toBe(true);
    fresh.unmount();

    window.location.hash = "#crimea";
    const first = render(<MortgagePage />);
    await waitFor(() => {
      expect(
        (document.getElementById("crimea") as HTMLDetailsElement).open,
      ).toBe(true);
    });
    fireEvent.click(screen.getByRole("link", { name: "Контакты на сайте" }));
    first.unmount();
    window.location.hash = "#crimea";
    render(<MortgagePage />);
    await waitFor(() => {
      expect(
        (document.getElementById("crimea") as HTMLDetailsElement).open,
      ).toBe(true);
    });
    expect(
      (document.getElementById("family") as HTMLDetailsElement).open,
    ).toBe(false);
    sessionStorage.clear();
    window.location.hash = "";
  });

  it("restores contacts return with a leftover hash and a filled calculator", async () => {
    sessionStorage.clear();
    Element.prototype.scrollIntoView = vi.fn();
    window.scrollTo = vi.fn();
    window.location.hash = "#it";
    const first = render(<MortgagePage />);
    await waitFor(() => {
      expect((document.getElementById("it") as HTMLDetailsElement).open).toBe(
        true,
      );
    });
    const crimea = document.getElementById("crimea") as HTMLDetailsElement;
    crimea.open = true;
    fireEvent.change(screen.getByLabelText("Стоимость недвижимости"), {
      target: { value: "8000000" },
    });
    fireEvent.change(screen.getByLabelText("Первоначальный взнос в рублях"), {
      target: { value: "1800000" },
    });
    fireEvent.change(
      screen.getByLabelText("Дополнительные разовые расходы"),
      { target: { value: "45000" } },
    );
    fireEvent.change(
      screen.getByLabelText("Ежегодные расходы на страхование"),
      { target: { value: "20000" } },
    );
    fireEvent.click(screen.getByRole("button", { name: "Сравнить условия" }));
    const rates = screen.getAllByLabelText("Годовая процентная ставка");
    fireEvent.change(rates[1], { target: { value: "15" } });
    fireEvent.click(
      screen.getByRole("link", { name: "Обсудить условия с Еленой" }),
    );
    expect(sessionStorage.getItem("osnovanie-mortgage-view")).toContain(
      "8000000",
    );
    first.unmount();
    window.location.hash = "#it";
    render(<MortgagePage />);
    await waitFor(() => {
      expect((document.getElementById("it") as HTMLDetailsElement).open).toBe(
        true,
      );
      expect(
        (document.getElementById("crimea") as HTMLDetailsElement).open,
      ).toBe(true);
    });
    expect(
      (screen.getAllByLabelText("Стоимость недвижимости")[0] as HTMLInputElement)
        .value,
    ).toBe("8000000");
    expect(
      (
        screen.getAllByLabelText(
          "Первоначальный взнос в рублях",
        )[0] as HTMLInputElement
      ).value,
    ).toBe("1800000");
    expect(
      (
        screen.getAllByLabelText(
          "Дополнительные разовые расходы",
        )[0] as HTMLInputElement
      ).value,
    ).toBe("45000");
    expect(
      (
        screen.getAllByLabelText(
          "Ежегодные расходы на страхование",
        )[0] as HTMLInputElement
      ).value,
    ).toBe("20000");
    expect(
      screen.getByRole("heading", { name: "Второй сценарий" }),
    ).toBeDefined();
    expect(
      (
        screen.getAllByLabelText(
          "Годовая процентная ставка",
        )[1] as HTMLInputElement
      ).value,
    ).toBe("15");
    expect(window.scrollTo).toHaveBeenCalled();
    sessionStorage.clear();
    window.location.hash = "";
  });

  it("treats a later /mortgage#it visit as a fresh entry after contacts", async () => {
    sessionStorage.clear();
    Element.prototype.scrollIntoView = vi.fn();
    window.scrollTo = vi.fn();
    window.history.replaceState({}, "");
    window.location.hash = "#calculator";
    const first = render(<MortgagePage />);
    fireEvent.change(screen.getByLabelText("Стоимость недвижимости"), {
      target: { value: "8000000" },
    });
    fireEvent.click(
      screen.getByRole("link", { name: "Обсудить условия ипотеки" }),
    );
    expect(sessionStorage.getItem("osnovanie-mortgage-view")).toContain(
      "8000000",
    );
    first.unmount();
    window.history.replaceState({ __NA: true }, "");
    window.location.hash = "#it";
    render(<MortgagePage />);
    await waitFor(() => {
      expect((document.getElementById("it") as HTMLDetailsElement).open).toBe(
        true,
      );
    });
    expect(
      (document.getElementById("crimea") as HTMLDetailsElement).open,
    ).toBe(false);
    expect(
      (screen.getByLabelText("Стоимость недвижимости") as HTMLInputElement)
        .value,
    ).toBe("6000000");
    expect(sessionStorage.getItem("osnovanie-mortgage-view")).toBeNull();
    sessionStorage.clear();
    window.location.hash = "";
  });

  it("restores the saved scroll position after contacts", async () => {
    sessionStorage.clear();
    Element.prototype.scrollIntoView = vi.fn();
    window.scrollTo = vi.fn();
    window.history.replaceState({}, "");
    window.location.hash = "";
    Object.defineProperty(window, "scrollY", { configurable: true, value: 2480 });
    const first = render(<MortgagePage />);
    fireEvent.click(screen.getByRole("button", { name: "Сравнить условия" }));
    fireEvent.pointerDown(
      screen.getByRole("link", { name: "Обсудить условия ипотеки" }),
    );
    fireEvent.click(
      screen.getByRole("link", { name: "Обсудить условия ипотеки" }),
    );
    const saved = JSON.parse(
      sessionStorage.getItem("osnovanie-mortgage-view") ?? "{}",
    ) as { scrollY?: number; token?: string };
    expect(saved.scrollY).toBe(2480);
    first.unmount();
    render(<MortgagePage />);
    await waitFor(() => {
      expect(window.scrollTo).toHaveBeenCalledWith(0, 2480);
    });
    sessionStorage.clear();
    window.location.hash = "";
  });

  it("uses Elena's approved portraits for each expert direction", () => {
    const cases = [
      [MortgagePage, "/brand/experts/mortgage.webp"],
      [InvestmentsPage, "/brand/experts/investments.webp"],
      [ServicesPage, "/brand/experts/legal.webp"],
      [PropertyCheckPage, "/brand/experts/property-inspection.webp"],
    ] as const;

    for (const [Page, src] of cases) {
      const { container, unmount } = render(<Page />);
      const portraits = [
        ...container.querySelectorAll('img[alt="Елена Бочарова"]'),
      ];
      expect(portraits.map((image) => image.getAttribute("src"))).toEqual([
        src,
      ]);
      unmount();
    }
  });

  it("gives each new commercial direction its own page without a form or a price", () => {
    const pages = [
      [
        SecondaryHousingPage,
        secondaryMetadata,
        "Покупка и продажа квартир на вторичном рынке",
      ],
      [
        HousesPage,
        housesMetadata,
        "Покупка, продажа и строительство загородных домов",
      ],
      [
        LandPage,
        landMetadata,
        "Покупка, продажа и проверка земельных участков",
      ],
      [
        MortgagePage,
        mortgageMetadata,
        "Ипотека для покупки и строительства недвижимости",
      ],
      [InvestmentsPage, investmentsMetadata, "Инвестиции"],
      [ServicesPage, servicesMetadata, "Недвижимость. Ипотека. Сделки."],
    ] as const;

    for (const [Page, metadata, title] of pages) {
      const { container, unmount } = render(<Page />);
      expect(
        screen.getByRole("heading", { level: 1, name: title }),
      ).toBeDefined();
      if (Page !== MortgagePage) {
        expect(container.querySelector("form, input, textarea")).toBeNull();
      }
      if (Page !== MortgagePage && Page !== InvestmentsPage) {
        expect(container.innerHTML).not.toMatch(/₽|\d[\d\s]*руб/);
      }
      expect(container.innerHTML).not.toContain('href="/selection"');
      expect(container.innerHTML).not.toContain("Начать бесплатный подбор");
      expect(metadata.robots).toEqual({ index: false, follow: false });
      unmount();
    }

    expect(screen.queryByRole("heading", { name: "Услуги" })).toBeNull();

    const investments = render(<InvestmentsPage />);
    const caseBlock = investments.container.querySelector("#tula-kutuzova-45b");
    expect(caseBlock).not.toBeNull();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Помещение с арендатором в Туле. Что изменится, если он съедет?",
      }),
    ).toBeDefined();
    expect(
      screen.getByText(
        "Дата сверки открытых источников — 31 декабря 2026 года, МСК.",
      ),
    ).toBeDefined();
    expect(
      screen.getByText(/Заявленная плата — 80 000 ₽ в месяц/),
    ).toBeDefined();
    expect(
      screen.getByText(/Это условные сценарии на первые 12 месяцев/),
    ).toBeDefined();
    expect(
      screen.getByRole("link", { name: "Объявление с условиями аренды" }),
    ).toHaveProperty(
      "href",
      "https://ru.m2bomber.com/obj/1414247994/view/commercial-sell/tula-164-2538203/prodaetsa-pomesenie-svobodnogo-naznacenia-932-m",
    );
    expect(
      screen.getByRole("link", { name: "Карточка с ценой 12,6 млн ₽" }),
    ).toHaveProperty("href", "https://cre.mirkvartir.ru/371036066/");
    expect(
      screen.getByRole("link", { name: "Справочник по адресу" }),
    ).toHaveProperty("href", "https://mestam.info/ru/tula/address/kutuzova-45b");
    const scenarioTable = screen.getByRole("table", {
      name: "Условные сценарии на первые 12 месяцев",
    });
    expect(
      within(scenarioTable).getByText("12 оплаченных месяцев"),
    ).toBeDefined();
    expect(within(scenarioTable).getByText("960 000 ₽")).toBeDefined();
    expect(within(scenarioTable).getByText("2 месяца простоя")).toBeDefined();
    expect(within(scenarioTable).getByText("800 000 ₽")).toBeDefined();
    expect(within(scenarioTable).getByText("−160 000 ₽")).toBeDefined();
    expect(within(scenarioTable).getByText("4 месяца простоя")).toBeDefined();
    expect(within(scenarioTable).getByText("640 000 ₽")).toBeDefined();
    expect(within(scenarioTable).getByText("−320 000 ₽")).toBeDefined();
    expect(
      screen
        .getByRole("link", { name: "Запросить разбор объекта" })
        .getAttribute("href"),
    ).toBe("/about#contacts");
    const firstStep = screen.getByRole("heading", {
      level: 2,
      name: "Первый шаг",
    });
    expect(
      caseBlock &&
        firstStep.compareDocumentPosition(caseBlock) &
          Node.DOCUMENT_POSITION_PRECEDING,
    ).toBeTruthy();
    investments.unmount();

    const { container } = render(<ServicesPage />);
    expect(screen.getByText("Выездная проверка")).toBeDefined();
    expect(
      screen.getByText(/не является юридическим заключением/),
    ).toBeDefined();
    expect(screen.getByText(/не техническое обследование/)).toBeDefined();
    expect(
      screen.getByText(
        /Возможность выезда, сроки и стоимость проверки согласуем заранее/,
      ),
    ).toBeDefined();
    expect(container.textContent).not.toMatch(/Тул/);
    expect(
      screen.getByText(/Решение об одобрении принимает банк/),
    ).toBeDefined();
    expect(screen.getByText(/Доходность не обещается/)).toBeDefined();
    expect(container.innerHTML).not.toMatch(/рефинанс/i);
    expect(container.querySelector("form, input, textarea")).toBeNull();
    expect(
      screen
        .getByRole("link", { name: "Подробнее о проверке недвижимости" })
        .getAttribute("href"),
    ).toBe("/property-check");
    expect(
      screen
        .getByRole("link", { name: "Подробнее о сложных сделках" })
        .getAttribute("href"),
    ).toBe("/expert-review");
    expect(
      screen
        .getByRole("link", { name: "Подробнее о новостройках" })
        .getAttribute("href"),
    ).toBe("/new-buildings");
    expect(
      screen
        .getByRole("link", { name: "Подробнее о домах" })
        .getAttribute("href"),
    ).toBe("/houses");
    expect(
      screen
        .getByRole("link", { name: /Покупаю недвижимость дистанционно/ })
        .getAttribute("href"),
    ).toBe("#service-visit");
    expect(
      screen
        .getByRole("link", { name: "Обсудить выездную проверку" })
        .getAttribute("href"),
    ).toBe("/about#contacts");
    expect(
      screen
        .getByRole("link", { name: "Обсудить юридическое сопровождение" })
        .getAttribute("href"),
    ).toBe("/about#contacts");
    const discuss = screen.getAllByRole("link", {
      name: "Обсудить объект с Еленой",
    });
    expect(discuss).toHaveLength(2);
    for (const link of discuss) {
      expect(link.getAttribute("href")).toBe("/about#contacts");
    }
    expect(
      screen
        .getByRole("link", { name: /Подписаться на канал/ })
        .getAttribute("href"),
    ).toBe("https://t.me/centr_nedvegemosti_osnovanie");
    expect(
      screen
        .getByRole("link", { name: /Подписаться на сообщество/ })
        .getAttribute("href"),
    ).toBe("https://vk.ru/club231315767");
    expect(
      screen
        .getByRole("link", { name: "Написать Елене в Telegram" })
        .getAttribute("href"),
    ).toBe("https://t.me/ELENA_BOCHAROWA");
    render(<MortgagePage />);
    expect(
      screen.getByText(
        /Решение о предоставлении кредита, его размере и условиях принимает банк/,
      ),
    ).toBeDefined();
    expect(screen.queryByText(/ещё не выложены/)).toBeNull();
  });

  it("explains a chosen object without a price, a form, or a client case", () => {
    const { container } = render(<PropertyCheckPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Проверяю недвижимость перед покупкой.",
      }),
    ).toBeDefined();
    expect(screen.getByText("Дистанционная проверка")).toBeDefined();
    expect(screen.getByText("Выездная проверка")).toBeDefined();
    expect(
      screen.getByText(/Проверяю недвижимость по всей России/),
    ).toBeDefined();
    expect(container.textContent).not.toMatch(/Тул/);
    expect(screen.getByText(/не полная проверка/)).toBeDefined();
    expect(screen.getByText(/не разбор чьей-то квартиры/)).toBeDefined();
    expect(
      screen.getAllByText(/На этой странице нет тарифа/).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getByText("Можно проверить объект без моего присутствия?"),
    ).toBeDefined();
    expect(screen.getByText("Что будет в отчёте?")).toBeDefined();
    expect(screen.getByText("Нужно ли передавать документы?")).toBeDefined();
    expect(
      document.querySelector(
        'img[src="/brand/experts/property-inspection.webp"]',
      ),
    ).not.toBeNull();
    expect(container.innerHTML).toContain(
      "/brand/mkt-11c/property-check-new-build.webp",
    );
    expect(container.innerHTML).toContain(
      "/brand/mkt-11c/property-check-resale.webp",
    );
    expect(container.innerHTML).toContain(
      "/brand/mkt-11c/property-check-roof.webp",
    );
    expect(container.innerHTML).toContain(
      "/brand/mkt-11c/property-check-boundary.webp",
    );
    expect(container.innerHTML).toContain(
      "/brand/mkt-11c/property-check-commercial.webp",
    );
    expect(container.innerHTML).toContain(
      "/brand/mkt-11c/property-check-site-progress.webp",
    );
    for (const sale of [
      "/brand/new-buildings.webp",
      "/brand/property/secondary-interior.webp",
      "/brand/property/houses.webp",
      "/brand/property/land.webp",
      "/brand/property/commercial.webp",
      'src="/brand/investment.webp"',
    ]) {
      expect(container.innerHTML).not.toContain(sale);
    }
    expect(screen.getByText("Елена Бочарова")).toBeDefined();
    expect(screen.getByText("15 лет в недвижимости")).toBeDefined();
    expect(screen.getByText("Высшее юридическое образование")).toBeDefined();
    expect(container.querySelector("form, input, textarea")).toBeNull();
    expect(container.innerHTML).not.toMatch(/₽|\d[\d\s]*руб/);
    expect(
      screen
        .getByRole("link", { name: "Написать Елене в Telegram" })
        .getAttribute("href"),
    ).toBe("https://t.me/ELENA_BOCHAROWA");
    expect(
      screen
        .getByRole("link", { name: "+7 (910) 943-44-22" })
        .getAttribute("href"),
    ).toBe("tel:+79109434422");
    expect(
      screen
        .getByRole("link", { name: "Контакты на сайте" })
        .getAttribute("href"),
    ).toBe("/about#contacts");
    expect(propertyCheckMetadata.robots).toEqual({
      index: false,
      follow: false,
    });
  });

  it("ends a complex case at Elena when digital intake is closed", () => {
    vi.stubEnv("REDS_PUBLIC_DATA_WRITE_MODE", "disabled");
    render(<ExpertReviewPage />);
    expect(
      screen
        .getByRole("link", { name: "Обсудить сделку" })
        .getAttribute("href"),
    ).toBe("/about#contacts");
    expect(
      screen.queryByRole("link", { name: "Начать бесплатный подбор" }),
    ).toBeNull();
  });

  it("lets a home-page visitor reach the expert without entering a selection journey", () => {
    render(<HomePage />);
    expect(
      screen
        .getByRole("link", { name: "Подробнее об эксперте" })
        .getAttribute("href"),
    ).toBe("/about");
    expect(
      screen.queryByRole("link", { name: "Начать бесплатный подбор" }),
    ).toBeNull();
    expect(
      document.querySelector('img[src="/brand/elena-portrait.webp"]'),
    ).not.toBeNull();
    expect(
      document.querySelector('img[src="/brand/home-cover.webp"]'),
    ).toBeNull();
    expect(document.body.innerHTML).not.toContain("/brand/experts/");
  });

  it("renders materials with case-study cards linking to their own pages", () => {
    render(<MaterialsPage />);

    expect(screen.getByRole("heading", { name: "Разборы" })).toBeDefined();
    const caseStudyList = within(
      screen.getByRole("region", { name: "Список разборов" }),
    );
    expect(caseStudyList.getAllByRole("article")).toHaveLength(
      caseStudies.length,
    );
    expect(
      caseStudyList.getByRole("heading", { name: caseStudies[0].title }),
    ).toBeDefined();

    const studyLinks = caseStudyList.getAllByRole("link", {
      name: "Подробнее",
    });
    expect(studyLinks).toHaveLength(caseStudies.length);
    expect(studyLinks[0].getAttribute("href")).toBe(
      `/materials/${caseStudies[0].slug}`,
    );
  });

  it("links to the published Sheregesh video from the materials archive", () => {
    render(<MaterialsPage />);

    const archive = within(
      screen.getByRole("region", { name: "Публикации и видео" }),
    );
    const sheregesh = archive
      .getByRole("heading", { name: "Два дома в Шерегеше" })
      .closest("article");
    expect(sheregesh).not.toBeNull();
    expect(
      within(sheregesh!)
        .getByRole("link", { name: "Смотреть Shorts" })
        .getAttribute("href"),
    ).toBe("https://www.youtube.com/shorts/UOIT9R7k0us");
    expect(within(sheregesh!).getByText("12 декабря 2026")).toBeDefined();
    expect(within(sheregesh!).getByText(/19 декабря 2026/)).toBeDefined();
    expect(
      within(sheregesh!)
        .getByRole("link", { name: "Пост ВКонтакте" })
        .getAttribute("href"),
    ).toBe("https://vk.ru/wall-231315767_35");
  });

  it("puts a publications jump link above the case-study cards", () => {
    render(<MaterialsPage />);

    const jump = screen.getByRole("link", { name: "Публикации и видео" });
    expect(jump.getAttribute("href")).toBe("#publications-heading");
    expect(
      screen.getByRole("heading", { name: "Публикации и видео" }).id,
    ).toBe("publications-heading");
    expect(document.getElementById("sheregesh-2026-12-19")).not.toBeNull();
    expect(document.getElementById("crimea-2026-12-21")).not.toBeNull();
  });

  it("shows every publication once in a newest-first feed with topic filters", () => {
    render(<MaterialsPage />);

    const archive = within(
      screen.getByRole("region", { name: "Публикации и видео" }),
    );
    expect(
      archive.getByRole("button", { name: "Все" }).getAttribute("aria-pressed"),
    ).toBe("true");
    for (const topic of editorialTopics) {
      expect(archive.getByRole("button", { name: topic.title })).toBeDefined();
    }

    const cards = archive.getAllByRole("article");
    expect(cards).toHaveLength(37);
    expect(editorialPublications).toHaveLength(37);
    expect(new Set(cards.map((card) => card.id)).size).toBe(37);

    const titles = cards.map(
      (card) => within(card).getByRole("heading", { level: 3 }).textContent,
    );
    expect(titles.slice(0, 5)).toEqual([
      "Где встретим Новый год? Поздравление «Основания»",
      "Коммерческая недвижимость. Как простой влияет на окупаемость",
      "Семейная ипотека в Туле. Взнос и лимит кредита",
      "Мариуполь. Сколько своих денег нужно до брони квартиры",
      "Квартира у моря. Август оставим себе",
    ]);
    expect(titles).toEqual(
      publicationsNewestFirst().map((publication) => publication.title),
    );
  });

  it("keeps newest-first order inside a topic and restores a hashed card", async () => {
    const user = userEvent.setup();
    render(<MaterialsPage />);

    const archive = within(
      screen.getByRole("region", { name: "Публикации и видео" }),
    );
    await user.click(archive.getByRole("button", { name: "Ипотека" }));

    const mortgageCards = archive.getAllByRole("article");
    expect(mortgageCards.map((card) => card.id)).toEqual(
      publicationsForTopic("mortgage").map((publication) => publication.id),
    );
    expect(document.getElementById("about-new-year-2026-12-30")).toBeNull();

    window.location.hash = "#about-new-year-2026-12-30";
    fireEvent(window, new HashChangeEvent("hashchange"));

    await waitFor(() => {
      expect(document.getElementById("about-new-year-2026-12-30")).not.toBeNull();
    });
    expect(
      archive.getByRole("button", { name: "Все" }).getAttribute("aria-pressed"),
    ).toBe("true");
  });

  it("scrolls to a hashed card, then leaves manual filter changes at the filters", async () => {
    const user = userEvent.setup();
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    window.location.hash = "#tula-yugo-vostochny-2026-07-27";

    render(<MaterialsPage />);

    const archive = within(
      screen.getByRole("region", { name: "Публикации и видео" }),
    );
    const hashedCard = document.getElementById(
      "tula-yugo-vostochny-2026-07-27",
    );
    expect(hashedCard).not.toBeNull();
    await waitFor(() => {
      expect(scrollIntoView.mock.instances).toContain(hashedCard);
    });
    await new Promise((resolve) => {
      window.requestAnimationFrame(() => resolve(undefined));
    });

    scrollIntoView.mockClear();
    await user.click(
      archive.getByRole("button", {
        name: "Новостройки Тулы и проверка объекта",
      }),
    );
    expect(
      document.getElementById("tula-yugo-vostochny-2026-07-27"),
    ).not.toBeNull();
    expect(scrollIntoView.mock.instances).not.toContain(hashedCard);

    await user.click(archive.getByRole("button", { name: "Все" }));
    expect(archive.getAllByRole("article")).toHaveLength(37);
    expect(scrollIntoView.mock.instances).not.toContain(hashedCard);

    window.location.hash = "";
  });

  it("records the corrected first-publication date for Yugo-Vostochny", () => {
    const publication = editorialPublications.find(
      (item) => item.id === "tula-yugo-vostochny-2026-07-27",
    );
    expect(publication?.date).toBe("2026-07-26");
    expect(publication?.dateLabel).toBe("26 июля 2026");
    expect(publication?.firstPublishedAt).toBe("2026-07-26T22:39:35+03:00");
    expect(publication?.extraDates).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          date: "2026-07-27",
          note: "Пост ВКонтакте",
        }),
      ]),
    );
  });

  it("shows published covers and keeps text-only cards usable", () => {
    render(<MaterialsPage />);

    const archive = within(
      screen.getByRole("region", { name: "Публикации и видео" }),
    );
    const crimea = archive
      .getByRole("heading", { name: "Новый год в своей квартире у моря" })
      .closest("article");
    expect(crimea).not.toBeNull();
    expect(
      within(crimea!).getByRole("button", {
        name: /Открыть карусель: Новый год в своей квартире у моря, 8 слайдов/,
      }),
    ).toBeDefined();
    expect(
      within(crimea!)
        .getByRole("img", {
          name: "Новый год в своей квартире у моря. Слайд 1 из 8",
        })
        .getAttribute("loading"),
    ).toBe("lazy");

    const textOnly = archive
      .getByRole("heading", { name: "Три проверки до брони" })
      .closest("article");
    expect(textOnly).not.toBeNull();
    expect(within(textOnly!).queryByRole("img")).toBeNull();
    expect(
      within(textOnly!).getByRole("link", { name: "Пост ВКонтакте" }),
    ).toBeDefined();

    for (const publication of editorialPublications) {
      expect(publication.media.photoCount).toBe(publication.media.slides.length);
      for (const slide of publication.media.slides) {
        expect(slide.src.startsWith("/editorial/")).toBe(true);
        expect(
          existsSync(join(process.cwd(), "public", slide.src.replace(/^\//, ""))),
        ).toBe(true);
      }
    }
  });

  it("opens the published carousel and moves slides from the keyboard", async () => {
    const user = userEvent.setup();
    render(<MaterialsPage />);

    const archive = within(
      screen.getByRole("region", { name: "Публикации и видео" }),
    );
    const crimea = archive
      .getByRole("heading", { name: "Квартира у моря. С чего начать покупку" })
      .closest("article");
    expect(crimea).not.toBeNull();

    await user.click(
      within(crimea!).getByRole("button", {
        name: /Открыть карусель: Квартира у моря. С чего начать покупку, 8 слайдов/,
      }),
    );

    const dialog = screen.getByRole("dialog", {
      name: "Квартира у моря. С чего начать покупку",
    });
    expect(within(dialog).getByText("Слайд 1 из 8")).toBeDefined();
    await user.keyboard("{ArrowRight}");
    expect(within(dialog).getByText("Слайд 2 из 8")).toBeDefined();
    expect(
      within(dialog).getByRole("img", {
        name: "Квартира у моря. С чего начать покупку. Слайд 2 из 8",
      }),
    ).toBeDefined();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("keeps the GitHub Pages prefix on material covers after topic and gallery updates", async () => {
    const user = userEvent.setup();
    window.history.replaceState(
      {},
      "",
      "/real-estate-decision-service/materials/",
    );
    render(<MaterialsPage />);

    const archiveRegion = screen.getByRole("region", {
      name: "Публикации и видео",
    });
    const archive = within(archiveRegion);
    const coverSrc = () =>
      within(archiveRegion)
        .getAllByRole("img")
        .map((image) => decodeURIComponent(image.getAttribute("src") ?? ""));

    expect(coverSrc().length).toBeGreaterThan(0);
    for (const src of coverSrc()) {
      expect(src).toContain("/real-estate-decision-service/editorial/");
    }

    await user.click(archive.getByRole("button", { name: "Ипотека" }));
    expect(coverSrc().length).toBeGreaterThan(0);
    for (const src of coverSrc()) {
      expect(src).toContain("/real-estate-decision-service/editorial/");
    }

    const familyMortgage = archive
      .getByRole("heading", {
        name: "Семейная ипотека в Туле. Взнос и лимит кредита",
      })
      .closest("article");
    expect(familyMortgage).not.toBeNull();
    await user.click(
      within(familyMortgage!).getByRole("button", { name: /Открыть/ }),
    );
    const dialog = screen.getByRole("dialog");
    expect(
      decodeURIComponent(
        within(dialog).getByRole("img").getAttribute("src") ?? "",
      ),
    ).toContain("/real-estate-decision-service/editorial/");
  });

  it("covers every verified VK, Telegram and YouTube release without duplicate links", () => {
    const urls = editorialPublications.flatMap((publication) =>
      publication.links.map((link) => link.url),
    );
    expect(new Set(urls).size).toBe(urls.length);

    for (const entry of editorialArchive.coverage.vkWall) {
      expect(entry.cardIds.length).toBeGreaterThan(0);
      expect(urls).toContain(entry.url);
    }
    expect(editorialArchive.coverage.vkWall).toHaveLength(36);

    for (const entry of editorialArchive.coverage.telegram) {
      expect(entry.cardIds.length).toBeGreaterThan(0);
      expect(urls).toContain(entry.url);
    }
    expect(editorialArchive.coverage.telegram).toHaveLength(29);

    for (const entry of editorialArchive.coverage.youtube) {
      expect(entry.cardIds.length).toBeGreaterThan(0);
      expect(urls).toContain(entry.url);
    }
    expect(editorialArchive.coverage.youtube).toHaveLength(18);

    const finishing = editorialPublications.find(
      (publication) => publication.id === "tula-finishing-2026-12-12",
    );
    expect(finishing?.links.map((link) => link.url)).toContain(
      "https://t.me/centr_nedvegemosti_osnovanie/49",
    );

    const crimeaDeposit = editorialPublications.find(
      (publication) => publication.id === "mortgage-crimea-8-12-2026-12-19",
    );
    expect(crimeaDeposit?.links.map((link) => link.url)).toEqual(
      expect.arrayContaining([
        "https://t.me/centr_nedvegemosti_osnovanie/86",
        "https://www.youtube.com/shorts/1JMlis7k0Yo",
      ]),
    );

    const tulaGuide = editorialPublications.find(
      (publication) => publication.id === "tula-guide-shorts-2026-11-12",
    );
    const aboutCheck = editorialPublications.find(
      (publication) => publication.id === "about-what-to-check-2026-11-12",
    );
    expect(tulaGuide?.links.map((link) => link.url)).toEqual([
      "https://www.youtube.com/shorts/o2OlmF1LHdc",
    ]);
    expect(aboutCheck?.vkIds).toEqual([27]);
    expect(aboutCheck?.links.map((link) => link.url)).not.toContain(
      "https://www.youtube.com/shorts/o2OlmF1LHdc",
    );

    const verifiedClips = [
      "https://vk.ru/clip-231315767_456239053",
      "https://vk.ru/clip-231315767_456239052",
      "https://vk.ru/clip-231315767_456239049",
      "https://vk.ru/clip-231315767_456239046",
      "https://vk.ru/clip-231315767_456239043",
      "https://vk.ru/clip-231315767_456239050",
      "https://vk.ru/clip-231315767_456239048",
      "https://vk.ru/clip-231315767_456239047",
      "https://vk.ru/clip-231315767_456239055",
      "https://vk.ru/clip-231315767_456239039",
    ];
    for (const clipUrl of verifiedClips) {
      expect(urls).toContain(clipUrl);
    }
    expect(
      editorialArchive.pendingVerification.some((item) =>
        item.url.includes("/clip-"),
      ),
    ).toBe(false);
  });

  it("builds a case-study page for every registry entry", () => {
    expect(generateCaseStudyParams()).toEqual(
      caseStudies.map((study) => ({ materialSlug: study.slug })),
    );
  });

  it("renders an individual case-study page from the registry", async () => {
    const study = caseStudies[0];
    const jsx = await CaseStudyPage({
      params: Promise.resolve({ materialSlug: study.slug }),
    });
    render(jsx);

    expect(
      screen.getByRole("heading", { level: 1, name: study.title }),
    ).toBeDefined();
    expect(
      screen.getByRole("link", { name: "Вернуться к списку разборов" }),
    ).toBeDefined();
  });

  it("builds a region page for every registry entry", () => {
    expect(generateRegionParams()).toEqual(
      siteRegions.map((region) => ({ region: region.slug })),
    );
  });

  it("renders the pilot region page", async () => {
    const region = siteRegions[0];
    const jsx = await RegionPage({
      params: Promise.resolve({ region: region.slug }),
    });
    render(jsx);

    expect(
      screen.getByRole("heading", { level: 1, name: region.headline }),
    ).toBeDefined();
  });

  it("renders the privacy policy structured after ЦБИ's own document, with real contacts", () => {
    render(<PrivacyPage />);

    expect(
      screen.getByRole("heading", {
        name: "Политика в отношении обработки персональных данных",
      }),
    ).toBeDefined();
    for (const heading of [
      "1. Общие положения",
      "2. Какие данные могут обрабатываться",
      "3. Цели обработки",
      "4. Передача третьим лицам",
      "5. Срок хранения",
      "6. Ваши действия",
      "7. Контакты оператора",
      "8. Изменения политики",
    ]) {
      expect(screen.getByRole("heading", { name: heading })).toBeDefined();
    }
    expect(screen.getByText(cbiContacts.phone.label)).toBeDefined();
    expect(screen.getByText(cbiContacts.email.label)).toBeDefined();
    expect(
      screen.queryByText("{{ТРЕБУЕТСЯ ТЕКСТ: контакты оператора}}"),
    ).toBeNull();
    expect(screen.queryByText(/Демо-диалог/)).toBeNull();
    expect(screen.queryByText(/ТРЕБУЕТСЯ/)).toBeNull();
    expect(screen.queryByText(/Центр Бизнес|CENTR_BIZNES_INVEST/)).toBeNull();
    expect(
      screen.getByText(/Сайт не принимает новые запросы через форму/),
    ).toBeDefined();
    expect(
      screen.getByText(/не является согласием на обработку/),
    ).toBeDefined();
    expect(screen.getByText("711804138503")).toBeDefined();
    expect(privacyMetadata.robots).toEqual({ index: false, follow: false });
  });

  it("renders the terms structured after ЦБИ's own offer, with real contacts", () => {
    render(<TermsPage />);

    expect(
      screen.getByRole("heading", {
        name: "Пользовательское соглашение",
      }),
    ).toBeDefined();
    for (const heading of [
      "1. Кто оказывает услуги",
      "2. Как появляется договор",
      "3. Как проходит работа",
      "4. Результат",
      "5. Оплата",
      "6. Персональные данные",
      "7. Контакты",
      "8. Заключительные положения",
    ]) {
      expect(screen.getByRole("heading", { name: heading })).toBeDefined();
    }
    expect(screen.queryByText(/Центр Бизнес|скрининг/)).toBeNull();
    expect(
      screen.queryByRole("heading", { name: /Публичная оферта/ }),
    ).toBeNull();
    expect(screen.getByText(/не согласованная оферта/)).toBeDefined();
    expect(screen.getAllByText(/711804138503/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/324710000082672/).length).toBeGreaterThan(0);
    expect(
      screen.getByText(/не ограничивает право потребителя выбрать суд/),
    ).toBeDefined();
    expect(screen.getByText(cbiContacts.phone.label)).toBeDefined();
    expect(
      screen.getAllByText(cbiContacts.telegramChannels[0].label).length,
    ).toBeGreaterThan(0);
    expect(screen.queryByText(/ТРЕБУЕТСЯ ТЕКСТ/)).toBeNull();
    expect(termsMetadata.robots).toEqual({ index: false, follow: false });
  });
});

describe("sitemap", () => {
  it("lists every public page, including generated case studies and regions", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");

    const urls = sitemap().map((entry) => entry.url);

    expect(urls).toContain("https://example.com");
    expect(urls).toContain("https://example.com/how-it-works");
    expect(urls).toContain(
      `https://example.com/materials/${caseStudies[0].slug}`,
    );
    expect(urls).toContain(`https://example.com/${siteRegions[0].slug}`);
    expect(urls).toHaveLength(allPublicRoutes().length);
  });

  it("keeps internal screens, and pages still carrying placeholder copy, out of the sitemap", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");

    const paths = sitemap().map((entry) => new URL(entry.url).pathname);

    // Prefix comparison, not substring: /expert-review is a public route and
    // must not be caught by the /expert/ rule that hides the expert
    // workbench — it is excluded below for its own, separate reason.
    for (const internal of INTERNAL_ROUTE_PREFIXES) {
      expect(paths.some((path) => path.startsWith(internal))).toBe(false);
    }
    for (const route of PLACEHOLDER_BLOCKED_ROUTES) {
      expect(paths).not.toContain(route);
    }
  });

  it("publishes nothing when no origin is configured", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");

    expect(sitemap()).toEqual([]);
  });

  it("publishes nothing when the origin is malformed", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "example.com");

    expect(sitemap()).toEqual([]);
  });
});

describe("robots", () => {
  it("disallows the internal screens and points at the sitemap in production", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");
    vi.stubEnv("REDS_APPLICATION_MODE", "production");

    const result = robots();

    expect(result.sitemap).toBe("https://example.com/sitemap.xml");
    expect(result.rules).toMatchObject({
      userAgent: "*",
      allow: "/",
      disallow: [
        "/api/",
        "/expert/",
        "/journey/",
        "/shortlist/",
        "/property/",
        "/request/",
        "/add-url",
        "/comparison",
      ],
    });
  });

  it("keeps the disallow rules but omits the sitemap without an origin, in production", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("REDS_APPLICATION_MODE", "production");

    const result = robots();

    expect(result.sitemap).toBeUndefined();
    expect(robots().rules).toEqual(result.rules);
    expect(
      Array.isArray(result.rules) ? [] : (result.rules.disallow ?? []),
    ).toContain("/expert/");
  });

  // A pilot/demo deployment is not the real product and must never be
  // partially indexed — only REDS_APPLICATION_MODE decides this, never the
  // hostname, so an origin being configured must not change the outcome.
  for (const mode of ["demo", "pilot"] as const) {
    it(`fully disallows crawling in ${mode} mode, even with an origin configured`, () => {
      vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");
      vi.stubEnv("REDS_APPLICATION_MODE", mode);

      const result = robots();

      expect(result.sitemap).toBeUndefined();
      expect(result.rules).toEqual({ userAgent: "*", disallow: "/" });
    });
  }

  it("fully disallows crawling by default, when REDS_APPLICATION_MODE is unset", () => {
    expect(process.env.REDS_APPLICATION_MODE).toBeUndefined();
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");

    const result = robots();

    expect(result.rules).toEqual({ userAgent: "*", disallow: "/" });
  });
});
