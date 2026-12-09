import type { Metadata } from "next";
import Link from "next/link";

import {
  brandAssets,
  illustrationCaption,
} from "../../src/site-content/brand-assets";
import { publicProfile } from "../../src/site-content/public-profile";
import { BrandCover, BrandImage, ExpertPortrait } from "./brand-media";

export const metadata: Metadata = {
  title: "Основание — выбор недвижимости и условия покупки",
  description:
    "Елена Бочарова помогает выбрать недвижимость и разобраться в условиях покупки: новостройки, вторичное жильё, дома, участки, ипотека, инвестиции и услуги.",
  robots: { index: false, follow: false },
};

const feature = {
  image: brandAssets.newBuildings,
  photo: "Иллюстрация двора жилого комплекса",
  portrait: brandAssets.experts.newBuildings,
  kicker: "Приоритетное направление",
  title: "Новостройки",
  text: "Помогаем выбрать жилой комплекс и сравнить застройщиков, планировки и условия покупки до брони.",
} as const;

const directions = [
  {
    id: "secondary",
    image: brandAssets.secondary,
    photo: "Иллюстрация квартиры",
    caption: true,
    kicker: "Квартиры",
    title: "Вторичное жильё",
    text: "Разбираем квартиру до задатка: цену, состав покупки и то, что ещё не подтверждено.",
    href: "/secondary",
  },
  {
    id: "houses",
    image: null,
    photo: "",
    caption: false,
    kicker: "Строение и земля под ним",
    title: "Дома",
    text: "Дом разбираем отдельно: строение, участок под ним, документы и состав цены.",
    href: "/houses",
  },
  {
    id: "land",
    image: null,
    photo: "",
    caption: false,
    kicker: "Земля",
    title: "Земельные участки",
    text: "Участок — отдельная покупка. Смотрим назначение и то, что ещё нельзя считать решённым.",
    href: "/land",
  },
  {
    id: "mortgage",
    image: brandAssets.mortgage,
    photo: "Иллюстрация документов по покупке жилья",
    portrait: brandAssets.experts.mortgage,
    caption: false,
    kicker: "Условия кредита",
    title: "Ипотека",
    text: "Разбираем условия кредитования до заявки. Это не одобрение банка и не обещание ставки.",
    href: "/mortgage",
  },
  {
    id: "investment",
    image: brandAssets.investment,
    photo: "Иллюстрация здания и площадки проекта",
    portrait: brandAssets.experts.investments,
    caption: true,
    kicker: "До вложения денег",
    title: "Инвестиции",
    text: "Разбираем объект или проект до вложения капитала. Доходность не обещаем.",
    href: "/investments",
  },
  {
    id: "services",
    image: brandAssets.propertyCheck,
    photo: "Иллюстрация проверки фасада и документов",
    portrait: brandAssets.experts.legal,
    caption: true,
    kicker: "Объект уже выбран",
    title: "Услуги",
    text: "Проверка недвижимости, выездной осмотр, юридическое сопровождение и помощь в сложных сделках.",
    href: "/services",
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
          Новостройка, квартира, дом, участок, ипотека или вложение: разбираем
          задачу и показываем, на что опираться до решения.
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
            <figcaption>{illustrationCaption}</figcaption>
          </figure>
          <div className="direction-copy">
            <p className="public-kicker">{feature.kicker}</p>
            <h3>
              <Link href="/new-buildings">{feature.title}</Link>
            </h3>
            <p>{feature.text}</p>
            <ExpertPortrait src={feature.portrait} width={1086} height={1448} />
            <Link className="button button-primary" href="/new-buildings">
              Открыть раздел
            </Link>
          </div>
        </article>

        <ul className="direction-grid">
          {directions.map((direction) => (
            <li key={direction.id} id={direction.id}>
              <article className="direction-card">
                {direction.image ? (
                  <figure className="direction-visual">
                    <BrandImage
                      src={direction.image}
                      alt={direction.photo}
                      width={1600}
                      height={1200}
                    />
                    {direction.caption ? (
                      <figcaption>{illustrationCaption}</figcaption>
                    ) : null}
                  </figure>
                ) : null}
                <div className="direction-copy">
                  <p className="public-kicker">{direction.kicker}</p>
                  <h3>
                    <Link href={direction.href}>{direction.title}</Link>
                  </h3>
                  <p>{direction.text}</p>
                  {"portrait" in direction ? (
                    <ExpertPortrait
                      src={direction.portrait}
                      width={
                        direction.portrait === brandAssets.experts.mortgage
                          ? 1024
                          : 1086
                      }
                      height={
                        direction.portrait === brandAssets.experts.mortgage
                          ? 1536
                          : 1448
                      }
                    />
                  ) : null}
                  <Link className="direction-action" href={direction.href}>
                    Открыть раздел
                  </Link>
                  {direction.id === "services" ? (
                    <Link className="direction-action" href="/property-check">
                      Проверка недвижимости
                    </Link>
                  ) : null}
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
          <Link href="/services">Посмотреть услуги</Link>
        </p>
      </section>
    </div>
  );
}
