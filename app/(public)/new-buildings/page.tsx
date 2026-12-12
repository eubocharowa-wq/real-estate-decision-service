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
  title: "Новостройки — Основание",
  description:
    "Елена Бочарова помогает сравнить жилые комплексы, планировки и условия покупки до брони. Тула и Тульская область — первый регион, с которого начинается разбор. Покупку в другом регионе тоже можно обсудить.",
  robots: commercialRobots,
};

const situations = [
  {
    title: "Покупаю первую квартиру",
    text: "Хочу разобраться в предложениях застройщиков и понять свои возможности.",
    href: "#for-life",
    icon: "home",
  },
  {
    title: "Выбираю квартиру для семьи",
    text: "Важны район, инфраструктура, удобная планировка и комфорт будущей жизни.",
    href: "#for-life",
    icon: "family",
  },
  {
    title: "Уже выбрал новостройку",
    text: "Хочу проверить свой выбор до бронирования и подписания договора.",
    href: "#chosen",
    icon: "check",
  },
  {
    title: "Сравниваю несколько жилых комплексов",
    text: "Хочу понять реальные отличия и обоснованность стоимости.",
    href: "#checks",
    icon: "compare",
  },
  {
    title: "Планирую покупку в ипотеку",
    text: "Хочу разобраться в условиях кредитования и будущей финансовой нагрузке.",
    href: "#mortgage-terms",
    icon: "mortgage",
  },
  {
    title: "Покупаю для инвестиций",
    text: "Хочу оценить ликвидность, спрос, расходы и возможные сценарии выхода.",
    href: "#for-invest",
    icon: "invest",
  },
] as const;

const checks = [
  {
    title: "Застройщик",
    text: "Опыт строительства, история реализации проектов, соблюдение сроков, доступные сведения о компании.",
    icon: "developer",
  },
  {
    title: "Жилой комплекс",
    text: "Технология строительства, инженерные решения, благоустройство, парковки, места общего пользования.",
    icon: "complex",
  },
  {
    title: "Район",
    text: "Транспортная доступность, школы, детские сады, медицинские учреждения, окружение и перспективы территории.",
    icon: "district",
  },
  {
    title: "Планировка квартиры",
    text: "Функциональность помещений, естественное освещение, расположение окон, возможности меблировки и хранения вещей.",
    icon: "plan",
  },
  {
    title: "Стоимость",
    text: "Цена квартиры, стоимость квадратного метра, отделка, дополнительные расходы и сравнение альтернативных предложений.",
    icon: "price",
  },
  {
    title: "Документы",
    text: "Проектная декларация, разрешительная документация, условия договора, сроки передачи квартиры и обязательства сторон.",
    icon: "docs",
  },
  {
    title: "Будущая ликвидность",
    text: "Востребованность планировки, особенности локации, конкурентные предложения и возможные сценарии дальнейшей продажи.",
    icon: "liquid",
  },
] as const;

const outcomes = [
  "Сравнение подходящих жилых комплексов.",
  "Понимание преимуществ и ограничений каждого варианта.",
  "Оценка планировки и соответствия потребностям семьи.",
  "Разбор стоимости и условий покупки.",
  "Перечень вопросов и документов для дополнительной проверки.",
  "Обоснованный вывод перед принятием решения.",
] as const;

const lifePoints = [
  "Удобство ежедневных маршрутов.",
  "Расположение комнат и функциональность планировки.",
  "Освещённость квартиры и расположение окон.",
  "Места для хранения вещей.",
  "Безопасность двора и доступность парковки.",
  "Инфраструктуру для детей и взрослых.",
  "Будущие расходы на содержание жилья.",
] as const;

const investPoints = [
  "Стоимость квартиры относительно конкурирующих предложений.",
  "Полную сумму вложений с учётом отделки и сопутствующих расходов.",
  "Потенциальный спрос на аренду.",
  "Конкуренцию после сдачи жилого комплекса.",
  "Ликвидность конкретной планировки.",
  "Возможные сроки и условия перепродажи.",
] as const;

const purchasePoints = [
  "Стоимость квартиры при разных условиях покупки.",
  "Первоначальный взнос.",
  "Ежемесячный платёж.",
  "Общие расходы.",
  "Существенные условия рассрочки.",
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
    home: (
      <>
        <path d="M4 10.5 12 4l8 6.5" />
        <path d="M6 9.5V20h12V9.5" />
      </>
    ),
    family: (
      <>
        <circle cx="8" cy="8" r="2" />
        <circle cx="16" cy="8" r="2" />
        <path d="M4.5 18c.6-2.2 2.2-3.2 3.5-3.2s2.9 1 3.5 3.2" />
        <path d="M12.5 18c.6-2.2 2.2-3.2 3.5-3.2s2.9 1 3.5 3.2" />
      </>
    ),
    check: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="m20 20-4.2-4.2" />
      </>
    ),
    compare: (
      <>
        <path d="M8 6h11M8 12h11M8 18h11" />
        <path d="M4 6h.01M4 12h.01M4 18h.01" />
      </>
    ),
    mortgage: (
      <>
        <path d="M4 10h16" />
        <path d="M6 10v9M10 10v9M14 10v9M18 10v9" />
        <path d="M3 19h18M12 3 4 10h16L12 3Z" />
      </>
    ),
    invest: (
      <>
        <path d="M4 19.5h16" />
        <path d="M7 19.5V11M12 19.5V7M17 19.5v-5" />
      </>
    ),
    developer: (
      <>
        <rect x="4" y="8" width="16" height="12" rx="1" />
        <path d="M8 8V5h8v3M9 20v-4h6v4" />
      </>
    ),
    complex: (
      <>
        <path d="M4 20V9l5-3v14M9 20V6l6-3v17M15 20V8l5 2v10" />
      </>
    ),
    district: (
      <>
        <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
        <circle cx="12" cy="11" r="2" />
      </>
    ),
    plan: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="1" />
        <path d="M4 10h16M10 10v10" />
      </>
    ),
    price: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 7h8" />
        <path d="M8 12h.01M12 12h.01M16 12h.01" />
        <path d="M8 16h.01M12 16h.01M16 16h.01" />
      </>
    ),
    docs: (
      <>
        <path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
        <path d="M14 3.5V8h4M8.5 12.5h7M8.5 16h5" />
      </>
    ),
    liquid: (
      <>
        <path d="M4 16c2-3 4-3 6 0s4 3 6 0 4-3 4 0" />
        <path d="M4 10c2-3 4-3 6 0s4 3 6 0 4-3 4 0" />
      </>
    ),
  };
  return (
    <svg className="buildings-icon" {...common}>
      {paths[name]}
    </svg>
  );
}

export default function NewBuildingsGuidePage() {
  return (
    <div className="buildings-page">
      <section className="buildings-hero" aria-labelledby="buildings-title">
        <div className="buildings-hero-copy">
          <h1 id="buildings-title">
            Новостройки. Выбор начинается не с квартиры.
          </h1>
          <p className="buildings-hero-accent">
            А с понимания того, как вы хотите жить.
          </p>
          <div className="buildings-hero-text">
            <p>
              Помогу сравнить жилые комплексы, районы, планировки и условия
              покупки.
            </p>
            <p>
              Покажу не только преимущества, но и особенности, которые важно
              знать до сделки.
            </p>
          </div>
        </div>
        <div className="buildings-hero-action">
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Помогите мне выбрать новостройку
          </Link>
          <a className="button button-secondary" href="#chosen">
            Я уже выбрал жилой комплекс
          </a>
        </div>
        <figure className="buildings-hero-portrait">
          <BrandImage
            src={brandAssets.experts.newBuildings}
            alt="Елена Бочарова"
            width={1086}
            height={1448}
            priority
          />
        </figure>
        <div className="buildings-facts">
          <p className="buildings-expert-name">{publicProfile.name}</p>
          <p>{publicProfile.experience}.</p>
          <p>{publicProfile.education}.</p>
        </div>
      </section>

      <section
        className="buildings-band buildings-band-light"
        aria-labelledby="buildings-tasks"
      >
        <div className="buildings-wrap">
          <h2 id="buildings-tasks">С какой задачей вы пришли?</h2>
          <ul className="buildings-situation-grid">
            {situations.map((situation) => (
              <li key={situation.title}>
                <a className="buildings-situation" href={situation.href}>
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
        className="buildings-band buildings-band-navy"
        id="checks"
        aria-labelledby="buildings-checks"
      >
        <div className="buildings-wrap">
          <h2 id="buildings-checks">Что важно проверить до покупки</h2>
          <p className="buildings-lead">
            Я работаю на стороне покупателя, а не отдела продаж застройщика.
            Сведения из документов отделяю от рекламных заявлений. Разбор не
            заменяет техническое обследование здания и не является гарантией
            юридической безопасности.
          </p>
          <ul className="buildings-check-grid">
            {checks.map((item) => (
              <li key={item.title}>
                <article className="buildings-check">
                  <LineIcon name={item.icon} />
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="buildings-band buildings-band-light"
        id="for-life"
        aria-labelledby="buildings-life"
      >
        <div className="buildings-wrap buildings-split">
          <figure className="buildings-photo">
            <BrandImage
              src={brandAssets.newBuildings}
              alt="Пешеходная дорожка в зелёном дворе возле входа в жилой дом. Это не конкретный объект продажи"
              width={1600}
              height={1200}
              loading="eager"
            />
            <figcaption>{illustrationCaption}</figcaption>
          </figure>
          <div>
            <h2 id="buildings-life">Квартира для жизни</h2>
            <p>
              Квартира должна соответствовать вашему образу жизни, а не только
              бюджету.
            </p>
            <p>
              При выборе я обращаю внимание на детали, которые становятся
              особенно важными после переезда:
            </p>
            <ul className="buildings-points">
              {lifePoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Важно понимать, насколько удобно вам будет жить здесь через
              несколько лет.
            </p>
          </div>
        </div>
      </section>

      <section
        className="buildings-band buildings-band-deep"
        id="for-invest"
        aria-labelledby="buildings-invest"
      >
        <div className="buildings-wrap">
          <h2 id="buildings-invest">Квартира для инвестиций</h2>
          <div className="buildings-invest-panel">
            <p>
              Низкая цена на этапе строительства ещё не делает квартиру
              выгодной инвестицией.
            </p>
            <p>Перед покупкой важно оценить:</p>
            <ul className="buildings-invest-list">
              {investPoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="buildings-invest-note">
              Сравниваю возможные сценарии и риски. Расчёты не являются
              гарантией будущей доходности.
            </p>
          </div>
        </div>
      </section>

      <section
        className="buildings-band buildings-band-light"
        aria-labelledby="buildings-region"
      >
        <div className="buildings-wrap buildings-prose buildings-region">
          <h2 id="buildings-region">
            Новостройки Тулы и Тульской области
          </h2>
          <p>
            Изучаю жилые комплексы, районы, предложения застройщиков и условия
            покупки недвижимости в Туле и Тульской области.
          </p>
          <p>
            Помогу сравнить интересующие вас варианты и разобраться в
            особенностях конкретного жилого комплекса.
          </p>
          <p>
            Рассматриваете покупку в другом регионе? Обсудим вашу задачу.
          </p>
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Обсудить новостройку в вашем городе
          </Link>
        </div>
      </section>

      <section
        className="buildings-band buildings-band-navy"
        aria-labelledby="buildings-result"
      >
        <div className="buildings-wrap">
          <h2 id="buildings-result">Что получает покупатель</h2>
          <ol className="buildings-outcomes">
            {outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="buildings-band buildings-band-deep"
        id="chosen"
        aria-labelledby="buildings-chosen"
      >
        <div className="buildings-wrap buildings-split buildings-chosen">
          <div className="buildings-prose">
            <h2 id="buildings-chosen">
              Прежде чем бронировать квартиру, проверьте свой выбор.
            </h2>
            <p>
              Пришлите название жилого комплекса, планировку или ссылку на
              предложение застройщика.
            </p>
            <p>
              Помогу разобраться в характеристиках квартиры, стоимости и
              существенных условиях покупки.
            </p>
            <p>Объём, срок и стоимость согласуем до начала работы.</p>
            <Link
              className="button button-primary"
              href={publicProfile.contactsHref}
            >
              Обсудить выбранную квартиру
            </Link>
          </div>
          <DirectionContacts />
        </div>
      </section>

      <section
        className="buildings-band buildings-band-light"
        id="mortgage-terms"
        aria-labelledby="buildings-mortgage"
      >
        <div className="buildings-wrap buildings-split buildings-mortgage">
          <div className="buildings-prose">
            <h2 id="buildings-mortgage">Ипотека и условия покупки</h2>
            <p>
              Сравню, как меняется покупка при разных условиях. Условия
              кредитования зависят от программы банка и параметров покупки.
              Решение об одобрении принимает банк.
            </p>
            <Link className="buildings-card-link" href="/mortgage">
              Подробнее об ипотеке
            </Link>
          </div>
          <ul className="buildings-points">
            {purchasePoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <CommunitySubscribe
        title="Разбираемся в новостройках вместе"
        text="Обзоры жилых комплексов, сравнение планировок, особенности районов и изменения условий покупки."
        titleId="buildings-subscribe"
      />
    </div>
  );
}
