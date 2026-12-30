// @vitest-environment jsdom

import { existsSync } from "node:fs";
import { join } from "node:path";

import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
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
import HomePage from "../app/(public)/page";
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
import {
  editorialPublications,
  editorialTopics,
} from "../src/site-content/editorial-publications";
import editorialArchive from "../src/site-content/editorial-publications.json";
import { cbiContacts } from "../src/site-content/contacts";
import { siteRegions } from "../src/site-content/regions";

afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

const navigationLabels = [
  "Подбор",
  "Как это работает",
  "Сравнение",
  "Экспертная проверка",
  "Как проверяем",
  "Материалы",
];

describe("public site chrome", () => {
  it("renders the header with its identity link and primary call to action", () => {
    render(<SiteHeader />);

    expect(screen.getByRole("banner")).toBeDefined();
    expect(screen.getByLabelText("На главную").getAttribute("href")).toBe("/");
    expect(
      screen.getByRole("link", { name: "Начать подбор" }).getAttribute("href"),
    ).toBe("/selection");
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

    for (const label of navigationLabels) {
      expect(
        within(primaryNavigation).getByRole("link", { name: label }),
      ).toBeDefined();
    }

    expect(
      within(primaryNavigation)
        .getByRole("link", { name: "Как это работает" })
        .getAttribute("href"),
    ).toBe("/how-it-works");
  });

  it("repeats the navigation in the mobile menu and adds the about link", () => {
    render(<SiteHeader />);

    const menu = screen.getByRole("navigation", { name: "Меню разделов" });

    expect(screen.getByText("Меню")).toBeDefined();
    for (const label of [...navigationLabels, "Об эксперте", "Контакты"]) {
      expect(within(menu).getByRole("link", { name: label })).toBeDefined();
    }
    expect(
      within(menu).getByRole("link", { name: "Контакты" }).getAttribute("href"),
    ).toBe("/about#contacts");
  });

  it("renders the footer columns", () => {
    render(<SiteFooter />);

    expect(screen.getByRole("contentinfo")).toBeDefined();
    expect(
      within(screen.getByRole("region", { name: "Продукт" })).getAllByRole(
        "link",
      ),
    ).toHaveLength(navigationLabels.length);

    const about = screen.getByRole("region", { name: "О сервисе" });
    expect(
      within(about)
        .getByRole("link", { name: "Об эксперте" })
        .getAttribute("href"),
    ).toBe("/about");
    expect(
      within(about)
        .getByRole("link", { name: "Как проверяем" })
        .getAttribute("href"),
    ).toBe("/methodology");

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
      ["Сообщество VK", "https://vk.ru/club231315767"],
      ["Канал в Telegram", "https://t.me/centr_nedvegemosti_osnovanie"],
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

  it("renders expert review with unresolved copy marked as a placeholder, in the invest contour", () => {
    const { container } = render(<ExpertReviewPage />);

    expect(
      screen.getByRole("heading", {
        name: "Проверка там, где данных недостаточно",
      }),
    ).toBeDefined();
    expect(
      screen.getByText("{{ТРЕБУЕТСЯ ТЕКСТ: состав услуги}}"),
    ).toBeDefined();
    expect(screen.getByText("{{ТРЕБУЕТСЯ ТЕКСТ: цена и срок}}")).toBeDefined();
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
      screen.getByText(/Центр ипотеки и недвижимости «Основание»/),
    ).toBeDefined();
    expect(
      screen.queryByText(/Центр Бизнес|скрининг|брокерскими по смыслу/),
    ).toBeNull();
    const contacts = screen.getByRole("region", {
      name: "Обсудим вашу задачу",
    });
    expect(contacts.id).toBe("contacts");
    expect(
      screen
        .getByRole("link", { name: "Обсудить задачу" })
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

  it("offers three entry scenarios with live destinations", () => {
    render(
      <>
        <SiteHeader />
        <HomePage />
        <SiteFooter />
      </>,
    );

    const scenarios = screen.getAllByRole("navigation", { name: "Сценарии" });
    expect(scenarios.length).toBeGreaterThan(0);
    const headerScenarios = scenarios[0];
    expect(
      within(headerScenarios)
        .getByRole("link", { name: "Ищу недвижимость" })
        .getAttribute("href"),
    ).toBe("/selection");
    expect(
      within(headerScenarios)
        .getByRole("link", { name: "Объект уже выбран" })
        .getAttribute("href"),
    ).toBe("/property-check");
    expect(
      within(headerScenarios)
        .getByRole("link", { name: "Сложная ипотека или сделка" })
        .getAttribute("href"),
    ).toBe("/expert-review");

    const menu = screen.getByRole("navigation", { name: "Меню разделов" });
    const footer = screen.getByRole("region", { name: "Сценарии" });
    for (const label of [
      "Ищу недвижимость",
      "Объект уже выбран",
      "Сложная ипотека или сделка",
    ]) {
      expect(within(menu).getByRole("link", { name: label })).toBeDefined();
      expect(within(footer).getByRole("link", { name: label })).toBeDefined();
    }

    const home = screen.getByRole("region", { name: "С чего начать" });
    expect(
      within(home)
        .getByRole("link", { name: "Ищу недвижимость" })
        .getAttribute("href"),
    ).toBe("/selection");
    expect(home.querySelector("form, input, textarea")).toBeNull();
    expect(
      screen
        .getByRole("link", { name: "Обсудить задачу с Еленой" })
        .getAttribute("href"),
    ).toBe("/about#contacts");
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
    expect(container.innerHTML).not.toContain('href="/mortgage/complex"');
    expect(
      screen
        .getAllByRole("link", { name: "Объект уже выбран" })[0]
        .getAttribute("href"),
    ).toBe("/property-check");
    expect(
      screen
        .getAllByRole("link", { name: "Сложная ипотека или сделка" })[0]
        .getAttribute("href"),
    ).toBe("/expert-review");
  });

  it("sends closed digital intake to Elena instead of promising a new request", () => {
    vi.stubEnv("REDS_PUBLIC_DATA_WRITE_MODE", "disabled");
    render(
      <>
        <SiteHeader />
        <HomePage />
      </>,
    );

    expect(
      screen.getByText(/Цифровой подбор сейчас не принимает новые запросы/),
    ).toBeDefined();
    expect(
      screen.queryByRole("link", { name: "Начать бесплатный подбор" }),
    ).toBeNull();
    expect(
      screen
        .getByRole("link", { name: "Обсудить с Еленой" })
        .getAttribute("href"),
    ).toBe("/about#contacts");
    expect(
      screen
        .getByRole("link", { name: "Перейти к контактам" })
        .getAttribute("href"),
    ).toBe("/about#contacts");
    expect(
      screen
        .getAllByRole("link", { name: "Ищу недвижимость" })[0]
        .getAttribute("href"),
    ).toBe("/about#contacts");
    expect(
      screen
        .getAllByRole("link", { name: "Объект уже выбран" })[0]
        .getAttribute("href"),
    ).toBe("/property-check");
    expect(
      screen
        .getAllByRole("link", { name: "Сложная ипотека или сделка" })[0]
        .getAttribute("href"),
    ).toBe("/expert-review");
    expect(screen.queryByRole("textbox")).toBeNull();
  });

  it("explains a chosen object without a price, a form, or a client case", () => {
    const { container } = render(<PropertyCheckPage />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Проверьте объект до аванса и сделки",
      }),
    ).toBeDefined();
    expect(screen.getByText("Дистанционная проверка")).toBeDefined();
    expect(screen.getByText("Выездная проверка")).toBeDefined();
    expect(screen.getByText(/не полная проверка/)).toBeDefined();
    expect(screen.getByText(/не разбор чьей-то квартиры/)).toBeDefined();
    expect(
      screen.getByText(/Стоимость на этой странице не указана/),
    ).toBeDefined();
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
      screen.getByRole("link", { name: "Написать Елене" }).getAttribute("href"),
    ).toBe("/about#contacts");
    expect(
      screen.queryByRole("link", { name: "Начать бесплатный подбор" }),
    ).toBeNull();
  });

  it("lets a home-page visitor reach the expert without entering a selection journey", () => {
    render(<HomePage />);
    expect(
      screen
        .getByRole("link", { name: "Обсудить задачу с Еленой" })
        .getAttribute("href"),
    ).toBe("/about#contacts");
    for (const link of screen.getAllByRole("link", {
      name: "Начать бесплатный подбор",
    })) {
      expect(link.getAttribute("href")).toBe("/selection");
    }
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

  it("groups the publications archive by topic and keeps original cards", () => {
    render(<MaterialsPage />);

    const archive = within(
      screen.getByRole("region", { name: "Публикации и видео" }),
    );
    for (const topic of editorialTopics) {
      expect(archive.getByRole("heading", { name: topic.title })).toBeDefined();
    }
    expect(
      archive.getByRole("heading", {
        name: "Квартира у моря. С чего начать покупку",
      }),
    ).toBeDefined();
    expect(
      archive.getByRole("heading", {
        name: "Новый год в своей квартире у моря",
      }),
    ).toBeDefined();
    expect(archive.getAllByRole("article")).toHaveLength(
      editorialPublications.length,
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
    expect(
      screen.getByText("{{ТРЕБУЕТСЯ ДОПОЛНЕНИЕ: обработка данных подбора}}"),
    ).toBeDefined();
    expect(privacyMetadata.robots).toEqual({ index: false, follow: false });
  });

  it("renders the terms structured after ЦБИ's own offer, with real contacts", () => {
    render(<TermsPage />);

    expect(
      screen.getByRole("heading", {
        name: "Публичная оферта на оказание экспертных услуг",
      }),
    ).toBeDefined();
    for (const heading of [
      "1. Термины",
      "2. Акцепт оферты",
      "3. Порядок оказания услуг",
      "4. Результат и ответственность",
      "5. Оплата и возврат",
      "6. Конфиденциальность",
      "7. Реквизиты и связь",
      "8. Заключительные положения",
    ]) {
      expect(screen.getByRole("heading", { name: heading })).toBeDefined();
    }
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
