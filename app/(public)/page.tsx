import type { Metadata } from "next";
import Link from "next/link";

import {
  brandAssets,
  illustrationCaption,
} from "../../src/site-content/brand-assets";
import { publicProfile } from "../../src/site-content/public-profile";
import { BrandImage } from "./brand-media";

export const metadata: Metadata = {
  title: "Основание — выбор недвижимости и условия покупки",
  description:
    "Елена Бочарова помогает выбрать недвижимость и организовать сделку: новостройки, вторичное жильё, дома, участки, ипотека, инвестиции и услуги.",
  robots: { index: false, follow: false },
};

const scene = {
  width: 1152,
  height: 864,
} as const;

const tiles = [
  {
    id: "secondary",
    image: brandAssets.home.secondary,
    photo: "Солнечная гостиная с паркетом и креслом. Это не конкретный объект",
    kicker: "Квартиры",
    title: "Вторичное жильё",
    text: "Разберу квартиру до задатка: цену, состав покупки и то, что ещё не подтверждено.",
    href: "/secondary",
    width: scene.width,
    height: scene.height,
  },
  {
    id: "houses",
    image: brandAssets.home.houses,
    photo:
      "Одноэтажный кирпичный дом с деревянным крыльцом и берёзами. Это не конкретный объект",
    kicker: "Строение и земля под ним",
    title: "Дома",
    text: "Разберу дом отдельно: строение, участок под ним, документы и состав цены.",
    href: "/houses",
    width: scene.width,
    height: scene.height,
  },
  {
    id: "land",
    image: brandAssets.home.land,
    photo:
      "Открытый луг под жилую застройку и берёзовая роща. Это не конкретный объект",
    kicker: "Земля",
    title: "Земельные участки",
    text: "Участок — отдельная покупка. Смотрю назначение и то, что ещё нельзя считать решённым.",
    href: "/land",
    width: scene.width,
    height: scene.height,
  },
  {
    id: "mortgage",
    image: brandAssets.home.mortgage,
    photo:
      "Тёплый свет в окнах квартир на углу жилого дома. Это не предложение банка",
    kicker: "Условия кредита",
    title: "Ипотека",
    text: "Разберу условия кредитования до заявки. Это не одобрение банка и не обещание ставки.",
    href: "/mortgage",
    width: 1152,
    height: 864,
  },
] as const;

function ThemePhoto({
  src,
  alt,
  width,
  height,
  stage = false,
}: Readonly<{
  src: string;
  alt: string;
  width: number;
  height: number;
  stage?: boolean;
}>) {
  return (
    <figure className={stage ? "home-photo home-photo-stage" : "home-photo"}>
      <BrandImage src={src} alt={alt} width={width} height={height} />
      <figcaption>{illustrationCaption}</figcaption>
    </figure>
  );
}

export default function HomePage() {
  return (
    <div className="home-concept">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <p className="public-kicker">
            Елена Бочарова — эксперт по недвижимости
          </p>
          <h1 id="home-title">
            Помогаю выбрать недвижимость и грамотно организовать сделку
          </h1>
          <p className="public-lead">
            Выбор объекта, ипотека, проверка документов и сопровождение покупки
          </p>
          <Link
            className="button button-primary home-hero-cta"
            href={publicProfile.contactsHref}
          >
            Обсудить покупку недвижимости
          </Link>
        </div>
        <figure className="home-hero-portrait">
          <BrandImage
            src={brandAssets.portrait}
            alt="Елена Бочарова"
            width={1200}
            height={1500}
            priority
          />
        </figure>
        <div className="home-hero-facts">
          <p>
            <strong>15 лет</strong>
            <span>опыта работы в недвижимости</span>
          </p>
          <p>
            <strong>Высшее юридическое образование</strong>
            <span>Помогает читать документы сделки</span>
          </p>
        </div>
      </section>

      <section className="home-band home-band-light" aria-label="Направления">
        <article className="home-stage">
          <ThemePhoto
            stage
            src={brandAssets.home.newBuildings}
            alt="Терракотовый кирпичный фасад с балконами и освещённой дорожкой во дворе. Это не конкретный объект"
            width={1152}
            height={864}
          />
          <p className="public-kicker">Приоритетное направление</p>
          <h2>
            <Link href="/new-buildings">Новостройки</Link>
          </h2>
          <p>
            Помогу выбрать жилой комплекс и сравнить застройщиков, планировки и
            условия покупки до брони.
          </p>
          <Link className="home-text-link" href="/new-buildings">
            Открыть раздел
          </Link>
        </article>

        <ul className="home-tiles">
          {tiles.map((direction) => (
            <li key={direction.id} id={direction.id}>
              <article>
                <ThemePhoto
                  src={direction.image}
                  alt={direction.photo}
                  width={direction.width}
                  height={direction.height}
                />
                <p className="public-kicker">{direction.kicker}</p>
                <h3>
                  <Link href={direction.href}>{direction.title}</Link>
                </h3>
                <p>{direction.text}</p>
                <Link className="home-text-link" href={direction.href}>
                  Открыть раздел
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </section>

      <section
        className="home-band home-band-dark"
        aria-label="Инвестиции и услуги"
      >
        <div className="home-pair">
          <article className="home-pair-card">
            <ThemePhoto
              src={brandAssets.home.investments}
              alt="Террасы апарт-отеля из светлого камня на приморском склоне. Это не конкретный объект"
              width={1152}
              height={864}
            />
            <div>
              <p className="public-kicker">До вложения денег</p>
              <h2>
                <Link href="/investments">Инвестиции</Link>
              </h2>
              <p>
                Разберу объект или проект до вложения капитала. Доходность не
                обещаю.
              </p>
              <Link className="home-text-link" href="/investments">
                Открыть раздел
              </Link>
            </div>
          </article>
          <article className="home-pair-card" id="services">
            <ThemePhoto
              src={brandAssets.home.services}
              alt="Посетительница рассматривает снимки квартала, дома и участка. Это не конкретный объект"
              width={1600}
              height={1200}
            />
            <div>
              <p className="public-kicker">Объект уже выбран</p>
              <h2>
                <Link href="/services">Услуги</Link>
              </h2>
              <p>
                Проверка недвижимости, выездной осмотр, юридическое
                сопровождение и помощь в сложных сделках.
              </p>
              <Link className="home-text-link" href="/services">
                Открыть раздел
              </Link>
              <Link className="home-text-link" href="/property-check">
                Проверка недвижимости
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section
        className="home-band home-band-light"
        aria-labelledby="home-expert-title"
      >
        <div className="home-prose">
          <p className="public-kicker">Ваш эксперт</p>
          <h2 id="home-expert-title">{publicProfile.name}</h2>
          <p>
            {publicProfile.experience}. {publicProfile.education}.
          </p>
          <Link className="home-text-link" href="/about">
            Подробнее об эксперте
          </Link>
        </div>
      </section>

      <section
        className="home-band home-band-light"
        aria-labelledby="home-start-title"
      >
        <div className="home-prose">
          <p className="public-kicker">До обязательств</p>
          <h2 id="home-start-title">С чего начинается работа</h2>
          <p>
            Напишите задачу своими словами. До задатка, брони или заявки в банк
            разберу, что уже подтверждено и какой шаг имеет смысл следующим.
          </p>
          <ul className="home-start-list">
            <li>что нужно выбрать или проверить и к какому сроку;</li>
            <li>какие документы и условия уже есть;</li>
            <li>что пока сказано только устно и не подтверждено.</li>
          </ul>
          <p>
            Одобрение банка, доходность и юридическое заключение я не обещаю.
            Объём, срок и стоимость согласуем до начала.
          </p>
        </div>
      </section>

      <section
        className="home-band home-band-deep"
        aria-label="Как проходит работа"
      >
        <div className="home-prose home-prose-center">
          <h2>Обсудим вашу задачу</h2>
          <p>
            Напишите или позвоните. На сайте нет формы: так в переписку не
            попадают лишние данные.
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
        </div>
      </section>
    </div>
  );
}
