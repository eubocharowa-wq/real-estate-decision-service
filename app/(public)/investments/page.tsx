import type { Metadata } from "next";
import Link from "next/link";

import { brandAssets } from "../../../src/site-content/brand-assets";
import { publicProfile } from "../../../src/site-content/public-profile";
import { BrandImage } from "../brand-media";
import { commercialRobots, ObjectIllustration } from "../direction-page";

export const metadata: Metadata = {
  title: "Инвестиции — Основание",
  description:
    "Экспертный разбор недвижимости и проектов развития до аванса или покупки. Проверка документов, расчёт вложений и сценарии для решения инвестора.",
  robots: commercialRobots,
};

const situations = [
  {
    title: "Помещение с арендатором",
    question: "Платежи идут. Что будет с доходом после покупки?",
    description:
      "Сверю договор и подтверждение платежей. Проверю срок аренды, условия выхода и расходы собственника.",
    href: "/materials/kommercheskoe-pomeshchenie-s-arendatorom",
    link: "Разбор помещения с арендатором",
  },
  {
    title: "Квартира или дом для вложения",
    question: "Что останется после ремонта, содержания и продажи?",
    description:
      "Сравню предложения и доступные рыночные данные. Учту ремонт и содержание. Проверю, как сроки аренды и продажи влияют на расчёт.",
    href: "/materials/novostroyka-pod-investiciyu",
    link: "Разбор новостройки под инвестицию",
  },
  {
    title: "Участок, стройка или реконструкция",
    question: "Можно ли здесь сделать то, что я задумал?",
    description:
      "Сверю назначение участка и ограничения. Проверю документы по доступу, коммуникациям и стадии проекта. Сопоставлю этапы работ и расходы.",
    href: "/materials/zemelnyy-uchastok-pod-razvitie",
    link: "Разбор участка под развитие",
  },
] as const;

const result = [
  {
    title: "Подтверждённые факты и открытые вопросы",
    description:
      "Какие сведения подтверждаются документами и что стоит уточнить у продавца до аванса.",
  },
  {
    title: "Расчёт и допущения",
    description:
      "Сколько денег потребуется и что может остаться после расходов. Как изменится расчёт при простое или переносе сроков.",
  },
  {
    title: "Вывод и следующий шаг",
    description:
      "Продолжать проверку, обсуждать другие условия или поставить сделку на паузу.",
  },
] as const;

export default function InvestmentsPage() {
  return (
    <div className="home-concept">
      <section className="home-hero" aria-labelledby="investment-title">
        <div className="home-hero-copy">
          <p className="public-kicker">Инвестиции в недвижимость</p>
          <h1 id="investment-title">Стоит ли вкладывать деньги?</h1>
          <p className="public-lead">
            Проверю объект или проект до аванса, покупки или начала работ. Вы
            получите письменный вывод, расчёт затрат и список вопросов, которые
            нужно закрыть.
          </p>
          <div className="public-hero-actions">
            <a className="button button-primary" href="#investment-contact">
              Обсудить объект или проект
            </a>
            <a className="button button-secondary" href="#investment-result">
              Что я получу
            </a>
          </div>
        </div>
        <figure className="home-hero-portrait">
          <BrandImage
            src={brandAssets.experts.investments}
            alt="Елена Бочарова"
            width={1086}
            height={1448}
            priority
          />
        </figure>
      </section>

      <section
        className="public-section"
        aria-labelledby="investment-situations"
      >
        <h2 id="investment-situations">С чем ко мне обращаются</h2>
        <p>
          Можно прийти с одним объектом, несколькими предложениями или проектом
          на ранней стадии.
        </p>
        <div className="public-cards">
          {situations.map(({ title, question, description, href, link }) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>«{question}»</p>
              <p>{description}</p>
              <p>
                <Link href={href}>{link}</Link>
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="public-section" aria-labelledby="investment-review">
        <h2 id="investment-review">Что я проверю</h2>
        <div className="home-pair">
          <div>
            <h3>Документы и исходные данные</h3>
            <p>
              Сверю документы, условия сделки и сведения продавца. Отмечу, что
              подтверждено и что нужно запросить.
            </p>
            <h3>Доходы, расходы и сроки</h3>
            <p>
              Посчитаю общую сумму вложений. Сопоставлю возможные поступления и
              расходы. Для проекта покажу, когда понадобятся деньги.
            </p>
            <h3>Что изменит расчёт</h3>
            <p>
              Проверю, как повлияют простой, дополнительные расходы и перенос
              сроков. При сравнении объектов покажу последствия для каждого
              варианта.
            </p>
          </div>
          <ObjectIllustration
            src={brandAssets.investment}
            alt="Офисный корпус из стекла и светлого камня у городской набережной"
            width={1200}
            height={900}
            embedded
          />
        </div>
      </section>

      <section className="public-section" aria-labelledby="investment-result">
        <h2 id="investment-result">Какой результат вы получите</h2>
        <p>
          Письменный разбор по согласованному объёму. Его можно использовать при
          переговорах и перед решением о покупке.
        </p>
        <div className="public-cards">
          {result.map(({ title, description }) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="public-section" aria-labelledby="investment-example">
        <h2 id="investment-example">Что изменится, если арендатор съедет?</h2>
        <div className="home-pair">
          <div>
            <p>
              До аванса сверю срок договора, условия его прекращения и расходы
              собственника. Затем сравню два сценария. В первом арендатор
              остаётся. Во втором владелец оплачивает содержание помещения, пока
              ищет нового арендатора.
            </p>
            <p>
              <Link href="/materials#houses-commercial-2026-12-28">
                Читать разбор о простое и окупаемости
              </Link>
            </p>
          </div>
          <ObjectIllustration
            src={brandAssets.property.commercial}
            alt="Витрина с керамическими вазами в крытой галерее"
            width={1200}
            height={900}
            embedded
          />
        </div>
      </section>

      <section className="public-section" aria-labelledby="investment-contact">
        <h2 id="investment-contact">Что прислать для первого разговора</h2>
        <ul className="public-list">
          <li>Город и ссылку на объект или краткое описание проекта.</li>
          <li>
            Цель вложения. Например, арендный доход, перепродажа или развитие
            участка.
          </li>
          <li>Бюджет и срок решения, если они уже известны.</li>
        </ul>
        <p>Если документов пока нет, начнём с предложения.</p>
        <Link
          className="button button-primary"
          href={publicProfile.contactsHref}
        >
          Связаться с Еленой
        </Link>
      </section>
    </div>
  );
}
