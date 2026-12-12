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
  title: "Дома — Основание",
  description:
    "Елена Бочарова помогает выбрать загородный дом, разобраться в характеристиках, документах и условиях покупки или строительства. Тула и Тульская область — первый регион работы. Это не каталог объявлений.",
  robots: commercialRobots,
};

const situations = [
  {
    title: "Ищу дом для постоянного проживания",
    text: "Хочу найти комфортный дом с подходящими коммуникациями и инфраструктурой.",
    href: "#for-life",
    icon: "live",
  },
  {
    title: "Выбираю загородный дом для отдыха",
    text: "Важно понимать особенности расположения, обслуживания и сезонного проживания.",
    href: "#for-life",
    icon: "rest",
  },
  {
    title: "Уже нашёл дом",
    text: "Хочу разобраться в характеристиках объекта, документах и возможных рисках до задатка.",
    href: "#chosen",
    icon: "found",
  },
  {
    title: "Сравниваю несколько домов",
    text: "Хочу понять различия в качестве строительства, стоимости и условиях проживания.",
    href: "#checks",
    icon: "compare",
  },
  {
    title: "Рассматриваю строительство дома",
    text: "Хочу разобраться в предложениях строительных компаний, комплектации и составе стоимости.",
    href: "#construction",
    icon: "build",
  },
  {
    title: "Покупаю дом в ипотеку",
    text: "Необходимо учитывать финансовую нагрузку и требования банка к недвижимости.",
    href: "#mortgage-terms",
    icon: "mortgage",
  },
] as const;

const checks = [
  {
    title: "Конструктивные особенности",
    text: "Доступные сведения о фундаменте, стенах, перекрытиях и кровле.",
    icon: "structure",
  },
  {
    title: "Состояние дома",
    text: "Видимые недостатки, следы протечек, трещины и признаки повышенной влажности.",
    icon: "condition",
  },
  {
    title: "Инженерные коммуникации",
    text: "Электроснабжение, отопление, водоснабжение, канализация и газоснабжение.",
    icon: "utilities",
  },
  {
    title: "Теплоизоляция и вентиляция",
    text: "Особенности утепления, воздухообмена и возможные эксплуатационные расходы.",
    icon: "heat",
  },
  {
    title: "Земельный участок",
    text: "Площадь, границы, рельеф, разрешённое использование и доступные сведения об ограничениях.",
    icon: "land",
  },
  {
    title: "Расположение дома",
    text: "Транспортная доступность, дороги, инфраструктура и окружающая застройка.",
    icon: "place",
  },
  {
    title: "Документы",
    text: "Права на дом и участок, регистрация объектов и соответствие имеющимся документам.",
    icon: "documents",
  },
  {
    title: "Ограничения и обременения",
    text: "Обстоятельства, которые могут повлиять на покупку и дальнейшее использование недвижимости.",
    icon: "limits",
  },
  {
    title: "Рыночная стоимость",
    text: "Сравнение с аналогичными предложениями с учётом характеристик дома и земли.",
    icon: "price",
  },
  {
    title: "Будущие расходы",
    text: "Содержание дома, обслуживание коммуникаций, ремонт и благоустройство территории.",
    icon: "costs",
  },
] as const;

const lifePoints = [
  "удобство планировки;",
  "естественное освещение;",
  "возможности хранения;",
  "отопление и водоснабжение;",
  "доступность дорог зимой;",
  "качество мобильной связи и интернета;",
  "расстояние до школ, магазинов и медицинских учреждений;",
  "расходы на содержание дома и участка.",
] as const;

const constructionPoints = [
  "характеристики земельного участка;",
  "проект и технология строительства;",
  "состав комплектации;",
  "материалы;",
  "инженерные коммуникации;",
  "стоимость дополнительных работ;",
  "сроки и этапы строительства;",
  "условия договора и порядок расчётов.",
] as const;

const outcomes = [
  "Сравнение подходящих вариантов.",
  "Понимание характеристик дома и участка.",
  "Оценка обоснованности стоимости.",
  "Перечень вопросов по документам и состоянию объекта.",
  "Понимание дополнительных расходов.",
  "Рекомендации по дальнейшим действиям.",
] as const;

const mortgagePoints = [
  "Первоначальный взнос.",
  "Ежемесячный платёж.",
  "Требования банка к дому и земельному участку.",
  "Требования к строительному подрядчику.",
  "Дополнительные расходы.",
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
    live: (
      <>
        <path d="M4 10.5 12 4l8 6.5" />
        <path d="M6 9.5V20h12V9.5" />
      </>
    ),
    rest: (
      <>
        <path d="M4 18h16" />
        <path d="M6 18V9l6-4 6 4v9" />
        <path d="M10 18v-4h4v4" />
      </>
    ),
    found: (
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
    build: (
      <>
        <path d="M4 20h16" />
        <path d="M6 20V8l6-3 6 3v12" />
        <path d="M9 20v-4h6v4" />
      </>
    ),
    mortgage: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 7h8" />
        <path d="M8 12h.01M12 12h.01M16 12h.01" />
        <path d="M8 16h.01M12 16h.01M16 16h.01" />
      </>
    ),
    structure: (
      <>
        <path d="M4 20V9l8-5 8 5v11" />
        <path d="M9 20v-6h6v6" />
      </>
    ),
    condition: (
      <>
        <path d="M12 3 4 7v6c0 4.2 3.2 6.8 8 8 4.8-1.2 8-3.8 8-8V7l-8-4Z" />
        <path d="M12 8v4" />
        <path d="M12 16h.01" />
      </>
    ),
    utilities: (
      <>
        <path d="M13 3 6 13h5l-1 8 8-12h-5l0-6Z" />
      </>
    ),
    heat: (
      <>
        <path d="M12 20a5 5 0 0 0 2-9c0-3-2-5-2-8-2 3-4 5-4 8a5 5 0 0 0 4 9Z" />
      </>
    ),
    land: (
      <>
        <path d="M3 18h18" />
        <path d="M5 18c2-4 4-6 7-6s5 2 7 6" />
        <path d="M12 12V6" />
      </>
    ),
    place: (
      <>
        <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
        <circle cx="12" cy="11" r="2" />
      </>
    ),
    documents: (
      <>
        <path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
        <path d="M14 3.5V8h4M9 13h6M9 17h4" />
      </>
    ),
    limits: (
      <>
        <rect x="5" y="11" width="14" height="9" rx="1" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </>
    ),
    price: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 8h8M8 12h5M8 16h6" />
      </>
    ),
    costs: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16" />
      </>
    ),
  };
  return (
    <svg className="houses-icon" {...common}>
      {paths[name]}
    </svg>
  );
}

export default function HousesPage() {
  return (
    <div className="houses-page">
      <section className="houses-hero" aria-labelledby="houses-title">
        <div className="houses-hero-copy">
          <h1 id="houses-title">
            Загородный дом. Важно понимать, что стоит за красивым фасадом.
          </h1>
          <div className="houses-hero-text">
            <p>
              Помогу выбрать дом, оценить его характеристики, разобраться в
              документах и условиях покупки.
            </p>
            <p>
              При покупке дома важно учитывать не только площадь и расположение.
              Значение имеют качество строительства, инженерные коммуникации,
              земельный участок и будущие расходы.
            </p>
          </div>
        </div>
        <div className="houses-hero-action">
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Помогите мне выбрать дом
          </Link>
          <a className="button button-secondary" href="#chosen">
            Я уже нашёл дом
          </a>
        </div>
        <figure className="houses-hero-portrait">
          <BrandImage
            src={brandAssets.portrait}
            alt="Елена Бочарова"
            width={1200}
            height={1500}
            priority
          />
        </figure>
        <div className="houses-facts">
          <p className="houses-expert-name">{publicProfile.name}</p>
          <p>{publicProfile.experience}.</p>
          <p>{publicProfile.education}.</p>
        </div>
      </section>

      <section
        className="houses-band houses-band-light"
        aria-labelledby="houses-tasks"
      >
        <div className="houses-wrap">
          <h2 id="houses-tasks">С какой задачей вы пришли?</h2>
          <ul className="houses-situation-grid">
            {situations.map((situation) => (
              <li key={situation.title}>
                <a className="houses-situation" href={situation.href}>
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
        className="houses-band houses-band-navy"
        id="checks"
        aria-labelledby="houses-checks"
      >
        <div className="houses-wrap">
          <h2 id="houses-checks">Что важно проверить перед покупкой дома</h2>
          <p className="houses-lead">
            Визуальный осмотр не заменяет профессионального строительного
            обследования. При необходимости рекомендуется привлечение
            профильного специалиста.
          </p>
          <ul className="houses-check-grid">
            {checks.map((item) => (
              <li key={item.title}>
                <article className="houses-check">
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
        className="houses-band houses-band-light"
        id="for-life"
        aria-labelledby="houses-life"
      >
        <div className="houses-wrap houses-split">
          <figure className="houses-photo">
            <BrandImage
              src={brandAssets.property.houses}
              alt="Загородный кирпичный дом с крытой террасой и садом. Это не конкретный объект продажи"
              width={1200}
              height={900}
              loading="eager"
            />
            <figcaption>{illustrationCaption}</figcaption>
          </figure>
          <div>
            <h2 id="houses-life">
              Комфорт загородной жизни складывается из деталей.
            </h2>
            <p>
              Дом может понравиться с первого взгляда. Однако ежедневная жизнь
              зависит от множества обстоятельств.
            </p>
            <p>При выборе обращаю внимание на:</p>
            <ul className="houses-points">
              {lifePoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Важно заранее понимать, насколько дом соответствует вашему образу
              жизни.
            </p>
          </div>
        </div>
      </section>

      <section
        className="houses-band houses-band-deep"
        id="construction"
        aria-labelledby="houses-construction"
      >
        <div className="houses-wrap houses-split">
          <figure className="houses-photo">
            <BrandImage
              src={brandAssets.property.houseConstruction}
              alt="Кирпичный дом на этапе монтажа стропильной системы. Это не конкретный объект продажи"
              width={1200}
              height={900}
              loading="eager"
            />
            <figcaption>{illustrationCaption}</figcaption>
          </figure>
          <div className="houses-prose">
            <h2 id="houses-construction">
              Строительство дома начинается с понимания полной стоимости.
            </h2>
            <p>
              Предложения строительных компаний могут значительно отличаться по
              составу работ и комплектации.
            </p>
            <p>
              Помогу разобраться в условиях договора, характеристиках проекта и
              дополнительных расходах.
            </p>
            <ul className="houses-sale-list">
              {constructionPoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Разбор касается условий договора и состава стоимости. Технический
              надзор и инженерные расчёты выполняет профильный специалист.
            </p>
            <Link
              className="button button-primary"
              href={publicProfile.contactsHref}
            >
              Обсудить строительство дома
            </Link>
          </div>
        </div>
      </section>

      <section
        className="houses-band houses-band-navy"
        aria-labelledby="houses-result"
      >
        <div className="houses-wrap">
          <h2 id="houses-result">Что вы получаете</h2>
          <ol className="houses-outcomes">
            {outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p className="houses-lead">
            Результаты зависят от согласованного объёма работы.
          </p>
        </div>
      </section>

      <section
        className="houses-band houses-band-deep"
        id="chosen"
        aria-labelledby="houses-chosen"
      >
        <div className="houses-wrap houses-split houses-chosen">
          <div className="houses-prose">
            <h2 id="houses-chosen">
              Прежде чем вносить задаток, разберитесь в своём выборе.
            </h2>
            <p>
              Пришлите ссылку на объявление, адрес или основные сведения о доме.
            </p>
            <p>
              Помогу определить, какие обстоятельства необходимо проверить перед
              покупкой.
            </p>
            <p>Объём, срок и стоимость работы согласуем заранее.</p>
            <Link
              className="button button-primary"
              href={publicProfile.contactsHref}
            >
              Обсудить выбранный дом
            </Link>
          </div>
          <DirectionContacts />
        </div>
      </section>

      <section
        className="houses-band houses-band-light"
        id="mortgage-terms"
        aria-labelledby="houses-mortgage"
      >
        <div className="houses-wrap houses-split houses-mortgage">
          <div className="houses-prose">
            <h2 id="houses-mortgage">
              Ипотека на покупку и строительство дома
            </h2>
            <p>
              Условия финансирования зависят от программы банка и параметров
              объекта. Решение об одобрении принимает банк.
            </p>
            <Link className="houses-card-link" href="/mortgage">
              Подробнее об ипотеке
            </Link>
          </div>
          <ul className="houses-points">
            {mortgagePoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="houses-band houses-band-navy"
        aria-labelledby="houses-region"
      >
        <div className="houses-wrap houses-prose">
          <h2 id="houses-region">Тула и Тульская область</h2>
          <p>
            Первый регион работы — Тула и Тульская область. Возможность
            сопровождения в других регионах обсуждается индивидуально.
          </p>
        </div>
      </section>

      <CommunitySubscribe
        title="Разбираемся в недвижимости вместе"
        text="Загородные дома, земельные участки, строительство, документы и практические рекомендации."
        titleId="houses-subscribe"
      />
    </div>
  );
}
