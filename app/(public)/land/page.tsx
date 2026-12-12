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
  title: "Земельные участки — Основание",
  description:
    "Елена Бочарова помогает выбрать земельный участок, разобраться в документах, ограничениях и возможностях использования. Тула и Тульская область — первый регион работы. Это не каталог объявлений.",
  robots: commercialRobots,
};

const situations = [
  {
    title: "Ищу участок для строительства дома",
    text: "Хочу подобрать землю, подходящую для строительства и постоянного проживания.",
    href: "#for-house",
    icon: "build",
  },
  {
    title: "Выбираю участок для загородного отдыха",
    text: "Важно понимать особенности расположения, окружения и доступности коммуникаций.",
    href: "#utilities",
    icon: "rest",
  },
  {
    title: "Уже нашёл участок",
    text: "Хочу проверить документы и ограничения до внесения задатка.",
    href: "#chosen",
    icon: "found",
  },
  {
    title: "Сравниваю несколько участков",
    text: "Хочу понять различия, возможности использования и обоснованность стоимости.",
    href: "#checks",
    icon: "compare",
  },
  {
    title: "Покупаю землю для бизнеса",
    text: "Необходимо разобраться, соответствует ли участок планируемому виду деятельности.",
    href: "#business",
    icon: "business",
  },
  {
    title: "Рассматриваю землю как инвестицию",
    text: "Хочу оценить перспективы использования, дополнительные расходы и возможные риски.",
    href: "#business",
    icon: "invest",
  },
] as const;

const checks = [
  {
    title: "Категория земель",
    text: "Сведения о категории земли и связанных с ней условиях использования.",
    icon: "category",
  },
  {
    title: "Вид разрешённого использования",
    text: "Соответствие разрешённого использования вашим планам.",
    icon: "use",
  },
  {
    title: "Границы участка",
    text: "Наличие сведений о границах в ЕГРН, площадь и конфигурация участка.",
    icon: "bounds",
  },
  {
    title: "Градостроительные ограничения",
    text: "Территориальная зона, параметры возможной застройки и действующие ограничения.",
    icon: "plan",
  },
  {
    title: "Зоны с особыми условиями использования",
    text: "Доступные сведения об охранных, санитарных и других ограничительных зонах.",
    icon: "zone",
  },
  {
    title: "Права и обременения",
    text: "Право собственности, ограничения распоряжения землёй и права третьих лиц.",
    icon: "rights",
  },
  {
    title: "Подъездные пути",
    text: "Фактическая доступность участка и правовые основания доступа к нему.",
    icon: "road",
  },
  {
    title: "Инженерные коммуникации",
    text: "Наличие сетей, условия и возможные расходы на подключение.",
    icon: "utilities",
  },
  {
    title: "Рельеф и особенности территории",
    text: "Уклон, видимые признаки подтопления, особенности поверхности и необходимость дополнительных исследований.",
    icon: "relief",
  },
  {
    title: "Окружение",
    text: "Соседняя застройка, инфраструктура, транспорт и возможные источники неудобств.",
    icon: "around",
  },
  {
    title: "Рыночная стоимость",
    text: "Сравнение предложений с учётом расположения, характеристик и возможностей использования земли.",
    icon: "price",
  },
  {
    title: "Дополнительные расходы",
    text: "Подготовка территории, коммуникации, подъездные пути и другие необходимые работы.",
    icon: "costs",
  },
] as const;

const housePoints = [
  "возможность размещения жилого дома;",
  "размеры и конфигурацию участка;",
  "градостроительные требования;",
  "расположение инженерных сетей;",
  "доступ строительной техники;",
  "особенности рельефа;",
  "будущие расходы на подготовку территории.",
] as const;

const utilityPoints = [
  "доступную электрическую мощность;",
  "условия газоснабжения;",
  "организацию водоснабжения;",
  "устройство канализации;",
  "подготовку подъездных путей;",
  "планировку и благоустройство территории.",
] as const;

const businessPoints = [
  "допустимые виды использования;",
  "градостроительные ограничения;",
  "доступность коммуникаций;",
  "транспортную доступность;",
  "предполагаемые затраты на освоение;",
  "возможные сценарии развития;",
  "обстоятельства, влияющие на дальнейшую продажу.",
] as const;

const outcomes = [
  "Сравнение подходящих участков.",
  "Понимание возможностей использования земли.",
  "Перечень существенных ограничений.",
  "Оценка обоснованности стоимости.",
  "Перечень дополнительных расходов и открытых вопросов.",
  "Рекомендации по дальнейшим действиям.",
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
    build: (
      <>
        <path d="M4 20h16" />
        <path d="M6 20V8l6-3 6 3v12" />
        <path d="M9 20v-4h6v4" />
      </>
    ),
    rest: (
      <>
        <path d="M3 18h18" />
        <path d="M5 18c2-4 4-6 7-6s5 2 7 6" />
        <path d="M12 12V6" />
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
    business: (
      <>
        <rect x="4" y="8" width="16" height="12" rx="1" />
        <path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </>
    ),
    invest: (
      <>
        <path d="M4 18V10M10 18V6M16 18v-5M20 18V8" />
      </>
    ),
    category: (
      <>
        <path d="M4 6h16M4 12h16M4 18h10" />
      </>
    ),
    use: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="1" />
        <path d="M8 12h8M12 8v8" />
      </>
    ),
    bounds: (
      <>
        <path d="M5 5h6v6H5zM13 13h6v6h-6z" />
        <path d="M11 8h2M8 11v2M16 11v2M13 16h-2" />
      </>
    ),
    plan: (
      <>
        <path d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z" />
        <path d="M14 3.5V8h4M9 13h6" />
      </>
    ),
    zone: (
      <>
        <path d="M12 3 4 7v6c0 4.2 3.2 6.8 8 8 4.8-1.2 8-3.8 8-8V7l-8-4Z" />
      </>
    ),
    rights: (
      <>
        <rect x="5" y="11" width="14" height="9" rx="1" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </>
    ),
    road: (
      <>
        <path d="M4 18h16" />
        <path d="M7 18 10 6h4l3 12" />
        <path d="M9 12h6" />
      </>
    ),
    utilities: (
      <>
        <path d="M13 3 6 13h5l-1 8 8-12h-5l0-6Z" />
      </>
    ),
    relief: (
      <>
        <path d="M3 18 9 8l4 6 3-3 5 7" />
      </>
    ),
    around: (
      <>
        <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
        <circle cx="12" cy="11" r="2" />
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
    <svg className="land-icon" {...common}>
      {paths[name]}
    </svg>
  );
}

export default function LandPage() {
  return (
    <div className="land-page">
      <section className="land-hero" aria-labelledby="land-title">
        <div className="land-hero-copy">
          <h1 id="land-title">
            Земельные участки. Важно понимать, что на этой земле можно
            реализовать.
          </h1>
          <div className="land-hero-text">
            <p>
              Помогу выбрать участок, разобраться в документах, ограничениях и
              возможностях его использования.
            </p>
            <p>
              Красивый участок не всегда подходит для строительства. До покупки
              важно понимать, какие возможности и ограничения у него есть.
            </p>
          </div>
        </div>
        <div className="land-hero-action">
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Помогите мне выбрать участок
          </Link>
          <a className="button button-secondary" href="#chosen">
            Я уже нашёл участок
          </a>
        </div>
        <figure className="land-hero-portrait">
          <BrandImage
            src={brandAssets.portrait}
            alt="Елена Бочарова"
            width={1200}
            height={1500}
            priority
          />
        </figure>
        <div className="land-facts">
          <p className="land-expert-name">{publicProfile.name}</p>
          <p>{publicProfile.experience}.</p>
          <p>{publicProfile.education}.</p>
        </div>
      </section>

      <section
        className="land-band land-band-light"
        aria-labelledby="land-tasks"
      >
        <div className="land-wrap">
          <h2 id="land-tasks">С какой задачей вы пришли?</h2>
          <ul className="land-situation-grid">
            {situations.map((situation) => (
              <li key={situation.title}>
                <a className="land-situation" href={situation.href}>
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
        className="land-band land-band-navy"
        id="checks"
        aria-labelledby="land-checks"
      >
        <div className="land-wrap">
          <h2 id="land-checks">Что важно проверить перед покупкой земли</h2>
          <p className="land-lead">
            Разбор выполняется на основании доступных документов и сведений. Он
            не заменяет кадастровые работы, инженерные изыскания или профильное
            техническое обследование.
          </p>
          <ul className="land-check-grid">
            {checks.map((item) => (
              <li key={item.title}>
                <article className="land-check">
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
        className="land-band land-band-light"
        id="for-house"
        aria-labelledby="land-house"
      >
        <div className="land-wrap land-split">
          <figure className="land-photo">
            <BrandImage
              src={brandAssets.property.land}
              alt="На солнечной поляне кольями и шнуром размечен контур. Это не конкретный объект продажи"
              width={1200}
              height={900}
              loading="eager"
            />
            <figcaption>{illustrationCaption}</figcaption>
          </figure>
          <div className="land-prose">
            <h2 id="land-house">Сначала участок. Затем проект дома.</h2>
            <p>
              При выборе земли важно заранее понимать, какой дом вы планируете
              построить.
            </p>
            <p>
              Характеристики участка могут повлиять на расположение дома,
              технологию строительства и общую стоимость проекта.
            </p>
            <p>Обращаю внимание на:</p>
            <ul className="land-points">
              {housePoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Возможность строительства подтверждают документы и действующие
              ограничения.
            </p>
            <Link className="land-card-link" href="/houses">
              Подробнее о домах
            </Link>
          </div>
        </div>
      </section>

      <section
        className="land-band land-band-deep"
        id="utilities"
        aria-labelledby="land-utilities"
      >
        <div className="land-wrap">
          <h2 id="land-utilities">
            Цена участка — только часть будущих расходов.
          </h2>
          <div className="land-panel">
            <p>
              Наличие электричества или газа рядом с участком ещё не
              подтверждает возможность подключения.
            </p>
            <p>
              Важно заранее разобраться в условиях подключения и необходимых
              работах.
            </p>
            <p>Что необходимо учитывать:</p>
            <ul className="land-sale-list">
              {utilityPoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Помогу определить, какие расходы необходимо дополнительно уточнить
              перед покупкой.
            </p>
          </div>
        </div>
      </section>

      <section
        className="land-band land-band-light"
        id="business"
        aria-labelledby="land-business"
      >
        <div className="land-wrap land-prose">
          <h2 id="land-business">
            Возможности земли определяют её ценность.
          </h2>
          <p>
            При покупке участка для бизнеса важно оценивать не только
            расположение и стоимость.
          </p>
          <p>
            Необходимо понимать, соответствует ли земля предполагаемому проекту.
          </p>
          <p>При рассмотрении участка учитываю:</p>
          <ul className="land-points">
            {businessPoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Перспективы проекта требуют отдельной оценки. Рост стоимости земли
            и доходность не гарантируются.
          </p>
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Обсудить инвестиционную задачу
          </Link>
          <p>
            <Link className="land-card-link" href="/investments">
              Подробнее об инвестициях
            </Link>
          </p>
        </div>
      </section>

      <section
        className="land-band land-band-navy"
        aria-labelledby="land-result"
      >
        <div className="land-wrap">
          <h2 id="land-result">Что вы получаете</h2>
          <ol className="land-outcomes">
            {outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p className="land-lead">
            Результаты зависят от согласованного объёма работы.
          </p>
        </div>
      </section>

      <section
        className="land-band land-band-deep"
        id="chosen"
        aria-labelledby="land-chosen"
      >
        <div className="land-wrap land-split land-chosen">
          <div className="land-prose">
            <h2 id="land-chosen">Проверьте участок до передачи задатка.</h2>
            <p>
              Пришлите ссылку на объявление, кадастровый номер или основные
              сведения об участке.
            </p>
            <p>
              Помогу разобраться в характеристиках земли, документах и условиях
              покупки.
            </p>
            <p>Объём, срок и стоимость работы согласуем заранее.</p>
            <Link
              className="button button-primary"
              href={publicProfile.contactsHref}
            >
              Обсудить выбранный участок
            </Link>
          </div>
          <DirectionContacts />
        </div>
      </section>

      <section
        className="land-band land-band-light"
        id="mortgage-terms"
        aria-labelledby="land-mortgage"
      >
        <div className="land-wrap land-prose">
          <h2 id="land-mortgage">Финансирование покупки участка</h2>
          <p>
            Возможность приобретения земли с использованием ипотечного кредита
            зависит от условий конкретной банковской программы.
          </p>
          <p>
            Важно учитывать требования банка к участку, цели приобретения и
            будущему строительству.
          </p>
          <p>Окончательное решение об одобрении принимает банк.</p>
          <Link className="land-card-link" href="/mortgage">
            Подробнее об ипотеке
          </Link>
        </div>
      </section>

      <section
        className="land-band land-band-navy"
        aria-labelledby="land-region"
      >
        <div className="land-wrap land-prose">
          <h2 id="land-region">Тула и Тульская область</h2>
          <p>
            Первый регион работы — Тула и Тульская область. Возможность
            сопровождения в других регионах обсуждается индивидуально.
          </p>
        </div>
      </section>

      <CommunitySubscribe
        title="Разбираемся в недвижимости вместе"
        text="Земельные участки, строительство, документы, ограничения и практические рекомендации перед покупкой."
        titleId="land-subscribe"
      />
    </div>
  );
}
