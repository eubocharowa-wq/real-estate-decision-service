import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import {
  brandAssets,
  illustrationCaption,
} from "../../../src/site-content/brand-assets";
import { publicationsForTopic } from "../../../src/site-content/editorial-publications";
import { publicProfile } from "../../../src/site-content/public-profile";
import { BrandImage } from "../brand-media";
import { CommunitySubscribe } from "../community-subscribe";
import { commercialRobots, DirectionContacts } from "../direction-page";
import { RelatedPublications } from "../related-publications";

export const metadata: Metadata = {
  title: "Сложные сделки — Основание",
  description:
    "Елена Бочарова помогает разобраться в документах, обязательствах сторон и условиях сложной сделки с недвижимостью. Объём и стоимость согласуются до начала. Это не гарантия результата.",
  robots: commercialRobots,
};

const situations = [
  {
    title: "Квартира находится в ипотеке",
    text: "Необходимо согласовать условия продажи, погашения задолженности и расчётов.",
    icon: "mortgage",
  },
  {
    title: "Альтернативная сделка",
    text: "Продажа одной недвижимости связана с приобретением другой.",
    icon: "chain",
  },
  {
    title: "Несовершеннолетние собственники",
    text: "Необходимо разобраться в правах детей и условиях отчуждения недвижимости.",
    icon: "family",
  },
  {
    title: "Использование материнского капитала",
    text: "Важно учитывать обязательства, возникшие при приобретении жилья.",
    icon: "home",
  },
  {
    title: "Долевая собственность",
    text: "Требуется разобраться в правах собственников и порядке проведения сделки.",
    icon: "shares",
  },
  {
    title: "Недвижимость получена по наследству",
    text: "Необходимо изучить основания приобретения и обстоятельства наследования.",
    icon: "documents",
  },
  {
    title: "Продажа после расторжения брака",
    text: "Важно определить имущественные права и обязательства сторон.",
    icon: "split",
  },
  {
    title: "Сделка по доверенности",
    text: "Необходимо проверить содержание документа и полномочия представителя.",
    icon: "proxy",
  },
  {
    title: "Несколько собственников",
    text: "Требуется согласовать интересы участников, условия продажи и порядок расчётов.",
    icon: "people",
  },
  {
    title: "Ограничения и обременения",
    text: "Важно разобраться в обстоятельствах, влияющих на возможность проведения сделки.",
    icon: "limit",
  },
  {
    title: "Дистанционная сделка",
    text: "Необходимо организовать взаимодействие участников, находящихся в разных городах.",
    icon: "remote",
  },
  {
    title: "Нестандартная ситуация",
    text: "Требуется индивидуальный разбор документов и обстоятельств.",
    icon: "case",
  },
] as const;

const factors = [
  {
    title: "Права собственников",
    text: "Основания приобретения недвижимости и доступные сведения о правах участников.",
  },
  {
    title: "Документы",
    text: "Содержание документов, их соответствие обстоятельствам сделки и недостающие сведения.",
  },
  {
    title: "Обязательства сторон",
    text: "Условия, которые необходимо выполнить до сделки и после неё.",
  },
  {
    title: "Ограничения",
    text: "Обременения и обстоятельства, способные повлиять на проведение сделки.",
  },
  {
    title: "Согласования",
    text: "Необходимость участия банков, нотариусов, государственных органов и других специалистов.",
  },
  {
    title: "Последовательность действий",
    text: "Взаимосвязь этапов сделки, сроков и обязательств участников.",
  },
  {
    title: "Порядок расчётов",
    text: "Условия передачи денежных средств и основания их получения.",
  },
  {
    title: "Передача недвижимости",
    text: "Сроки освобождения объекта, передача ключей и исполнение согласованных обязательств.",
  },
] as const;

const chainPoints = [
  "продажа имеющейся недвижимости;",
  "выбор нового объекта;",
  "согласование сроков;",
  "использование ипотечного кредита;",
  "порядок расчётов;",
  "освобождение и передача недвижимости.",
] as const;

const documentWork = [
  "изучение доступных правоустанавливающих документов;",
  "определение необходимых дополнительных документов;",
  "разбор условий предварительных соглашений;",
  "согласование условий договора;",
  "подготовка проектов документов в согласованном объёме;",
  "организация взаимодействия участников;",
  "сопровождение согласованных этапов сделки.",
] as const;

const steps = [
  "Изучаю вашу ситуацию.",
  "Определяю обстоятельства и документы, требующие внимания.",
  "Согласовываем объём сопровождения, стоимость и сроки.",
  "Определяем последовательность действий и согласуем условия с участниками.",
  "Сопровождаю предусмотренные договорённостью этапы сделки.",
] as const;

const outcomes = [
  "Понимание обстоятельств и возможных рисков.",
  "Перечень необходимых документов.",
  "Согласованную последовательность действий.",
  "Разбор условий договоров и расчётов.",
  "Понимание обязательств участников.",
  "Профессиональное сопровождение согласованных этапов.",
] as const;

const related = [
  { title: "Проверка недвижимости", href: "/property-check" },
  { title: "Ипотека", href: "/mortgage" },
  { title: "Вторичное жильё", href: "/secondary" },
  { title: "Дома", href: "/houses" },
  { title: "Земельные участки", href: "/land" },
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
    mortgage: (
      <>
        <path d="M4 10.5 12 4l8 6.5" />
        <path d="M6 9.5V20h12V9.5" />
        <path d="M10 20v-5h4v5" />
      </>
    ),
    chain: (
      <>
        <path d="M8 12h8" />
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="12" r="2.5" />
      </>
    ),
    family: (
      <>
        <circle cx="8" cy="8" r="2" />
        <circle cx="16" cy="8" r="2" />
        <circle cx="12" cy="12" r="1.6" />
        <path d="M4 19c.6-2.2 2.2-3.4 4-3.4s3.2 1 4 2.4c.8-1.4 2.2-2.4 4-2.4s3.4 1.2 4 3.4" />
      </>
    ),
    home: (
      <>
        <path d="M4 11 12 4l8 7" />
        <path d="M6 10v10h12V10" />
      </>
    ),
    shares: (
      <>
        <path d="M12 3v18" />
        <path d="M4 8h16M4 16h16" />
      </>
    ),
    documents: (
      <>
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v4h4M9 12h6M9 16h6" />
      </>
    ),
    split: (
      <>
        <path d="M12 4v16" />
        <path d="M12 8H6M12 16H6M12 12h6" />
      </>
    ),
    proxy: (
      <>
        <rect x="6" y="3" width="12" height="18" rx="1.5" />
        <path d="M9 8h6M9 12h6M9 16h3" />
      </>
    ),
    people: (
      <>
        <circle cx="8" cy="8" r="2" />
        <circle cx="16" cy="8" r="2" />
        <path d="M4 18c.7-2.4 2.4-3.5 4-3.5s3.3 1.1 4 3.5" />
        <path d="M12 18c.7-2.4 2.4-3.5 4-3.5s3.3 1.1 4 3.5" />
      </>
    ),
    limit: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="m7 7 10 10" />
      </>
    ),
    remote: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M8 18v2M16 18v2M7 20h10" />
      </>
    ),
    case: (
      <>
        <rect x="4" y="7" width="16" height="12" rx="2" />
        <path d="M9 7V5h6v2M4 12h16" />
      </>
    ),
  };
  return (
    <svg className="houses-icon" {...common}>
      {paths[name]}
    </svg>
  );
}

export default function ExpertReviewPage() {
  return (
    <div className="houses-page" data-contour="invest">
      <section className="houses-hero" aria-labelledby="expert-review-title">
        <div className="houses-hero-copy">
          <h1 id="expert-review-title">
            Сложные сделки с недвижимостью требуют особого внимания.
          </h1>
          <div className="houses-hero-text">
            <p>
              Помогу разобраться в документах, обязательствах сторон и условиях
              предстоящей сделки.
            </p>
            <p>
              Когда обстоятельства выходят за рамки стандартной покупки или
              продажи, особенно важно заранее определить последовательность
              действий.
            </p>
          </div>
        </div>
        <div className="houses-hero-action">
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Обсудить мою ситуацию
          </Link>
          <a className="button button-secondary" href="#situations">
            С какими сделками работаю
          </a>
        </div>
        <figure className="houses-hero-portrait">
          <BrandImage
            src={brandAssets.experts.legal}
            alt="Елена Бочарова"
            width={1086}
            height={1448}
            priority
          />
        </figure>
        <div className="houses-facts">
          <p className="houses-expert-name">{publicProfile.name}</p>
          <p>{publicProfile.experience}</p>
          <p>{publicProfile.education}</p>
        </div>
      </section>

      <section
        className="houses-band houses-band-light"
        id="situations"
        aria-labelledby="expert-review-situations"
      >
        <div className="houses-wrap">
          <h2 id="expert-review-situations">
            С какими ситуациями можно обратиться
          </h2>
          <p className="houses-lead">
            Обращение не означает, что ситуация разрешима. Сначала разбираем
            обстоятельства и доступные документы.
          </p>
          <ul className="houses-situation-grid">
            {situations.map((item) => (
              <li key={item.title}>
                <article className="houses-situation">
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
        className="houses-band houses-band-navy"
        aria-labelledby="expert-review-factors"
      >
        <div className="houses-wrap">
          <h2 id="expert-review-factors">
            Что необходимо учитывать при сложной сделке
          </h2>
          <ul className="houses-check-grid">
            {factors.map((item) => (
              <li key={item.title}>
                <article className="houses-check">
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
        aria-labelledby="expert-review-chain"
      >
        <div className="houses-wrap houses-split">
          <figure className="houses-photo">
            <BrandImage
              src={brandAssets.deals.alternative}
              alt="Дорожка через двор соединяет входы в старый и современный дома. Это не конкретная сделка"
              width={1600}
              height={1200}
            />
            <figcaption>{illustrationCaption}</figcaption>
          </figure>
          <div>
            <h2 id="expert-review-chain">Когда одна сделка зависит от другой.</h2>
            <p>
              Продажа квартиры и приобретение нового жилья могут быть
              взаимосвязаны.
            </p>
            <p>
              Важно заранее согласовать сроки, движение денежных средств и
              обязательства участников.
            </p>
            <p>
              Помогу определить последовательность действий и разобраться в
              условиях каждой сделки.
            </p>
            <ul className="houses-points">
              {chainPoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className="houses-band houses-band-deep"
        aria-labelledby="expert-review-burden"
      >
        <div className="houses-wrap houses-prose">
          <h2 id="expert-review-burden">
            Обременение — обстоятельство, которое необходимо учитывать до
            сделки.
          </h2>
          <p>
            При продаже недвижимости с действующими обязательствами важно
            понимать условия их прекращения.
          </p>
          <p>
            Необходимо изучить документы, требования кредитора и возможный
            порядок расчётов.
          </p>
          <p>
            Помогу разобраться в доступных условиях и определить дальнейшие
            действия. Снятие ограничения и согласие банка я не обещаю: это
            решают кредитор и участники сделки.
          </p>
        </div>
      </section>

      <section
        className="houses-band houses-band-light"
        aria-labelledby="expert-review-documents"
      >
        <div className="houses-wrap houses-split">
          <div>
            <h2 id="expert-review-documents">
              Документы должны соответствовать реальным обстоятельствам сделки.
            </h2>
            <ul className="houses-points">
              {documentWork.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Разбор документов не даёт абсолютной юридической безопасности и не
              заменяет полномочия нотариуса или адвоката. Если нужны
              нотариальные действия, судебное представительство или специальное
              заключение, к работе подключается соответствующий специалист.
            </p>
          </div>
          <figure className="houses-photo">
            <BrandImage
              src={brandAssets.deals.documents}
              alt="На одном фасаде видны остеклённый и открытые балконы. Это не конкретная сделка"
              width={1600}
              height={1200}
            />
            <figcaption>{illustrationCaption}</figcaption>
          </figure>
        </div>
      </section>

      <section
        className="houses-band houses-band-navy"
        aria-labelledby="expert-review-steps"
      >
        <div className="houses-wrap">
          <h2 id="expert-review-steps">Как проходит сопровождение</h2>
          <ol className="houses-outcomes">
            {steps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="houses-band houses-band-light"
        aria-labelledby="expert-review-result"
      >
        <div className="houses-wrap">
          <h2 id="expert-review-result">Что получает клиент</h2>
          <ul className="houses-check-grid">
            {outcomes.map((item) => (
              <li key={item}>
                <article className="houses-check">
                  <h3>{item}</h3>
                </article>
              </li>
            ))}
          </ul>
          <p className="houses-lead">
            Результат зависит от обстоятельств и объёма услуги. Это не пример
            чужой сделки и не гарантия её завершения.
          </p>
        </div>
      </section>

      <section
        className="houses-band houses-band-navy"
        aria-labelledby="expert-review-related"
      >
        <div className="houses-wrap">
          <h2 id="expert-review-related">Связанные услуги</h2>
          <ul className="houses-check-grid">
            {related.map((item) => (
              <li key={item.href}>
                <Link className="houses-situation" href={item.href}>
                  <h3>{item.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="houses-band houses-band-light"
        aria-labelledby="expert-review-price"
      >
        <div className="houses-wrap houses-prose">
          <h2 id="expert-review-price">Стоимость сопровождения</h2>
          <p>
            Стоимость сопровождения зависит от обстоятельств сделки, количества
            участников и необходимого объёма работы.
          </p>
          <p>
            Состав услуги, стоимость и сроки согласуем до начала
            сопровождения. На этой странице нет тарифа.
          </p>
        </div>
      </section>

      <section
        className="houses-band houses-band-deep"
        aria-labelledby="expert-review-close"
      >
        <div className="houses-wrap houses-split houses-chosen">
          <div className="houses-prose">
            <h2 id="expert-review-close">
              Разберём вашу ситуацию до принятия обязательств.
            </h2>
            <p>
              Расскажите, какую сделку планируете и какие обстоятельства
              вызывают вопросы.
            </p>
            <p>
              Обсудим документы, возможные варианты действий и необходимый объём
              сопровождения.
            </p>
            <Link
              className="button button-primary"
              href={publicProfile.contactsHref}
            >
              Обсудить сделку
            </Link>
          </div>
          <DirectionContacts />
        </div>
      </section>

      <RelatedPublications publications={publicationsForTopic("secondary")} />

      <CommunitySubscribe
        title="Разбираемся в недвижимости вместе"
        text="Документы, сделки с недвижимостью, ипотека и практические рекомендации."
        titleId="expert-review-subscribe"
      />
    </div>
  );
}
