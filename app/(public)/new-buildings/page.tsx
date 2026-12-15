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
    "Елена Бочарова помогает оценить новостройку для жизни, аренды или перепродажи. Сравнение квартир, документов и стоимости до бронирования. Тула и другие регионы по запросу.",
  robots: commercialRobots,
};

const goals = [
  {
    title: "Для собственного проживания",
    text: "Смотрим, как планировка, двор и маршруты будут работать в повседневной жизни.",
    icon: "home",
  },
  {
    title: "Для сдачи в аренду",
    text: "Оцениваем спрос на такой формат, предложения рядом, подготовку и содержание квартиры.",
    icon: "invest",
  },
  {
    title: "С расчётом на будущую продажу",
    text: "Сравниваем цену покупки, востребованность планировки, сроки и издержки продажи.",
    icon: "compare",
  },
] as const;

const criteria = [
  {
    title: "Полный бюджет покупки",
    text: "К цене квартиры добавляем отделку и расходы, которые возникнут после передачи.",
    icon: "price",
  },
  {
    title: "Район под вашу задачу",
    text: "Оцениваем транспорт, окружение и спрос в зависимости от цели покупки.",
    icon: "district",
  },
  {
    title: "Сроки строительства и передачи",
    text: "Сверяем заявленный срок передачи с вашими планами и стадией проекта.",
    icon: "check",
  },
  {
    title: "Стоимость при разных способах оплаты",
    text: "Сравниваем покупку за свои средства, ипотеку и рассрочку с учётом общих затрат.",
    icon: "mortgage",
  },
] as const;

const checks = [
  {
    title: "Документы и история застройщика",
    text: "Изучаю разрешение на строительство, проектную декларацию, сроки и завершённые проекты.",
    icon: "developer",
  },
  {
    title: "Параметры конкретной квартиры",
    text: "Сверяю площадь, этаж, окна, отделку и планировку с задачей покупки.",
    icon: "plan",
  },
  {
    title: "Цена, платежи и условия договора",
    text: "Выясняю состав цены, порядок расчётов, срок передачи и обязательства сторон.",
    icon: "price",
  },
  {
    title: "Вопросы, требующие подтверждения",
    text: "Отделяю сведения из документов от заявлений, которые нужно уточнить у застройщика.",
    icon: "docs",
  },
] as const;

const outcomes = [
  "Какие квартиры подходят для вашей цели и где придётся идти на компромисс.",
  "Сколько потребуется на покупку с учётом отделки и способа оплаты.",
  "Что подтверждают документы и какие вопросы остались открытыми.",
  "Есть ли основания двигаться к бронированию или стоит продолжить поиск.",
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
            Покупка новостройки начинается с вашей цели
          </h1>
          <p className="buildings-hero-accent">
            Для жизни, аренды и будущей продажи подходят разные квартиры.
          </p>
          <div className="buildings-hero-text">
            <p>
              Сначала выясним, что вы ждёте от покупки. Затем определим бюджет,
              район, сроки и способ оплаты.
            </p>
            <p>
              Сравню подходящие квартиры и условия застройщиков. Покажу, что
              подтверждено документами и что ещё требует проверки.
            </p>
          </div>
        </div>
        <div className="buildings-hero-action">
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Обсудить выбор новостройки
          </Link>
          <a className="button button-secondary" href="#chosen">
            Квартира уже найдена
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
          <p className="buildings-hero-scope">
            В первую очередь — Тула и область. Другой регион обсудим отдельно.
          </p>
        </div>
      </section>

      <section
        className="buildings-band buildings-band-light"
        id="goals"
        aria-labelledby="buildings-goals"
      >
        <div className="buildings-wrap">
          <h2 id="buildings-goals">Цель покупки задаёт критерии выбора</h2>
          <p className="buildings-lead">
            Для жизни важна повседневная среда. Для аренды и будущей продажи —
            спрос, затраты и сроки. Если целей несколько, расставим приоритеты.
          </p>
          <ul className="buildings-situation-grid">
            {goals.map((goal) => (
              <li key={goal.title}>
                <article className="buildings-situation">
                  <LineIcon name={goal.icon} />
                  <h3>{goal.title}</h3>
                  <p>{goal.text}</p>
                </article>
              </li>
            ))}
          </ul>
          <p className="buildings-goal-note">
            Если у вас другая цель, сначала разберём её условия.
          </p>
        </div>
      </section>

      <section
        className="buildings-band buildings-band-navy"
        id="criteria"
        aria-labelledby="buildings-criteria"
      >
        <div className="buildings-wrap">
          <h2 id="buildings-criteria">
            Что определяет круг подходящих вариантов
          </h2>
          <p className="buildings-lead">
            Когда цель ясна, уточняем рамки покупки. Это помогает сравнивать
            квартиры, которые действительно подходят вам по условиям.
          </p>
          <ul className="buildings-criteria-grid">
            {criteria.map((item) => (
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
        id="checks"
        aria-labelledby="buildings-checks"
      >
        <div className="buildings-wrap buildings-check-layout">
          <div>
            <h2 id="buildings-checks">Что проверяю в конкретном предложении</h2>
            <p className="buildings-lead">
              Я представляю интересы покупателя. Сопоставляю документы, условия
              застройщика и ваши критерии.
            </p>
            <ul className="buildings-detail-grid">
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
            <p className="buildings-limit">
              Разбор не заменяет техническое обследование здания и отдельное
              юридическое заключение.
            </p>
          </div>
          <figure className="buildings-photo">
            <BrandImage
              src="/brand/mkt-11c/newbuild-checks.webp"
              alt="Строящийся дом рядом с готовым корпусом. Это не конкретный жилой комплекс"
              width={1200}
              height={900}
            />
            <figcaption>{illustrationCaption}</figcaption>
          </figure>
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
            <h2 id="buildings-life">
              Квартира для жизни: планировка, двор, маршруты
            </h2>
            <p>
              Смотрю планировку, естественный свет, двор и маршруты. Важно,
              насколько удобно будет пользоваться квартирой каждый день.
            </p>
            <p>
              Учитываю будущие расходы и изменения в составе семьи, если они
              важны для вашего решения.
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
          <div className="buildings-invest-layout">
            <div>
              <h2 id="buildings-invest">
                Аренда и перепродажа требуют разных расчётов
              </h2>
              <div className="buildings-invest-panel">
                <p>
                  Для аренды учитываю возможный спрос, конкуренцию и расходы до
                  сдачи квартиры. Для перепродажи — цену покупки, срок владения
                  и затраты при продаже.
                </p>
                <p className="buildings-invest-note">
                  Расчёты показывают возможные сценарии. Будущую доходность они
                  не гарантируют.
                </p>
                <Link className="buildings-card-link" href="/investments">
                  Как я работаю с инвестиционными задачами
                </Link>
              </div>
            </div>
            <figure className="buildings-photo buildings-invest-photo">
              <BrandImage
                src="/brand/mkt-11c/materials-newbuild-investment.webp"
                alt="Фасад современного жилого дома с озеленением. Это не конкретный объект продажи"
                width={1200}
                height={900}
              />
              <figcaption>{illustrationCaption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section
        className="buildings-band buildings-band-navy"
        aria-labelledby="buildings-result"
      >
        <div className="buildings-wrap">
          <h2 id="buildings-result">
            На чём будет основано решение о бронировании
          </h2>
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
              Нашли квартиру? Проверим условия до бронирования
            </h2>
            <p>
              Пришлите ссылку на предложение и планировку. Условия бронирования
              добавьте, если они уже есть.
            </p>
            <p>
              Сопоставлю этот вариант с вашей целью. Проверю условия покупки и
              вопросы, которые ещё не закрыты документами.
            </p>
            <p>Объём, срок и стоимость работы согласуем заранее.</p>
            <Link
              className="button button-primary"
              href={publicProfile.contactsHref}
            >
              Проверить выбранную квартиру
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
            <h2 id="buildings-mortgage">
              Как ипотека меняет стоимость покупки
            </h2>
            <p>
              Сравним первоначальный взнос, ежемесячный платёж и общие затраты.
              Условия зависят от банка, программы и квартиры. Решение об
              одобрении принимает банк.
            </p>
            <Link className="buildings-card-link" href="/mortgage">
              Подробнее об ипотеке
            </Link>
          </div>
          <p className="buildings-mortgage-note">
            Банковские условия оцениваем вместе с ценой квартиры и сроком её
            передачи.
          </p>
        </div>
      </section>

      <CommunitySubscribe
        title="Обзоры новостроек и условий покупки"
        text="В сообществах — обзоры жилых комплексов, планировок и изменений условий покупки."
        titleId="buildings-subscribe"
      />
    </div>
  );
}
