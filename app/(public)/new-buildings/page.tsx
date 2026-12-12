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
    "Новостройка для жизни, аренды или перепродажи: сначала цель и бюджет, затем сравнение квартир и условий. Елена Бочарова помогает проверить выбор до брони в Туле и других регионах.",
  robots: commercialRobots,
};

const goals = [
  {
    title: "Жить самим",
    text: "Смотрим планировку, ежедневные маршруты, среду и расходы после переезда.",
    icon: "home",
  },
  {
    title: "Сдавать в аренду",
    text: "Оцениваем возможный спрос, конкуренцию и полную сумму вложений.",
    icon: "invest",
  },
  {
    title: "Перепродать",
    text: "Сравниваем цену входа, ликвидность квартиры, расходы и условия выхода.",
    icon: "compare",
  },
] as const;

const criteria = [
  {
    title: "Бюджет",
    text: "Цена квартиры, отделка и расходы, которые появятся после покупки.",
    icon: "price",
  },
  {
    title: "Район",
    text: "Маршруты, окружение и то, что важно именно для вашей цели.",
    icon: "district",
  },
  {
    title: "Срок",
    text: "Когда нужна квартира и какой этап строительства вам подходит.",
    icon: "check",
  },
  {
    title: "Способ покупки",
    text: "Свои средства, ипотека или рассрочка меняют итоговую стоимость.",
    icon: "mortgage",
  },
] as const;

const checks = [
  {
    title: "Проект и застройщик",
    text: "Опубликованные документы, история проектов и заявленные сроки.",
    icon: "developer",
  },
  {
    title: "Квартира и планировка",
    text: "Площадь, свет, расположение комнат и пригодность под вашу задачу.",
    icon: "plan",
  },
  {
    title: "Цена и условия",
    text: "Полная стоимость, отделка, ипотека или рассрочка и обязательства сторон.",
    icon: "price",
  },
  {
    title: "Что пока неизвестно",
    text: "Отмечаю вопросы к застройщику и сведения, которые нужно подтвердить до брони.",
    icon: "docs",
  },
] as const;

const outcomes = [
  "Сравнение вариантов по вашей цели и подтверждённым сведениям.",
  "Картина расходов, преимуществ и ограничений.",
  "Список вопросов и документов, которые нужно уточнить до решения.",
  "Понятный следующий шаг: продолжать выбор, проверить детали или отказаться от варианта.",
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
            Сначала цель покупки. Потом — новостройка.
          </h1>
          <p className="buildings-hero-accent">
            Для жизни, аренды и перепродажи подходят разные квартиры.
          </p>
          <div className="buildings-hero-text">
            <p>
              Сначала разберём вашу задачу. Затем определим бюджет, район, сроки
              и способ покупки.
            </p>
            <p>
              Сравню варианты и покажу, что подтверждено документами, а что ещё
              нужно уточнить.
            </p>
          </div>
        </div>
        <div className="buildings-hero-action">
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Обсудить мою задачу
          </Link>
          <a className="button button-secondary" href="#chosen">
            Квартира уже выбрана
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
            Тула и Тульская область — первый регион. Другой город тоже обсудим.
          </p>
        </div>
      </section>

      <section
        className="buildings-band buildings-band-light"
        id="goals"
        aria-labelledby="buildings-goals"
      >
        <div className="buildings-wrap">
          <h2 id="buildings-goals">Для чего вы покупаете?</h2>
          <p className="buildings-lead">
            Цель определяет, какие квартиры сравнивать и какие вопросы задавать
            застройщику.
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
            Цели могут сочетаться. Если вашей задачи нет в списке, начнём с неё.
          </p>
        </div>
      </section>

      <section
        className="buildings-band buildings-band-navy"
        id="criteria"
        aria-labelledby="buildings-criteria"
      >
        <div className="buildings-wrap">
          <h2 id="buildings-criteria">Теперь — рамки выбора</h2>
          <p className="buildings-lead">
            После цели определим бюджет, район, срок и способ покупки. Так легче
            убрать неподходящие предложения до просмотра.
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
            <h2 id="buildings-checks">Что сравниваю в конкретных вариантах</h2>
            <p className="buildings-lead">
              Я представляю интересы покупателя. Сведения из документов отделяю
              от рекламных заявлений.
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
              Разбор не заменяет техническое обследование здания и не является
              гарантией юридической безопасности.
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
            <h2 id="buildings-life">Если покупаете для жизни</h2>
            <p>
              Планировка и район должны выдерживать вашу повседневную жизнь.
              Проверяю маршруты, свет, двор и будущие расходы.
            </p>
            <p>Учитываю состав семьи и ваши планы на несколько лет.</p>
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
                Если планируете аренду или перепродажу
              </h2>
              <div className="buildings-invest-panel">
                <p>
                  Для аренды оцениваю возможный спрос и расходы. Для перепродажи
                  — цену входа, ликвидность и сроки выхода.
                </p>
                <p className="buildings-invest-note">
                  Сравниваю сценарии и риски. Расчёты не являются гарантией
                  будущей доходности.
                </p>
                <Link className="buildings-card-link" href="/investments">
                  Подробнее об инвестициях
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
          <h2 id="buildings-result">Что будет после разбора</h2>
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
              Уже выбрали жилой комплекс или квартиру?
            </h2>
            <p>
              Пришлите ссылку, планировку и условия бронирования, если они есть.
            </p>
            <p>
              Проверю, подходит ли вариант вашей цели. Разберу цену, документы и
              вопросы до брони.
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
            <h2 id="buildings-mortgage">Если покупаете в ипотеку</h2>
            <p>
              Сравним первоначальный взнос, платёж и полные расходы при разных
              условиях. Решение об одобрении принимает банк.
            </p>
            <Link className="buildings-card-link" href="/mortgage">
              Подробнее об ипотеке
            </Link>
          </div>
          <p className="buildings-mortgage-note">
            Ипотека — способ покупки. Подходящую программу определяем после
            цели, бюджета и параметров квартиры.
          </p>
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
