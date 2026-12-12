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
  title: "Вторичное жильё — Основание",
  description:
    "Елена Бочарова помогает выбрать квартиру на вторичном рынке, оценить стоимость, разобраться в документах и условиях сделки до задатка. Это не каталог объявлений.",
  robots: commercialRobots,
};

const situations = [
  {
    title: "Покупаю квартиру",
    text: "Хочу найти жильё, которое соответствует моим потребностям и финансовым возможностям.",
    href: "#for-life",
    icon: "buy",
  },
  {
    title: "Уже нашёл квартиру",
    text: "Хочу проверить объект, документы и условия до внесения задатка.",
    href: "#chosen",
    icon: "found",
  },
  {
    title: "Сравниваю несколько квартир",
    text: "Хочу понять реальные отличия и обоснованность стоимости.",
    href: "#checks",
    icon: "compare",
  },
  {
    title: "Продаю свою квартиру",
    text: "Хочу определить рыночную стоимость и грамотно организовать продажу.",
    href: "#selling",
    icon: "sell",
  },
  {
    title: "Продаю одну квартиру и покупаю другую",
    text: "Необходимо согласовать сроки, расчёты и последовательность сделок.",
    href: "#linked",
    icon: "exchange",
  },
  {
    title: "Покупаю квартиру в ипотеку",
    text: "Хочу понимать финансовую нагрузку и требования банка к объекту.",
    href: "#mortgage-terms",
    icon: "mortgage",
  },
] as const;

const checks = [
  {
    title: "Рыночная стоимость",
    text: "Сравнение с аналогичными предложениями. Оценка состояния, расположения и факторов, влияющих на цену.",
    icon: "price",
  },
  {
    title: "Дом",
    text: "Год постройки, конструктивные особенности, состояние общих помещений и доступные сведения об инженерных системах.",
    icon: "building",
  },
  {
    title: "Квартира",
    text: "Планировка, освещённость, состояние отделки, расположение комнат и видимые недостатки.",
    icon: "plan",
  },
  {
    title: "Район и окружение",
    text: "Транспорт, инфраструктура, парковки, состояние двора и удобство ежедневных маршрутов.",
    icon: "district",
  },
  {
    title: "История собственности",
    text: "Основания приобретения, предыдущие переходы права и обстоятельства, требующие дополнительной проверки.",
    icon: "history",
  },
  {
    title: "Права и ограничения",
    text: "Обременения, права третьих лиц, полномочия продавца и другие существенные обстоятельства.",
    icon: "rights",
  },
  {
    title: "Перепланировка",
    text: "Соответствие фактической планировки имеющимся документам. Возможные ограничения при дальнейшей продаже и ипотеке.",
    icon: "replan",
  },
  {
    title: "Условия сделки",
    text: "Порядок расчётов, сроки освобождения квартиры, передача имущества и обязательства сторон.",
    icon: "deal",
  },
] as const;

const lifePoints = [
  "функциональность планировки;",
  "естественное освещение;",
  "расположение окон;",
  "места для хранения;",
  "состояние подъезда и дома;",
  "уровень шума и окружающую инфраструктуру;",
  "возможные расходы после покупки.",
] as const;

const salePoints = [
  "анализ рыночных предложений;",
  "определение ценовой стратегии;",
  "подготовка информации об объекте;",
  "проверка готовности документов;",
  "организация переговоров;",
  "согласование условий и сроков сделки.",
] as const;

const outcomes = [
  "Сравнение подходящих вариантов.",
  "Понимание рыночной стоимости объекта.",
  "Оценка преимуществ и ограничений квартиры.",
  "Перечень существенных вопросов по документам.",
  "Разбор условий покупки или продажи.",
  "Понимание дальнейших действий.",
] as const;

const mortgagePoints = [
  "Первоначальный взнос.",
  "Ежемесячный платёж.",
  "Стоимость кредитования.",
  "Требования банка к недвижимости.",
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
    buy: (
      <>
        <path d="M4 10.5 12 4l8 6.5" />
        <path d="M6 9.5V20h12V9.5" />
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
    sell: (
      <>
        <path d="M4 12h10" />
        <path d="m11 8 4 4-4 4" />
        <path d="M18 5v14" />
      </>
    ),
    exchange: (
      <>
        <path d="M7 7h11l-3-3" />
        <path d="M17 17H6l3 3" />
      </>
    ),
    mortgage: (
      <>
        <path d="M4 10h16" />
        <path d="M6 10v9M10 10v9M14 10v9M18 10v9" />
        <path d="M3 19h18M12 3 4 10h16L12 3Z" />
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
    building: (
      <>
        <path d="M4 20V9l5-3v14M9 20V6l6-3v17M15 20V8l5 2v10" />
      </>
    ),
    plan: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="1" />
        <path d="M4 10h16M10 10v10" />
      </>
    ),
    district: (
      <>
        <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
        <circle cx="12" cy="11" r="2" />
      </>
    ),
    history: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </>
    ),
    rights: (
      <>
        <path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
        <path d="M14 3.5V8h4M9 13.5h6M9 17h4" />
      </>
    ),
    replan: (
      <>
        <rect x="4" y="4" width="12" height="12" rx="1" />
        <path d="M8 8h8v8M16 16l4 4" />
      </>
    ),
    deal: (
      <>
        <path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
        <path d="M9 13h6M9 16h4" />
      </>
    ),
  };
  return (
    <svg className="secondary-icon" {...common}>
      {paths[name]}
    </svg>
  );
}

export default function SecondaryHousingPage() {
  return (
    <div className="secondary-page">
      <section className="secondary-hero" aria-labelledby="secondary-title">
        <div className="secondary-hero-copy">
          <h1 id="secondary-title">
            Вторичное жильё. Важно знать, что именно вы покупаете.
          </h1>
          <div className="secondary-hero-text">
            <p>
              Помогу выбрать квартиру, оценить её стоимость, разобраться в
              документах и условиях сделки.
            </p>
            <p>
              Квартира на вторичном рынке — это не только площадь, ремонт и
              расположение. Важно понимать состояние жилья, историю
              собственности и обстоятельства продажи.
            </p>
          </div>
        </div>
        <div className="secondary-hero-action">
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Помогите мне выбрать квартиру
          </Link>
          <a className="button button-secondary" href="#chosen">
            Я уже нашёл квартиру
          </a>
        </div>
        <figure className="secondary-hero-portrait">
          <BrandImage
            src={brandAssets.portrait}
            alt="Елена Бочарова"
            width={1200}
            height={1500}
            priority
          />
        </figure>
        <div className="secondary-facts">
          <p className="secondary-expert-name">{publicProfile.name}</p>
          <p>{publicProfile.experience}.</p>
          <p>{publicProfile.education}.</p>
        </div>
      </section>

      <section
        className="secondary-band secondary-band-light"
        aria-labelledby="secondary-tasks"
      >
        <div className="secondary-wrap">
          <h2 id="secondary-tasks">С какой задачей вы пришли?</h2>
          <ul className="secondary-situation-grid">
            {situations.map((situation) => (
              <li key={situation.title}>
                <a className="secondary-situation" href={situation.href}>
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
        className="secondary-band secondary-band-navy"
        id="checks"
        aria-labelledby="secondary-checks"
      >
        <div className="secondary-wrap">
          <h2 id="secondary-checks">Что важно проверить перед покупкой</h2>
          <p className="secondary-lead">
            Разбор не является гарантией абсолютной юридической безопасности.
            Визуальный осмотр не заменяет техническое обследование.
          </p>
          <ul className="secondary-check-grid">
            {checks.map((item) => (
              <li key={item.title}>
                <article className="secondary-check">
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
        className="secondary-band secondary-band-light"
        id="for-life"
        aria-labelledby="secondary-life"
      >
        <div className="secondary-wrap secondary-split">
          <figure className="secondary-photo">
            <BrandImage
              src={brandAssets.property.secondaryInterior}
              alt="Светлая обжитая гостиная с книжной полкой и креслом. Это не объявление конкретной квартиры"
              width={1200}
              height={900}
              loading="eager"
            />
            <figcaption>{illustrationCaption}</figcaption>
          </figure>
          <div>
            <h2 id="secondary-life">Квартира, в которой предстоит жить</h2>
            <p>
              Красивый ремонт может повлиять на первое впечатление. Но удобство
              квартиры определяется гораздо большим количеством факторов.
            </p>
            <p>При выборе обращаю внимание на:</p>
            <ul className="secondary-points">
              {lifePoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Важно понимать, насколько квартира подходит вашей жизни и сколько
              потребует дополнительных вложений.
            </p>
          </div>
        </div>
      </section>

      <section
        className="secondary-band secondary-band-deep"
        id="selling"
        aria-labelledby="secondary-sale"
      >
        <div className="secondary-wrap">
          <h2 id="secondary-sale">
            Продать квартиру — значит правильно организовать весь процесс.
          </h2>
          <div className="secondary-panel">
            <p>
              Стоимость квартиры должна учитывать не только ожидания
              собственника, но и реальные условия рынка.
            </p>
            <p>
              Помогу разобраться в конкурентных предложениях, определить
              обоснованный диапазон стоимости и подготовить квартиру к продаже.
            </p>
            <ul className="secondary-sale-list">
              {salePoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Срок продажи и цена не гарантируются.
            </p>
            <Link
              className="button button-primary"
              href={publicProfile.contactsHref}
            >
              Обсудить продажу квартиры
            </Link>
          </div>
        </div>
      </section>

      <section
        className="secondary-band secondary-band-light"
        id="linked"
        aria-labelledby="secondary-linked"
      >
        <div className="secondary-wrap secondary-prose">
          <h2 id="secondary-linked">
            Продать одну квартиру и купить другую
          </h2>
          <p>
            Когда продажа одной квартиры связана с покупкой другой, важно
            заранее согласовать последовательность действий.
          </p>
          <p>
            Необходимо учитывать сроки, доступные средства, ипотечные
            обязательства, порядок расчётов и передачу обеих квартир.
          </p>
          <p>
            Помогу выстроить последовательность сделки и разобраться в
            обстоятельствах, которые требуют дополнительного внимания.
          </p>
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Обсудить мою ситуацию
          </Link>
        </div>
      </section>

      <section
        className="secondary-band secondary-band-navy"
        aria-labelledby="secondary-result"
      >
        <div className="secondary-wrap">
          <h2 id="secondary-result">Что вы получаете</h2>
          <ol className="secondary-outcomes">
            {outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="secondary-band secondary-band-deep"
        id="chosen"
        aria-labelledby="secondary-chosen"
      >
        <div className="secondary-wrap secondary-split secondary-chosen">
          <div className="secondary-prose">
            <h2 id="secondary-chosen">
              Прежде чем вносить задаток, проверьте свой выбор.
            </h2>
            <p>
              Пришлите ссылку на объявление, адрес или основные сведения о
              квартире.
            </p>
            <p>
              Помогу разобраться в стоимости, характеристиках объекта и
              обстоятельствах сделки.
            </p>
            <p>Объём, срок и стоимость работы согласуем заранее.</p>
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
        className="secondary-band secondary-band-light"
        id="mortgage-terms"
        aria-labelledby="secondary-mortgage"
      >
        <div className="secondary-wrap secondary-split secondary-mortgage">
          <div className="secondary-prose">
            <h2 id="secondary-mortgage">Ипотека на вторичное жильё</h2>
            <p>
              Условия кредитования зависят от программы банка и параметров
              покупки. Решение об одобрении принимает банк.
            </p>
            <Link className="secondary-card-link" href="/mortgage">
              Подробнее об ипотеке
            </Link>
          </div>
          <ul className="secondary-points">
            {mortgagePoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <CommunitySubscribe
        title="Разбираемся в недвижимости вместе"
        text="Разборы квартир, особенности покупки и продажи, документы, ипотека и практические рекомендации."
        titleId="secondary-subscribe"
      />
    </div>
  );
}
