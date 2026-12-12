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
import { CrimeaProgramCard } from "./crimea-program-card";
import { MortgageCalculator } from "./mortgage-calculator";

export const metadata: Metadata = {
  title: "Ипотека — Основание",
  description:
    "Елена Бочарова помогает разобраться в ипотечных программах, оценить финансовую нагрузку и подготовиться к покупке. Это не одобрение банка и не каталог ставок.",
  robots: commercialRobots,
};

const situations = [
  {
    title: "Планирую купить квартиру",
    text: "Хочу понять, на какую стоимость недвижимости могу ориентироваться.",
    href: "#load",
    icon: "flat",
  },
  {
    title: "Покупаю новостройку",
    text: "Хочу сравнить банковские программы и условия покупки у застройщиков.",
    href: "#programs",
    icon: "newbuild",
  },
  {
    title: "Покупаю вторичное жильё",
    text: "Важно разобраться в требованиях банка к квартире и условиям сделки.",
    href: "#checks",
    icon: "secondary",
  },
  {
    title: "Покупаю или строю дом",
    text: "Хочу понять особенности кредитования загородной недвижимости и строительства.",
    href: "#property",
    icon: "house",
  },
  {
    title: "Рассматриваю семейную ипотеку",
    text: "Хочу выяснить, соответствую ли условиям программы.",
    href: "#programs",
    icon: "family",
  },
  {
    title: "Получил отказ банка",
    text: "Хочу разобраться в возможных причинах и дальнейших действиях.",
    href: "#complex",
    icon: "refusal",
  },
  {
    title: "Хочу рефинансировать ипотеку",
    text: "Необходимо понять, насколько изменение условий кредита может быть выгодным.",
    href: "#refinance",
    icon: "refinance",
  },
  {
    title: "Сложная финансовая ситуация",
    text: "Нужно разобраться в особенностях дохода, долговой нагрузки или действующих обязательств.",
    href: "#complex",
    icon: "complex",
  },
] as const;

const familyMortgageTula = [
  { children: "1 ребёнок", rate: "10%", limit: "6 млн ₽" },
  { children: "2 ребёнка", rate: "8%", limit: "8 млн ₽" },
  { children: "3 ребёнка", rate: "6%", limit: "10 млн ₽" },
  { children: "4 ребёнка", rate: "4%", limit: "10 млн ₽" },
  { children: "5 и более", rate: "2%", limit: "10 млн ₽" },
] as const;

const checks = [
  {
    title: "Первоначальный взнос",
    text: "Размер собственных средств и допустимые источники финансирования.",
  },
  {
    title: "Ежемесячный платёж",
    text: "Соотношение платежа с доходами и обязательными расходами семьи.",
  },
  {
    title: "Полная стоимость кредита",
    text: "Расходы по кредиту с учётом условий договора.",
  },
  {
    title: "Срок кредитования",
    text: "Влияние срока на ежемесячный платёж и общие расходы.",
  },
  {
    title: "Подтверждение дохода",
    text: "Документы и сведения, необходимые для рассмотрения заявки.",
  },
  {
    title: "Кредитная история",
    text: "Доступные сведения о действующих и ранее исполненных обязательствах.",
  },
  {
    title: "Долговая нагрузка",
    text: "Влияние действующих кредитов и других обязательств.",
  },
  {
    title: "Требования к недвижимости",
    text: "Соответствие выбранного объекта условиям банковской программы.",
  },
  {
    title: "Страхование",
    text: "Стоимость и условия страхования, влияние на параметры кредита.",
  },
  {
    title: "Дополнительные условия",
    text: "Платные услуги, комиссии и особенности изменения условий договора.",
  },
] as const;

const loadPoints = [
  "стабильность дохода;",
  "действующие финансовые обязательства;",
  "расходы семьи;",
  "первоначальный взнос;",
  "стоимость страхования;",
  "расходы на ремонт и переезд;",
  "необходимый финансовый резерв.",
] as const;

const complexCases = [
  "Индивидуальные предприниматели и самозанятые.",
  "Нестандартное подтверждение дохода.",
  "Действующие кредиты.",
  "Предыдущий отказ банка.",
  "Покупка с продажей имеющейся недвижимости.",
  "Использование материнского капитала.",
] as const;

const refinancePoints = [
  "остаток задолженности;",
  "действующая процентная ставка;",
  "оставшийся срок кредита;",
  "новый ежемесячный платёж;",
  "дополнительные расходы;",
  "страхование;",
  "общая стоимость оставшихся обязательств.",
] as const;

const propertyLinks = [
  {
    title: "Новостройки",
    href: "/new-buildings",
    text: "Программы и требования банка к покупке у застройщика.",
  },
  {
    title: "Вторичное жильё",
    href: "/secondary",
    text: "Требования банка к квартире и условиям сделки.",
  },
  {
    title: "Дома и строительство",
    href: "/houses",
    text: "Кредитование готового дома и строительства.",
  },
  {
    title: "Земельные участки",
    href: "/land",
    text: "Требования банка к земле и цели её покупки.",
  },
] as const;

const outcomes = [
  "Понимание доступных вариантов кредитования.",
  "Предварительную оценку финансовой нагрузки.",
  "Перечень необходимых документов.",
  "Понимание требований к недвижимости.",
  "Сравнение существенных условий кредитования.",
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
    flat: (
      <>
        <path d="M4 10.5 12 4l8 6.5" />
        <path d="M6 9.5V20h12V9.5" />
      </>
    ),
    newbuild: (
      <>
        <path d="M4 20V9l5-3v14M9 20V6l6-3v17M15 20V8l5 2v10" />
      </>
    ),
    secondary: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="1" />
        <path d="M4 10h16M10 10v10" />
      </>
    ),
    house: (
      <>
        <path d="M4 20h16" />
        <path d="M6 20V8l6-3 6 3v12" />
      </>
    ),
    family: (
      <>
        <circle cx="8" cy="9" r="2" />
        <circle cx="16" cy="9" r="2" />
        <path d="M4 18c.6-2 2.2-3 4-3s3.4 1 4 3M12 18c.6-2 2.2-3 4-3s3.4 1 4 3" />
      </>
    ),
    refusal: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="m8 8 8 8" />
      </>
    ),
    refinance: (
      <>
        <path d="M7 7h11l-3-3" />
        <path d="M17 17H6l3 3" />
      </>
    ),
    complex: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="2" />
        <path d="M8 8h8M8 12h5M8 16h6" />
      </>
    ),
  };
  return (
    <svg className="mortgage-icon" {...common}>
      {paths[name]}
    </svg>
  );
}

export default function MortgagePage() {
  return (
    <div className="mortgage-page">
      <section className="mortgage-hero" aria-labelledby="mortgage-title">
        <div className="mortgage-hero-copy">
          <h1 id="mortgage-title">
            Ипотека. Важно не просто получить одобрение, а выбрать подходящие
            условия.
          </h1>
          <div className="mortgage-hero-text">
            <p>
              Помогу разобраться в ипотечных программах, оценить финансовую
              нагрузку и подготовиться к покупке недвижимости.
            </p>
            <p>
              Ипотека — долгосрочное финансовое обязательство. Важно заранее
              понимать условия кредитования и собственные возможности.
            </p>
            <p>
              <a className="mortgage-calc-link" href="#calculator">
                Рассчитать ипотеку
              </a>
            </p>
          </div>
        </div>
        <div className="mortgage-hero-action">
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Обсудить вашу ситуацию
          </Link>
          <a className="button button-secondary" href="#programs">
            Разобраться в ипотечных программах
          </a>
        </div>
        <figure className="mortgage-hero-portrait">
          <BrandImage
            src={brandAssets.experts.mortgage}
            alt="Елена Бочарова"
            width={1024}
            height={1536}
            priority
          />
        </figure>
        <div className="mortgage-facts">
          <p className="mortgage-expert-name">{publicProfile.name}</p>
          <p>{publicProfile.experience}.</p>
          <p>{publicProfile.education}.</p>
        </div>
      </section>

      <section
        className="mortgage-band mortgage-band-light"
        aria-labelledby="mortgage-tasks"
      >
        <div className="mortgage-wrap">
          <h2 id="mortgage-tasks">С какой задачей вы пришли?</h2>
          <ul className="mortgage-situation-grid">
            {situations.map((situation) => (
              <li key={situation.title}>
                <a className="mortgage-situation" href={situation.href}>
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
        className="mortgage-band mortgage-band-navy"
        id="programs"
        aria-labelledby="mortgage-programs"
      >
        <div className="mortgage-wrap">
          <h2 id="mortgage-programs">Ипотека для разных задач и регионов</h2>
          <p className="mortgage-lead">
            Начните с подходящего вам варианта. Откройте раздел, чтобы понять,
            что проверить до обращения в банк.
          </p>
          <div className="mortgage-program-list">
            <details className="mortgage-program-detail" open>
              <summary>
                <span>Семейная ипотека</span>
                <small>
                  Для семей с детьми. Условия зависят от состава семьи и
                  региона.
                </small>
              </summary>
              <div className="mortgage-program-content">
                <p>
                  Для семей с ребёнком младше 7 лет условия зависят от числа
                  детей и региона покупки. Возраст проверяют на дату заключения
                  договора.
                </p>
                <table className="mortgage-family-table">
                  <caption>
                    Покупка жилья в Тульской области. Новые договоры с 1 октября
                    2026 года.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Дети в семье</th>
                      <th scope="col">Ставка</th>
                      <th scope="col">Лимит кредита</th>
                    </tr>
                  </thead>
                  <tbody>
                    {familyMortgageTula.map((row) => (
                      <tr key={row.children}>
                        <th scope="row">{row.children}</th>
                        <td>{row.rate}</td>
                        <td>{row.limit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p>
                  Для семьи с ребёнком с инвалидностью действуют отдельные
                  условия. При строительстве дома ставка составляет 6% при
                  соблюдении требований программы.
                </p>
                <p>
                  Льготная ставка субсидируется до 15 лет. Срок кредита может
                  быть больше. Проверяем объект, предыдущие льготные кредиты и
                  условия банка перед заявкой.
                </p>
                <p className="mortgage-program-note">
                  Сверено 12.12.2026 по{" "}
                  <a
                    href="https://epp.genproc.gov.ru/ru/proc_urfo/activity/legal-education/explain/e8667667/"
                    rel="noreferrer"
                    target="_blank"
                  >
                    разъяснению ставок и лимитов
                  </a>
                  {" и "}
                  <a
                    href="https://xn--90aivcdt6dxbc.xn--p1ai/articles/questions/social-protection/sotsialnye_vyplaty/kak-s-1-oktyabrya-rabotaet-programma-semeynaya-ipoteka-/"
                    rel="noreferrer"
                    target="_blank"
                  >
                    ответам о семейной ипотеке
                  </a>
                  . Перед заявкой сверяем правила и предложение банка повторно.
                </p>
              </div>
            </details>
            <details className="mortgage-program-detail">
              <summary>
                <span>Рыночная ипотека</span>
                <small>
                  Сравниваем предложения банков и общую стоимость кредита.
                </small>
              </summary>
              <div className="mortgage-program-content">
                <p>
                  Подходит, когда льготная программа недоступна или выбранный
                  объект не соответствует её условиям. Предложения банков
                  сравниваем для одной суммы, взноса и срока.
                </p>
                <p>
                  Проверяем платёж, полную стоимость кредита, страхование,
                  дополнительные услуги и правила изменения ставки. Отдельно
                  оцениваем, останутся ли средства на обычные расходы и резерв.
                </p>
              </div>
            </details>
            <details className="mortgage-program-detail">
              <summary>
                <span>Другие программы и способы финансирования</span>
                <small>
                  ИТ, военная, сельская ипотека, строительство и маткапитал.
                </small>
              </summary>
              <div className="mortgage-program-content mortgage-program-options">
                <section>
                  <h3>ИТ-ипотека</h3>
                  <p>
                    Проверяем работодателя, требования к заёмщику, регион и
                    объект. Затем уточняем действующие условия у банка.
                  </p>
                </section>
                <section>
                  <h3>Военная ипотека</h3>
                  <p>
                    Учитываем участие в накопительно-ипотечной системе,
                    доступные средства и порядок оформления сделки.
                  </p>
                </section>
                <section>
                  <h3>Сельская ипотека</h3>
                  <p>
                    Проверяем территорию, объект и доступность программы у
                    выбранного банка на дату обращения.
                  </p>
                </section>
                <section>
                  <h3>Строительство дома</h3>
                  <p>
                    Смотрим участок, подрядчика, договор, этапы работ и выдачи
                    средств. Условия зависят от программы и банка.
                  </p>
                </section>
                <section>
                  <h3>Материнский капитал</h3>
                  <p>
                    Это источник средств для покупки или погашения кредита, а не
                    отдельная ипотечная программа. Проверяем допустимый способ
                    использования и документы.
                  </p>
                </section>
                <p>
                  Уже выплачиваете ипотеку? Ниже есть{" "}
                  <a href="#refinance">раздел о рефинансировании</a>.
                </p>
              </div>
            </details>
            <details className="mortgage-program-detail mortgage-program-regional">
              <summary>
                <span>Региональная программа: Крым и Севастополь</span>
                <small>Отдельные условия Сбера для подходящих объектов.</small>
              </summary>
              <div className="mortgage-program-content">
                <CrimeaProgramCard />
              </div>
            </details>
          </div>
        </div>
      </section>

      <MortgageCalculator />

      <section
        className="mortgage-band mortgage-band-light"
        id="checks"
        aria-labelledby="mortgage-checks"
      >
        <div className="mortgage-wrap">
          <h2 id="mortgage-checks">Что важно учитывать при выборе ипотеки</h2>
          <ul className="mortgage-check-grid">
            {checks.map((item) => (
              <li key={item.title}>
                <article className="mortgage-check">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="mortgage-band mortgage-band-deep"
        id="load"
        aria-labelledby="mortgage-load"
      >
        <div className="mortgage-wrap mortgage-split">
          <figure className="mortgage-photo">
            <BrandImage
              src={brandAssets.mortgage}
              alt="Светлая гостиная с окном и мягкой мебелью. Это не конкретный объект"
              width={1600}
              height={1200}
              loading="eager"
            />
            <figcaption>{illustrationCaption}</figcaption>
          </figure>
          <div className="mortgage-prose">
            <h2 id="mortgage-load">
              Одобрение банка не всегда означает комфортный платёж.
            </h2>
            <p>
              При выборе недвижимости важно учитывать не только максимальную
              сумму кредита.
            </p>
            <p>
              Ежемесячный платёж должен соответствовать возможностям семьи и её
              обычным расходам.
            </p>
            <p>При предварительном расчёте учитываю:</p>
            <ul className="mortgage-points">
              {loadPoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              Задача — помочь оценить последствия решения до оформления кредита.
            </p>
          </div>
        </div>
      </section>

      <section
        className="mortgage-band mortgage-band-light"
        id="complex"
        aria-labelledby="mortgage-complex"
      >
        <div className="mortgage-wrap">
          <h2 id="mortgage-complex">
            Не каждая ипотечная ситуация решается стандартным способом.
          </h2>
          <p className="mortgage-lead">
            Требования банков к заёмщикам могут различаться.
          </p>
          <p className="mortgage-lead">
            Иногда необходимо подробнее разобраться в источниках дохода,
            действующих обязательствах или характеристиках недвижимости.
          </p>
          <ul className="mortgage-complex-grid">
            {complexCases.map((item) => (
              <li key={item}>
                <article className="mortgage-check">
                  <h3>{item}</h3>
                </article>
              </li>
            ))}
          </ul>
          <p className="mortgage-lead">
            Одобрение, исправление кредитной истории и обход требований банка не
            обещаются. Недостоверное подтверждение дохода не используется.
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
        className="mortgage-band mortgage-band-navy"
        id="refinance"
        aria-labelledby="mortgage-refinance"
      >
        <div className="mortgage-wrap">
          <h2 id="mortgage-refinance">
            Снижение ставки не всегда означает экономию.
          </h2>
          <div className="mortgage-panel">
            <p>
              Перед рефинансированием важно сравнить оставшиеся обязательства и
              условия нового кредита.
            </p>
            <p>Учитываются:</p>
            <ul className="mortgage-sale-list">
              {refinancePoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>Решение принимается после сравнения условий.</p>
            <Link
              className="button button-primary"
              href={publicProfile.contactsHref}
            >
              Обсудить рефинансирование
            </Link>
          </div>
        </div>
      </section>

      <section
        className="mortgage-band mortgage-band-light"
        id="property"
        aria-labelledby="mortgage-property"
      >
        <div className="mortgage-wrap">
          <h2 id="mortgage-property">Ипотека и выбранная недвижимость</h2>
          <p className="mortgage-lead">
            Требования к кредитованию зависят от вида недвижимости.
          </p>
          <ul className="mortgage-property-grid">
            {propertyLinks.map((item) => (
              <li key={item.href}>
                <Link className="mortgage-situation" href={item.href}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="mortgage-band mortgage-band-navy"
        aria-labelledby="mortgage-result"
      >
        <div className="mortgage-wrap">
          <h2 id="mortgage-result">Что вы получаете</h2>
          <ol className="mortgage-outcomes">
            {outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p className="mortgage-lead">
            Результаты зависят от согласованного объёма работы.
          </p>
        </div>
      </section>

      <section
        className="mortgage-band mortgage-band-deep"
        id="consult"
        aria-labelledby="mortgage-consult"
      >
        <div className="mortgage-wrap mortgage-split mortgage-chosen">
          <div className="mortgage-prose">
            <h2 id="mortgage-consult">
              Разберём вашу ипотечную ситуацию до принятия решения.
            </h2>
            <p>
              Расскажите, какую недвижимость планируете приобрести и какие
              вопросы необходимо решить.
            </p>
            <p>
              Помогу определить дальнейшие действия и обстоятельства, требующие
              уточнения.
            </p>
            <p>Объём, срок и стоимость работы согласуем заранее.</p>
            <p>
              Решение о предоставлении кредита, его размере и условиях принимает
              банк.
            </p>
          </div>
          <DirectionContacts />
        </div>
      </section>

      <CommunitySubscribe
        title="Разбираемся в недвижимости вместе"
        text="Ипотечные программы, условия банков, изменения требований и практические рекомендации перед покупкой недвижимости."
        titleId="mortgage-subscribe"
      />
    </div>
  );
}
