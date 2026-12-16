import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import {
  brandAssets,
  illustrationCaption,
} from "../../../src/site-content/brand-assets";
import { publicProfile } from "../../../src/site-content/public-profile";
import { BrandImage } from "../brand-media";
import { CommunitySubscribe } from "../community-subscribe";
import { commercialRobots, DirectionContacts } from "../direction-page";

export const metadata: Metadata = {
  title: "Услуги — Основание",
  description:
    "Елена Бочарова помогает разобраться в покупке недвижимости, условиях кредитования и сложной сделке. Объём, срок и стоимость согласуем до начала работы.",
  robots: commercialRobots,
};

const situations = [
  {
    title: "Хочу купить недвижимость",
    text: "Не знаю, какой вариант выбрать и на что обратить внимание.",
    href: "#directions",
    icon: "buy",
  },
  {
    title: "Уже нашёл подходящий объект",
    text: "Хочу убедиться, что цена обоснована, а документы и условия проверены.",
    href: "#service-check",
    icon: "found",
  },
  {
    title: "Нужна ипотека",
    text: "Хочу понять свои возможности, условия банков и реальную стоимость покупки.",
    href: "#service-mortgage",
    icon: "mortgage",
  },
  {
    title: "Предстоит сложная сделка",
    text: "Есть обременения, несколько собственников или нестандартные условия.",
    href: "#service-complex",
    icon: "complex",
  },
  {
    title: "Покупаю недвижимость дистанционно",
    text: "Нужен человек, который посетит объект и покажет его реальное состояние.",
    href: "#service-visit",
    icon: "visit",
  },
  {
    title: "Хочу вложить деньги в недвижимость",
    text: "Нужно оценить экономику объекта, перспективы и возможные риски.",
    href: "#service-invest",
    icon: "invest",
  },
] as const;

const propertyDirections = [
  {
    title: "Новостройки",
    paragraphs: [
      "Помогу выбрать квартиру, в которой будет удобно жить. Сравню жилые комплексы, планировки, районы, качество строительства и условия покупки.",
      "Покажу особенности, которые важно знать до бронирования.",
    ],
    action: "Подробнее о новостройках",
    href: "/new-buildings",
    image: brandAssets.serviceScenes.newBuildings,
    width: 1152,
    height: 864,
    alt: "Вид из входного холла строящегося дома на двор. Это не конкретный объект продажи",
  },
  {
    title: "Вторичная недвижимость",
    paragraphs: [
      "Помогу найти квартиру, соответствующую вашим требованиям и бюджету. Оценю стоимость, проверю документы и обстоятельства продажи.",
      "Сопровожу переговоры и оформление сделки.",
    ],
    action: "Подробнее о вторичном жилье",
    href: "/secondary",
    image: brandAssets.serviceScenes.secondary,
    width: 1152,
    height: 864,
    alt: "Лестничный пролёт с деревянным поручнем в доме старой застройки. Это не объявление конкретной квартиры",
  },
  {
    title: "Дома и строительство",
    paragraphs: [
      "При покупке дома важно оценить не только его внешний вид. Значение имеют участок, коммуникации, документы и будущие расходы.",
      "Помогу сравнить покупку готового дома со строительством.",
    ],
    action: "Подробнее о домах",
    href: "/houses",
    image: brandAssets.serviceScenes.houses,
    width: 1152,
    height: 864,
    alt: "Подъезд к дому, входная группа и проход вдоль фасада. Это не конкретный объект продажи",
  },
  {
    title: "Земельные участки",
    paragraphs: [
      "Красивый участок не всегда подходит для строительства.",
      "Проверю назначение земли, ограничения, доступ и сведения о коммуникациях. Помогу понять, соответствует ли участок вашим планам.",
    ],
    action: "Подробнее о земельных участках",
    href: "/land",
    image: brandAssets.serviceScenes.land,
    width: 1152,
    height: 864,
    alt: "Подъездная дорога и линия электроснабжения у участка. Это не конкретный объект продажи",
  },
] as const;

const professionalServices = [
  {
    id: "service-mortgage",
    title: "Ипотека",
    text: "Помогу разобраться в условиях кредитования, сравнить предложения и оценить финансовую нагрузку.",
    result: "Понимание возможностей и условий кредитования.",
    boundary: "Решение об одобрении принимает банк.",
    action: "Подробнее об ипотеке",
    href: "/mortgage",
    icon: "mortgage",
  },
  {
    id: "service-check",
    title: "Проверка недвижимости",
    text: "Проверю доступные документы, характеристики объекта и существенные условия покупки до передачи денег.",
    result: "Понимание выявленных рисков до сделки.",
    action: "Подробнее о проверке недвижимости",
    href: "/property-check",
    icon: "check",
  },
  {
    id: "service-visit",
    title: "Выездная проверка",
    text: "Посещу объект, осмотрю его состояние и окружение. Подготовлю фото- и видеоотчёт.",
    result: "Представление об объекте без личного присутствия.",
    boundary:
      "Это визуальный осмотр, а не техническое обследование. Возможность выезда, сроки и стоимость проверки согласуем заранее с учётом расположения объекта.",
    action: "Обсудить выездную проверку",
    href: publicProfile.contactsHref,
    icon: "visit",
  },
  {
    id: "service-legal",
    title: "Юридическое сопровождение",
    text: "Помогу разобраться в документах, обязательствах сторон и условиях договора.",
    result: "Понимание условий и последовательности сделки.",
    boundary: "Разбор документа не является юридическим заключением.",
    action: "Обсудить юридическое сопровождение",
    href: publicProfile.contactsHref,
    icon: "legal",
  },
  {
    id: "service-complex",
    title: "Сложные сделки",
    text: "Помогу разобраться с обременениями, альтернативными сделками и нестандартными обстоятельствами.",
    result: "Понятный план дальнейших действий.",
    action: "Подробнее о сложных сделках",
    href: "/expert-review",
    icon: "complex",
  },
  {
    id: "service-invest",
    title: "Инвестиционные проекты",
    text: "Оценка недвижимости и проектов развития. Проверка документов, экономики и возможных рисков.",
    result: "Обоснованное решение до вложения капитала.",
    boundary: "Доходность не обещается.",
    action: "Подробнее об инвестиционных проектах",
    href: "/investments",
    icon: "invest",
  },
] as const;

function LineIcon({ name }: { name: string }) {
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
    buy: (
      <>
        <path d="M4 10.5 12 4l8 6.5" />
        <path d="M6 9.5V20h12V9.5" />
        <path d="M10 20v-6h4v6" />
      </>
    ),
    found: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="m20 20-4.2-4.2" />
      </>
    ),
    mortgage: (
      <>
        <path d="M4 10h16" />
        <path d="M6 10v9M10 10v9M14 10v9M18 10v9" />
        <path d="M3 19h18" />
        <path d="M12 3 4 10h16L12 3Z" />
      </>
    ),
    check: (
      <>
        <path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
        <path d="M14 3.5V8h4" />
        <path d="m8.5 13.5 2.5 2.5 4.5-5" />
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
        <path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
        <path d="M14 3.5V8h4" />
        <path d="M8.5 12.5h7M8.5 16h5" />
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
        <path d="M7 19.5V11M12 19.5V7M17 19.5v-5" />
        <path d="m5 8.5 5-3.5 4 3 5-4" />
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
          <h1 id="services-title">Недвижимость. Ипотека. Сделки.</h1>
          <p className="services-hero-accent">
            Ваши интересы — на каждом этапе.
          </p>
          <div className="services-hero-text">
            <p>
              Покупаете недвижимость, оформляете ипотеку или столкнулись со
              сложной сделкой?
            </p>
            <p>
              Помогу разобраться в условиях, оценить риски и принять
              обоснованное решение.
            </p>
          </div>
        </div>
        <div className="services-hero-action">
          <Link
            className="button button-primary services-cta"
            href={publicProfile.contactsHref}
          >
            Обсудить мою ситуацию
          </Link>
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
          <p>{publicProfile.experience}.</p>
          <p>{publicProfile.education}.</p>
        </div>
      </section>

      <section
        className="services-band services-band-light"
        aria-labelledby="services-situations"
      >
        <div className="services-wrap">
          <h2 id="services-situations">С какой ситуацией вы столкнулись?</h2>
          <ul className="services-situation-grid">
            {situations.map((situation) => (
              <li key={situation.href}>
                <a className="services-situation" href={situation.href}>
                  <LineIcon name={situation.icon} />
                  <h3>{situation.title}</h3>
                  <p>{situation.text}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="services-band services-band-navy"
        id="directions"
        aria-labelledby="services-directions"
      >
        <div className="services-wrap">
          <h2 id="services-directions">Направления недвижимости</h2>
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
                  <div className="services-property-body">
                    <h3>{direction.title}</h3>
                    {direction.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <p className="services-card-action">
                      <Link
                        className="services-card-link"
                        href={direction.href}
                      >
                        {direction.action}
                      </Link>
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="services-band services-band-light"
        aria-labelledby="services-professional"
      >
        <div className="services-wrap">
          <h2 id="services-professional">Профессиональные услуги</h2>
          <ul className="services-offer-grid">
            {professionalServices.map((service) => (
              <li key={service.id}>
                <article className="services-offer-card" id={service.id}>
                  <LineIcon name={service.icon} />
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <p className="services-result">
                    <span>Результат: </span>
                    {service.result}
                  </p>
                  {"boundary" in service ? <p>{service.boundary}</p> : null}
                  <p className="services-card-action">
                    <Link className="services-card-link" href={service.href}>
                      {service.action}
                    </Link>
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="services-band services-band-navy"
        aria-labelledby="services-experience"
      >
        <div className="services-wrap services-experience">
          <h2 id="services-experience">Мой опыт — в интересах вашей сделки</h2>
          <p>
            За 15 лет работы с недвижимостью я научилась видеть больше, чем
            показывает объявление.
          </p>
          <p>
            За привлекательной ценой могут скрываться сложные условия покупки.
            За красивой презентацией — особенности, которые повлияют на вашу
            повседневную жизнь.
          </p>
          <p>
            Высшее юридическое образование помогает мне оценивать не только
            недвижимость, но и обстоятельства сделки.
          </p>
          <p>
            Я объясню, на что стоит обратить внимание. Какие вопросы задать
            продавцу или застройщику. Что необходимо проверить до передачи
            денег.
          </p>
          <p>Моя задача — помочь вам принять обоснованное решение.</p>
        </div>
      </section>

      <section
        className="services-band services-band-deep"
        aria-labelledby="services-start"
      >
        <div className="services-wrap services-close">
          <h2 id="services-start">Расскажите, какая задача перед вами стоит</h2>
          <p>Необязательно заранее знать, какая именно услуга вам нужна.</p>
          <p>
            Планируете покупку? Уже выбрали объект? Нужна помощь с ипотекой или
            документами?
          </p>
          <p>
            Начнём с вашей ситуации. Определим необходимые действия, объём
            работы, сроки и стоимость.
          </p>
          <Link
            className="button button-primary services-cta"
            href={publicProfile.contactsHref}
          >
            Обсудить мою ситуацию
          </Link>
          <DirectionContacts />
        </div>
      </section>

      <CommunitySubscribe />
    </div>
  );
}
