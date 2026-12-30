import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import {
  brandAssets,
  illustrationCaption,
} from "../../../src/site-content/brand-assets";
import { publicationsForTopics } from "../../../src/site-content/editorial-publications";
import { publicProfile } from "../../../src/site-content/public-profile";
import { BrandImage } from "../brand-media";
import { CommunitySubscribe } from "../community-subscribe";
import { commercialRobots, DirectionContacts } from "../direction-page";
import { RelatedPublications } from "../related-publications";

export const metadata: Metadata = {
  title: "Проверка недвижимости перед покупкой — Основание",
  description:
    "Елена Бочарова проводит дистанционную и выездную проверку квартиры, дома, участка или другого объекта в согласованном объёме. Тариф на странице не назван.",
  robots: commercialRobots,
};

const situations = [
  {
    title: "Нашли недвижимость самостоятельно",
    text: "Соберу характеристики, доступные документы и условия сделки в один разбор до того, как вы примете решение.",
    icon: "found",
  },
  {
    title: "Покупаете недвижимость в другом городе",
    text: "Дистанционно разберу сведения, которые уже можно посмотреть.",
    icon: "city",
  },
  {
    title: "Не можете приехать на просмотр",
    text: "Могу посмотреть объект без вашего присутствия и передать фото и видео в согласованном объёме.",
    icon: "remote",
  },
  {
    title: "Сомневаетесь в обоснованности цены",
    text: "Сопоставлю заявленную стоимость с известными характеристиками и с тем, что в эту сумму входит, а что оплачивается отдельно.",
    icon: "price",
  },
  {
    title: "Не уверены в предоставленных документах",
    text: "Разберу документы, которые есть. Того, чего нет, я не заменю предположением.",
    icon: "documents",
  },
  {
    title: "Хотите проверить объект до задатка",
    text: "До передачи денег зафиксирую, что подтверждено, что только заявлено и что осталось неизвестным.",
    icon: "deposit",
  },
  {
    title: "Сравниваете несколько вариантов",
    text: "Пройду по объектам одним и тем же перечнем вопросов, чтобы различия было видно до выбора.",
    icon: "compare",
  },
  {
    title: "Покупаете недвижимость для инвестиций",
    text: "Посмотрю характеристики, дополнительные расходы и условия, от которых зависит решение. Это не прогноз доходности.",
    icon: "invest",
  },
] as const;

const objects = [
  {
    title: "Квартиры в новостройках",
    text: "Дом, планировка, отделка, условия договора и то, что продавец называет ценой.",
    src: brandAssets.inspection.newBuildings,
    alt: "Узел примыкания оконной рамы к стене в новостройке. Это не конкретный объект продажи",
  },
  {
    title: "Вторичное жильё",
    text: "Состояние, которое видно по сведениям и на осмотре, документы и соответствие объявлению.",
    src: brandAssets.inspection.secondary,
    alt: "На стене возле деревянного подоконника видны следы намокания. Это не конкретный объект продажи",
  },
  {
    title: "Жилые дома",
    text: "Дом, участок и то, что можно увидеть без инженерного обследования.",
    src: brandAssets.inspection.houses,
    alt: "Крепление металлического водосточного жёлоба под свесом крыши. Это не конкретный объект продажи",
  },
  {
    title: "Земельные участки",
    text: "Доступные сведения об участке, подъезде и ограничениях, которые уже названы.",
    src: brandAssets.inspection.land,
    alt: "От колышка с красной отметкой протянута рулетка к углу забора. Это не конкретный объект продажи",
  },
  {
    title: "Коммерческая недвижимость",
    text: "Помещение, заявленное использование и условия, которые есть в доступных документах.",
    src: brandAssets.inspection.commercial,
    alt: "Лазерный дальномер напротив дальней стены пустого помещения. Это не конкретный объект продажи",
  },
  {
    title: "Инвестиционные объекты",
    text: "Состав покупки и расходы, которые видны до решения. Доходность я не обещаю.",
    src: brandAssets.inspection.investment,
    alt: "Готовая часть каменного фасада рядом с открытым каркасом. Это не конкретный объект продажи",
  },
] as const;

const topics = [
  {
    title: "Характеристики объекта",
    text: "Состав, площадь и другие свойства, которые названы в объявлении или документах.",
  },
  {
    title: "Соответствие объявления фактическому состоянию",
    text: "Где описание расходится с тем, что видно по сведениям или на осмотре.",
  },
  {
    title: "Доступные документы",
    text: "Только те документы, которые вы передали или которые удалось посмотреть. Недоступный документ остаётся пробелом.",
  },
  {
    title: "История собственности",
    text: "То, что следует из доступных сведений. Полную историю по всем реестрам я не обещаю.",
  },
  {
    title: "Ограничения и обременения",
    text: "Обстоятельства, которые уже указаны в доступных документах и могут повлиять на сделку.",
  },
  {
    title: "Расположение и инфраструктура",
    text: "Окружение, подъезд и то, что можно увидеть на месте или по открытым сведениям.",
  },
  {
    title: "Обоснованность заявленной стоимости",
    text: "Как названная цена соотносится с известными характеристиками. Это не заключение оценщика.",
  },
  {
    title: "Видимые недостатки",
    text: "То, что видно без вскрытия конструкций. Скрытые дефекты осмотр не обещает найти.",
  },
  {
    title: "Дополнительные расходы",
    text: "Платежи, которые не входят в названную цену и уже следуют из условий.",
  },
  {
    title: "Условия предстоящей сделки",
    text: "Срок, порядок расчётов и последствия, которые удаётся прочитать в доступных документах.",
  },
] as const;

const outcomes = [
  "Письменный отчёт по согласованному объёму.",
  "Фотографии и видеоматериалы при выездной проверке.",
  "Подтверждённые сведения об объекте.",
  "Выявленные недостатки и ограничения.",
  "Перечень вопросов, требующих уточнения.",
  "Оценку заявленной стоимости.",
  "Рекомендации перед принятием решения.",
] as const;

const steps = [
  "Клиент сообщает, какой объект рассматривает.",
  "Согласовываем задачу, объём, срок и стоимость.",
  "Изучаю доступные сведения и документы.",
  "При необходимости выезжаю на объект.",
  "Предоставляю результат проверки.",
] as const;

const questions = [
  {
    question: "Это полная проверка квартиры?",
    answer:
      "Нет. Проверяется согласованный объём. Всё, что в него не вошло, в результате отмечается отдельно. Это не полная проверка всех документов и всех реестров.",
  },
  {
    question: "Вы даёте юридическое заключение или одобрение банка?",
    answer:
      "Нет. Разбор документов не является юридическим заключением и не гарантирует юридическую безопасность. Он не заменяет решение банка.",
  },
  {
    question: "Чем дистанционная проверка отличается от выездной?",
    answer:
      "Дистанционно разбираются доступные сведения, документы, характеристики, стоимость и условия покупки. Выезд добавляет посещение, визуальный осмотр, фото и видео, окружение и инфраструктуру. Состав согласуется заранее. Визуальный осмотр не заменяет инженерного обследования.",
  },
  {
    question: "Можно проверить объект без моего присутствия?",
    answer:
      "Да. Дистанционная проверка вашего приезда не требует. На выезд я могу поехать без покупателя и передать фото и видео, если этот объём согласован.",
  },
  {
    question: "Что будет в отчёте?",
    answer:
      "Письменный результат по согласованному объёму: что подтверждено, какие недостатки и ограничения видны, какие вопросы остались, как выглядит заявленная стоимость и что стоит сделать до решения. Это состав отчёта, а не разбор чьей-то квартиры.",
  },
  {
    question: "Нужно ли передавать документы?",
    answer:
      "Для первого разговора документы не нужны: достаточно ссылки на объявление или короткого описания объекта. Документы имеют смысл после того, как объём согласован. На сайте нет формы и загрузки файлов.",
  },
  {
    question: "Можно отправить документы через сайт?",
    answer:
      "Нет. Страница не принимает файлы и персональные данные. Способ передачи документов выбираем отдельно, когда работа согласована.",
  },
  {
    question: "Сколько это стоит и сколько занимает?",
    answer:
      "На этой странице нет тарифа. Стоимость зависит от вида недвижимости, местоположения, объёма проверки и необходимости выезда. Окончательные тарифы будут согласованы отдельным этапом. Срок называю вместе с объёмом.",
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
    found: (
      <>
        <circle cx="11" cy="11" r="6" />
        <path d="m20 20-4.2-4.2" />
      </>
    ),
    city: (
      <>
        <path d="M4 20h16" />
        <path d="M6 20V8l4-2v14" />
        <path d="M10 20V5l8 3v12" />
      </>
    ),
    remote: (
      <>
        <rect x="4" y="5" width="16" height="11" rx="1.5" />
        <path d="M8 20h8M12 16v4" />
      </>
    ),
    price: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 8h8M8 12h5M8 16h6" />
      </>
    ),
    documents: (
      <>
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v4h4M9 12h6M9 16h6" />
      </>
    ),
    deposit: (
      <>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M3 10h18" />
      </>
    ),
    compare: (
      <>
        <path d="M8 6h11M8 12h11M8 18h11" />
        <path d="M4 6h.01M4 12h.01M4 18h.01" />
      </>
    ),
    invest: (
      <>
        <path d="M4 18V6M4 18h16" />
        <path d="m7 14 4-4 3 3 5-6" />
      </>
    ),
  };
  return (
    <svg className="houses-icon" {...common}>
      {paths[name]}
    </svg>
  );
}

export default function PropertyCheckPage() {
  return (
    <div className="houses-page">
      <section className="houses-hero" aria-labelledby="property-check-title">
        <div className="houses-hero-copy">
          <h1 id="property-check-title">
            Проверяю недвижимость перед покупкой.
          </h1>
          <div className="houses-hero-text">
            <p>
              Уже нашли квартиру, дом или земельный участок? Помогу разобраться
              в характеристиках объекта, документах, стоимости и условиях
              сделки.
            </p>
            <p>
              Провожу дистанционную и выездную проверку недвижимости в
              согласованном объёме.
            </p>
          </div>
        </div>
        <div className="houses-hero-action">
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Проверить выбранный объект
          </Link>
          <a className="button button-secondary" href="#scope">
            Что входит в проверку
          </a>
        </div>
        <figure className="houses-hero-portrait">
          <BrandImage
            src={brandAssets.experts.propertyInspection}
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
        aria-labelledby="property-check-when"
      >
        <div className="houses-wrap">
          <h2 id="property-check-when">Когда необходима проверка</h2>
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
        className="houses-band houses-band-deep"
        aria-labelledby="property-check-objects"
      >
        <div className="houses-wrap">
          <h2 id="property-check-objects">Какие объекты проверяю</h2>
          <ul className="houses-check-grid">
            {objects.map((item) => (
              <li key={item.title}>
                <article className="houses-panel check-object">
                  <figure className="houses-photo">
                    <BrandImage
                      src={item.src}
                      alt={item.alt}
                      width={1152}
                      height={864}
                    />
                    <figcaption>{illustrationCaption}</figcaption>
                  </figure>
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
        aria-labelledby="property-check-formats"
      >
        <div className="houses-wrap">
          <h2 id="property-check-formats">Форматы проверки</h2>
          <div className="houses-split">
            <article className="houses-panel">
              <h3>Дистанционная проверка</h3>
              <p>
                Разбор доступных сведений, документов, характеристик объекта,
                стоимости и условий покупки.
              </p>
            </article>
            <article className="houses-panel">
              <h3>Выездная проверка</h3>
              <p>
                Посещение объекта, визуальный осмотр, фото- и видеофиксация.
                Оценка окружения, инфраструктуры и доступных характеристик
                недвижимости. Визуальный осмотр не заменяет инженерного
                обследования.
              </p>
            </article>
          </div>
          <p className="houses-lead">Состав проверки согласуется заранее.</p>
        </div>
      </section>

      <section
        className="houses-band houses-band-navy"
        id="scope"
        aria-labelledby="property-check-scope"
      >
        <div className="houses-wrap">
          <h2 id="property-check-scope">Что проверяется</h2>
          <p className="houses-lead">
            Я не обещаю получить документ или сведение, которого нет в
            доступе. Разбор документов не является гарантией юридической
            безопасности.
          </p>
          <ul className="houses-check-grid">
            {topics.map((item) => (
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
        className="houses-band houses-band-deep"
        aria-labelledby="property-check-result"
      >
        <div className="houses-wrap">
          <h2 id="property-check-result">Что получает клиент</h2>
          <p className="houses-lead">
            Ниже состав результата, а не пример отчёта и не отзыв клиента.
          </p>
          <ol className="houses-outcomes">
            {outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="houses-band houses-band-light"
        aria-labelledby="property-check-steps"
      >
        <div className="houses-wrap">
          <h2 id="property-check-steps">Как проходит проверка</h2>
          <ol className="houses-outcomes">
            {steps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="houses-band houses-band-navy"
        aria-labelledby="property-check-region"
      >
        <div className="houses-wrap houses-prose">
          <h2 id="property-check-region">География</h2>
          <p>Проверяю недвижимость по всей России.</p>
          <p>
            Дистанционно изучаю документы, характеристики объекта и условия
            приобретения.
          </p>
          <p>
            Если необходим личный осмотр, заранее согласуем возможность выезда,
            сроки, стоимость и объём проверки.
          </p>
        </div>
      </section>

      <section
        className="houses-band houses-band-light"
        aria-labelledby="property-check-price"
      >
        <div className="houses-wrap houses-prose">
          <h2 id="property-check-price">Стоимость</h2>
          <p>
            Стоимость зависит от вида недвижимости, местоположения, объёма
            проверки и необходимости выезда. На этой странице нет тарифа.
            Окончательные тарифы будут согласованы отдельным этапом.
          </p>
        </div>
      </section>

      <section
        className="houses-band houses-band-navy"
        aria-labelledby="property-check-faq"
      >
        <div className="houses-wrap">
          <h2 id="property-check-faq">Частые вопросы</h2>
          <ul className="houses-check-grid">
            {questions.map((item) => (
              <li key={item.question}>
                <article className="houses-check">
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RelatedPublications
        publications={publicationsForTopics(["tula", "secondary"]).filter(
          (publication) =>
            [
              "tula-before-booking-2026-07-23",
              "tula-three-checks-2026-11-24",
              "tula-commissioning-2026-11-22",
              "tula-corpus-2026-07-28",
              "secondary-deposit-2026-12-17",
            ].includes(publication.id),
        )}
      />

      <section
        className="houses-band houses-band-deep"
        aria-labelledby="property-check-close"
      >
        <div className="houses-wrap houses-split houses-chosen">
          <div className="houses-prose">
            <h2 id="property-check-close">
              Лучше разобраться в объекте до покупки.
            </h2>
            <p>
              Пришлите ссылку на объявление или расскажите, какой объект
              рассматриваете. Обсудим вашу задачу и определим необходимый объём
              проверки.
            </p>
            <Link
              className="button button-primary"
              href={publicProfile.contactsHref}
            >
              Обсудить проверку недвижимости
            </Link>
          </div>
          <DirectionContacts />
        </div>
      </section>

      <CommunitySubscribe
        title="Разбираемся в недвижимости вместе"
        text="Проверка объекта, документы, условия сделки и практические наблюдения."
        titleId="property-check-subscribe"
      />
    </div>
  );
}
