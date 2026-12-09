import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import {
  brandAssets,
  illustrationCaption,
} from "../../../src/site-content/brand-assets";
import { publicProfile } from "../../../src/site-content/public-profile";
import { BrandImage } from "../brand-media";
import { commercialRobots, DirectionContacts } from "../direction-page";

export const metadata: Metadata = {
  title: "Услуги — Основание",
  description:
    "Елена Бочарова помогает выбрать недвижимость, разобраться в ипотеке, проверить документы и сопроводить сделку. Объём, срок и стоимость согласуем до начала.",
  robots: commercialRobots,
};

const propertyDirections = [
  {
    title: "Новостройки",
    text: "Помогу сравнить жилые комплексы, планировки, цены и условия покупки.",
    href: "/new-buildings",
    image: brandAssets.newBuildings,
    width: 1600,
    height: 1200,
    alt: "Тематическая иллюстрация двора жилого комплекса. Это не конкретный объект продажи",
  },
  {
    title: "Вторичная недвижимость",
    text: "Помогу выбрать квартиру, оценить её стоимость и проверить документы.",
    href: "/secondary",
    image: brandAssets.property.secondaryInterior,
    width: 1200,
    height: 900,
    alt: "Тематическая иллюстрация жилого интерьера. Это не объявление конкретной квартиры",
  },
  {
    title: "Дома",
    text: "Помогу выбрать готовый дом или рассмотреть вариант строительства.",
    href: "/houses",
    image: brandAssets.property.houses,
    width: 1200,
    height: 900,
    alt: "Тематическая иллюстрация готового загородного дома. Это не конкретный объект продажи",
  },
  {
    title: "Земельные участки",
    text: "Проверю назначение земли, ограничения и возможности использования участка.",
    href: "/land",
    image: brandAssets.property.land,
    width: 1200,
    height: 900,
    alt: "Тематическая иллюстрация загородного участка. Это не конкретный объект продажи",
  },
] as const;

const professionalServices = [
  {
    title: "Ипотека",
    text: "Помогу разобраться в ипотечных программах, условиях банков и размере платежей.",
    href: "/mortgage",
    icon: "mortgage",
  },
  {
    title: "Проверка недвижимости",
    text: "Проверю доступные документы, характеристики объекта и условия покупки до внесения аванса.",
    href: "/property-check",
    action: "Как проходит проверка",
    icon: "check",
  },
  {
    title: "Выездной осмотр",
    text: "Осмотрю объект и его окружение. Подготовлю фото- и видеоотчёт. Это визуальный осмотр, а не техническое обследование. Тула и Тульская область — первая территория таких выездов; другие регионы обсуждаем отдельно.",
    icon: "visit",
  },
  {
    title: "Юридическое сопровождение",
    text: "Помогу разобраться в документах, условиях договора и порядке проведения сделки. Разбор документа не является юридическим заключением.",
    icon: "legal",
  },
  {
    title: "Помощь в сложных сделках",
    text: "Помогу разобраться в нестандартных условиях, спорных вопросах и недостающих документах.",
    href: "/expert-review",
    action: "Когда нужна такая помощь",
    icon: "complex",
  },
  {
    title: "Инвестиционные проекты",
    text: "Профессиональная оценка недвижимости и проектов развития до вложения капитала.",
    href: "/investments",
    icon: "invest",
  },
] as const;

function ServiceIcon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  const paths: Record<string, ReactNode> = {
    mortgage: (
      <>
        <path d="M4 10.5 12 4l8 6.5" />
        <path d="M6 9.5V20h12V9.5" />
        <path d="M10 20v-5h4v5" />
      </>
    ),
    check: (
      <>
        <path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
        <path d="M14 3.5V8h4" />
        <path d="M8.5 13.5 11 16l4.5-5" />
      </>
    ),
    visit: (
      <>
        <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
        <circle cx="12" cy="11" r="2" />
      </>
    ),
    legal: (
      <>
        <path d="M12 3.5v17" />
        <path d="M8 20.5h8" />
        <path d="M12 6.5 5.5 10h13L12 6.5Z" />
        <path d="M6.5 10v2.5a3.5 3.5 0 0 0 7 0V10" />
        <path d="M12 10v2.5a3.5 3.5 0 0 0 7 0V10" />
      </>
    ),
    complex: (
      <>
        <circle cx="6" cy="7" r="2" />
        <circle cx="18" cy="7" r="2" />
        <circle cx="12" cy="17" r="2" />
        <path d="M8 8.2 10.2 15M16 8.2 13.8 15M8 7h8" />
      </>
    ),
    invest: (
      <>
        <path d="M4 19.5h16" />
        <path d="M7 19.5V11" />
        <path d="M12 19.5V7" />
        <path d="M17 19.5v-5" />
        <path d="M5 8.5 10 5l4 3 5-4" />
      </>
    ),
  };
  return (
    <svg className="services-icon" {...common}>
      {paths[name]}
    </svg>
  );
}

export default function ServicesPage() {
  return (
    <div className="services-page">
      <section className="services-hero" aria-labelledby="services-title">
        <div className="services-hero-copy">
          <h1 id="services-title">
            От выбора недвижимости до сделки — на вашей стороне
          </h1>
          <p className="public-lead">
            Помогу выбрать подходящую недвижимость, разобраться в условиях
            ипотеки и проверить документы. Возьму на себя организацию и
            сопровождение сделки.
          </p>
        </div>
        <figure className="services-hero-portrait">
          <BrandImage
            src={brandAssets.experts.legal}
            alt="Елена Бочарова"
            width={1086}
            height={1448}
            priority
          />
        </figure>
        <div className="services-facts">
          <p className="services-expert-name">{publicProfile.name}</p>
          <p>15 лет опыта в недвижимости.</p>
          <p>Высшее юридическое образование.</p>
        </div>
        <div className="services-hero-action">
          <Link
            className="button button-primary services-cta"
            href={publicProfile.contactsHref}
          >
            Обсудить вашу задачу
          </Link>
        </div>
      </section>

      <section
        className="services-band services-band-light"
        aria-labelledby="services-help"
      >
        <div className="services-wrap">
          <h2 id="services-help">Чем я могу вам помочь</h2>

          <h3>Недвижимость</h3>
          <ul className="services-property-grid">
            {propertyDirections.map((direction) => (
              <li key={direction.href}>
                <article className="services-property-card">
                  <figure>
                    <BrandImage
                      src={direction.image}
                      alt={direction.alt}
                      width={direction.width}
                      height={direction.height}
                    />
                    <figcaption>{illustrationCaption}</figcaption>
                  </figure>
                  <div>
                    <h4>
                      <Link href={direction.href}>{direction.title}</Link>
                    </h4>
                    <p>{direction.text}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <h3>Профессиональные услуги</h3>
          <ul className="services-offer-grid">
            {professionalServices.map((service) => (
              <li key={service.title}>
                <article className="services-offer-card">
                  <ServiceIcon name={service.icon} />
                  <h4>
                    {"href" in service ? (
                      <Link href={service.href}>{service.title}</Link>
                    ) : (
                      service.title
                    )}
                  </h4>
                  <p>{service.text}</p>
                  {"action" in service ? (
                    <p>
                      <Link href={service.href}>{service.action}</Link>
                    </p>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="services-band services-band-deep"
        aria-labelledby="services-start"
      >
        <div className="services-wrap services-close">
          <h2 id="services-start">Не знаете, с чего начать?</h2>
          <p>
            Расскажите, какую недвижимость рассматриваете и какие вопросы вас
            беспокоят. Определим, какая помощь нужна именно в вашей ситуации.
          </p>
          <p>Объём, срок и стоимость согласуем до начала работы.</p>
          <Link
            className="button button-primary services-cta"
            href={publicProfile.contactsHref}
          >
            Обсудить вашу задачу
          </Link>
          <DirectionContacts />
        </div>
      </section>
    </div>
  );
}
