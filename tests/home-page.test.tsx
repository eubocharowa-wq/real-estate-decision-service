import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import HomePage, { metadata } from "../app/(public)/page";

describe("HomePage", () => {
  it("presents the value proposition and routes into the selection flow", () => {
    const html = renderToStaticMarkup(<HomePage />);

    expect(html).toContain("Проверяю недвижимость и сопровождаю сделки");
    expect(metadata.description).toContain(
      "проверяет недвижимость и сопровождает сделки",
    );
    expect(html).not.toMatch(/помога/i);
    expect(String(metadata.description)).not.toMatch(/помога/i);
    expect(html).toContain(
      "Сравню жилые комплексы, застройщиков, планировки и условия покупки",
    );
    expect(html).toContain("С чего начинается работа");
    expect(html).not.toContain("Помогаем");
    expect(html).toContain("Новостройки");
    expect(html).toContain("Вторичное жильё");
    expect(html).toContain("Дома");
    expect(html).toContain("Земельные участки");
    expect(html).toContain("Ипотека");
    expect(html).toContain("Проверка недвижимости");
    expect(html).toContain("Инвестиции");
    expect(html).toContain("Услуги");
    expect(html).toContain('href="/new-buildings"');
    expect(html).toContain('href="/secondary"');
    expect(html).toContain('href="/houses"');
    expect(html).toContain('href="/land"');
    expect(html).toContain('href="/mortgage"');
    expect(html).toContain('href="/investments"');
    expect(html).toContain('href="/services"');
    expect(html).toContain("/brand/elena-portrait.webp");
    expect(html).toContain("/brand/mkt-11c/home-newbuild.webp");
    expect(html).toContain("/brand/mkt-11c/home-houses.webp");
    expect(html).toContain("/brand/mkt-11c/home-land.webp");
    expect(html).toContain("/brand/mkt-11c/home-secondary.webp");
    expect(html).toContain("/brand/mkt-11c/home-mortgage.webp");
    expect(html).toContain("/brand/mkt-11c/home-investments.webp");
    expect(html).toContain("/brand/mkt-11c/home-services.webp");
    expect(html).not.toContain("/brand/new-buildings.webp");
    expect(html).not.toContain("/brand/property/houses.webp");
    expect(html).not.toContain("/brand/property/land.webp");
    expect(html).not.toContain("/brand/property/secondary-interior.webp");
    expect(html).not.toContain("/brand/mortgage.webp");
    expect(html).not.toContain('"/brand/investment.webp"');
    expect(html).not.toContain("/brand/home-cover.webp");
    expect(html).not.toContain("/brand/experts/");
    expect(html).not.toContain("Гид по новостройкам");
    expect(html).toContain('href="/property-check"');
    expect(html).not.toContain('href="/selection"');
    expect(html).not.toContain('href="/#mortgage"');
    expect(html).not.toContain("не принимает новые запросы");
  });

  it("offers a way in for buyers who already have a listing, next to the main CTA", () => {
    const html = renderToStaticMarkup(<HomePage />);

    expect(html).toContain('href="/property-check"');
    expect(html).toContain("Объект уже выбран");
  });

  it("does not duplicate the request entry that lives on /selection", () => {
    const html = renderToStaticMarkup(<HomePage />);

    expect(html).not.toContain("Опишите, какую недвижимость вы ищете");
    expect(html).not.toContain("<textarea");
  });
});
