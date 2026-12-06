import type { Metadata } from "next";
import Link from "next/link";

import {
  brandAssets,
  illustrationCaption,
} from "../../src/site-content/brand-assets";
import { publicProfile } from "../../src/site-content/public-profile";
import { BrandCover, BrandImage } from "./brand-media";

export const metadata: Metadata = {
  title: "Основание — выбор недвижимости и условия покупки",
  description:
    "Елена Бочарова помогает выбрать недвижимость и разобраться в условиях покупки: новостройки, вторичное жильё, ипотека, проверка объекта и инвестиции.",
  robots: { index: false, follow: false },
};

const feature = {
  image: brandAssets.newBuildings,
  photo: "Иллюстрация двора жилого комплекса",
  kicker: "Приоритетное направление",
  title: "Новостройки",
  text: "Помогаем выбрать жилой комплекс и сравнить застройщиков, планировки и условия покупки до брони.",
} as const;

const directions = [
  {
    id: "secondary",
    image: brandAssets.secondary,
    photo: "Иллюстрация квартиры",
    kicker: "Квартиры, дома и участки",
    title: "Вторичная недвижимость",
    text: "Разбираем квартиру, дом или участок до задатка: цену, состав покупки и то, что важно именно вам.",
    href: publicProfile.contactsHref,
    action: "Обсудить с экспертом",
  },
  {
    id: "mortgage",
    image: brandAssets.mortgage,
    photo: "Иллюстрация документов по покупке жилья",
    kicker: "Условия кредита",
    title: "Ипотека",
    text: "Разбираем условия кредитования до заявки. Это не одобрение банка и не обещание ставки.",
    href: publicProfile.contactsHref,
    action: "Обсудить с экспертом",
  },
  {
    id: "check",
    image: brandAssets.propertyCheck,
    photo: "Иллюстрация проверки фасада и документов",
    kicker: "Объект уже выбран",
    title: "Проверка недвижимости",
    text: "Проверяем объект, доступные документы, стоимость и условия сделки до аванса.",
    href: "/property-check",
    action: "Как проходит проверка",
  },
  {
    id: "investment",
    image: brandAssets.investment,
    photo: "Иллюстрация здания и площадки проекта",
    kicker: "До вложения денег",
    title: "Инвестиции",
    text: "Разбираем объект или проект до вложения капитала. Доходность не обещаем.",
    href: publicProfile.contactsHref,
    action: "Обсудить с экспертом",
  },
] as const;

export default function HomePage() {
  return (
    <div className="home-concept">
      <BrandCover
        src={brandAssets.homeCover}
        alt="Елена Бочарова и знак центра «Основание»"
        width={1717}
        height={916}
        bleed
        priority
      />

      <header className="concept-hero">
        <h1>Помогаем выбрать недвижимость и разобраться в условиях покупки</h1>
        <p className="public-lead">
          Новостройка, квартира или дом, ипотека, уже выбранный объект или
          вложение: разбираем задачу и показываем, на что опираться до решения.
        </p>
        <div className="public-hero-actions">
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Обсудить вашу ситуацию
          </Link>
          <a
            className="button button-secondary"
            href={publicProfile.phone.href}
          >
            {publicProfile.phone.label}
          </a>
        </div>
      </header>

      <section className="concept-directions" aria-label="Направления">
        <h2>Наши направления</h2>
        <article className="direction-feature">
          <figure className="direction-visual">
            <BrandImage
              src={feature.image}
              alt={feature.photo}
              width={1600}
              height={1200}
            />
          </figure>
          <div className="direction-copy">
            <p className="public-kicker">{feature.kicker}</p>
            <h3>
              <Link href="/new-buildings">{feature.title}</Link>
            </h3>
            <p>{feature.text}</p>
            <Link
              className="button button-primary"
              href={publicProfile.contactsHref}
            >
              Обсудить новостройку
            </Link>
          </div>
        </article>

        <ul className="direction-grid">
          {directions.map((direction) => (
            <li key={direction.id} id={direction.id}>
              <article className="direction-card">
                <figure className="direction-visual">
                  <BrandImage
                    src={direction.image}
                    alt={direction.photo}
                    width={1600}
                    height={1200}
                  />
                  {direction.id === "investment" ? (
                    <figcaption>{illustrationCaption}</figcaption>
                  ) : null}
                </figure>
                <div className="direction-copy">
                  <p className="public-kicker">{direction.kicker}</p>
                  <h3>{direction.title}</h3>
                  <p>{direction.text}</p>
                  <Link className="direction-action" href={direction.href}>
                    {direction.action}
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section className="expert-band" aria-labelledby="home-expert-title">
        <p className="public-kicker">Ваш эксперт</p>
        <h2 id="home-expert-title">{publicProfile.name}</h2>
        <p>
          {publicProfile.experience}. {publicProfile.education}.
        </p>
        <Link className="direction-action" href="/about">
          Подробнее об эксперте
        </Link>
      </section>

      <section className="concept-close" aria-label="Как проходит работа">
        <h2>Обсудим вашу задачу</h2>
        <p>
          До начала согласуем объём, срок и стоимость. После этого приступаем к
          работе.
        </p>
        <div className="public-hero-actions">
          <a
            className="button button-primary"
            href={publicProfile.telegram.href}
          >
            {publicProfile.telegram.label}
          </a>
          <a
            className="button button-secondary"
            href={publicProfile.phone.href}
          >
            {publicProfile.phone.label}
          </a>
        </div>
        <p>
          <Link href="/how-it-works">Как проходит подбор</Link>
        </p>
      </section>
    </div>
  );
}
