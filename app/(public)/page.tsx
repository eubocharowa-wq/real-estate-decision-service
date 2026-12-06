import type { Metadata } from "next";
import Link from "next/link";

import { isDigitalIntakeAvailable } from "../../src/site-content/entry-scenarios";
import { publicProfile } from "../../src/site-content/public-profile";

export const metadata: Metadata = {
  title: "Основание — выбор недвижимости и условия покупки",
  description:
    "Елена Бочарова помогает выбрать недвижимость и разобраться в условиях покупки: новостройки, вторичное жильё, ипотека, проверка объекта и инвестиции.",
  robots: { index: false, follow: false },
};

const directions = [
  {
    id: "new-buildings",
    theme: "new",
    kicker: "Приоритетное направление",
    title: "Новостройки",
    help: "Помогаем выбрать жилой комплекс и сравнить застройщиков, планировки и условия покупки.",
    why: "В рекламе видна акция. До брони важно понять, что именно вы покупаете и какие условия попадут в договор.",
    included:
      "Разбираем бюджет, район, срок и то, какие вопросы задать застройщику. Каталог жилых комплексов на сайте пока не опубликован: мы не показываем объекты, сведения о которых ещё не проверены.",
    result:
      "Вы получаете понятный следующий шаг: что сравнить и что проверить до брони.",
    links: [
      {
        href: "/new-buildings",
        label: "Открыть гид по новостройкам",
        primary: false,
      },
      {
        href: publicProfile.contactsHref,
        label: "Обсудить новостройку",
        primary: true,
      },
    ],
  },
  {
    id: "secondary",
    theme: "secondary",
    kicker: "Квартиры, дома и участки",
    title: "Вторичная недвижимость",
    help: "Разбираем квартиру, дом или земельный участок, который продаёт собственник.",
    why: "Объявление не отвечает, что придётся проверить до задатка и из чего складывается цена.",
    included:
      "Смотрим вашу задачу: бюджет, состав покупки и что для вас важно в квартире, доме или участке.",
    result:
      "Вы понимаете, какие вопросы закрыть до того, как передавать деньги.",
    links: [
      {
        href: publicProfile.contactsHref,
        label: "Обсудить вторичное жильё",
        primary: true,
      },
    ],
  },
  {
    id: "mortgage",
    theme: "mortgage",
    kicker: "Условия кредита",
    title: "Ипотека",
    help: "Разбираем условия кредитования и помогаем, когда ситуация сложнее обычной заявки.",
    why: "Ставка в рекламе не означает, что банк одобрит кредит именно вам.",
    included:
      "Смотрим вашу ситуацию и отделяем то, что уже известно, от того, что ещё нужно уточнить. Это не одобрение банка и не обещание ставки.",
    result:
      "Вы видите, какие шаги реально обсуждать, а какие пока только звучат в рекламе.",
    links: [
      {
        href: publicProfile.contactsHref,
        label: "Обсудить ипотеку",
        primary: true,
      },
    ],
  },
  {
    id: "check",
    theme: "check",
    kicker: "Объект уже выбран",
    title: "Проверка недвижимости",
    help: "Проверяем объект, доступные документы, стоимость и условия сделки.",
    why: "Сомнение перед авансом лучше разобрать до перевода денег, а не после.",
    included:
      "В работу входит только согласованный объём. Стоимость называем после того, как понятны объект и вопрос. Это не полная проверка всех реестров.",
    result:
      "Письменный результат показывает, что подтверждено, что сказано продавцом и чего ещё не хватает.",
    links: [
      {
        href: "/property-check",
        label: "Как проходит проверка",
        primary: false,
      },
      {
        href: publicProfile.contactsHref,
        label: "Обсудить проверку",
        primary: true,
      },
    ],
  },
  {
    id: "investment",
    theme: "investment",
    kicker: "До вложения денег",
    title: "Инвестиции",
    help: "Смотрим недвижимость и проекты до того, как вкладывать капитал.",
    why: "Красивая презентация не заменяет проверку исходных цифр и условий.",
    included:
      "Разбираем вопрос и те сведения, которые у вас уже есть. Не обещаем доходность и не публикуем список объектов для вложения.",
    result:
      "Вы понимаете, что в расчёте подтверждено и что ещё нужно выяснить до решения.",
    links: [
      {
        href: publicProfile.contactsHref,
        label: "Обсудить инвестицию",
        primary: true,
      },
    ],
  },
] as const;

export default function HomePage() {
  const intakeAvailable = isDigitalIntakeAvailable();
  return (
    <div className="home-concept">
      <header className="concept-hero">
        <p className="public-kicker">Центр ипотеки и недвижимости</p>
        <h1>Помогаем выбрать недвижимость и разобраться в условиях покупки</h1>
        <p className="public-lead">
          {`${publicProfile.name}: ${publicProfile.experience}, ${publicProfile.education}. Можно обратиться с новостройкой, вторичным жильём, ипотекой, уже выбранным объектом или вопросом об инвестиции. Напишите, что хотите решить: подскажем, какая помощь нужна и что вы получите.`}
        </p>
        <p>
          {intakeAvailable
            ? "Если нужно подобрать варианты на сайте, это отдельный шаг. Он не заменяет разговор о конкретной сделке."
            : "Подбор вариантов через сайт сейчас не принимает новые запросы. Напишите Елене или позвоните."}
        </p>
        <div className="public-hero-actions">
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Обсудить задачу с Еленой
          </Link>
          <a
            className="button button-secondary"
            href={publicProfile.phone.href}
          >
            {publicProfile.phone.label}
          </a>
          {intakeAvailable ? (
            <Link className="button button-secondary" href="/selection">
              Начать бесплатный подбор
            </Link>
          ) : (
            <Link
              className="button button-secondary"
              href={publicProfile.contactsHref}
            >
              Перейти к контактам
            </Link>
          )}
        </div>
      </header>

      <section className="concept-directions" aria-label="Направления">
        <h2>С чем можно обратиться</h2>
        <ol>
          {directions.map((direction) => (
            <li
              key={direction.id}
              className={`direction direction-${direction.theme}`}
            >
              <div
                className="direction-visual"
                data-theme={direction.theme}
                aria-hidden="true"
              />
              <div className="direction-copy">
                <p className="public-kicker">{direction.kicker}</p>
                <h3>{direction.title}</h3>
                <p>{direction.help}</p>
                <p>{direction.why}</p>
                <p>
                  <strong>Что входит. </strong>
                  {direction.included}
                </p>
                <p>
                  <strong>Результат. </strong>
                  {direction.result}
                </p>
                <div className="public-hero-actions">
                  {direction.links.map((link) => (
                    <Link
                      key={link.label}
                      className={
                        link.primary
                          ? "button button-primary"
                          : "button button-secondary"
                      }
                      href={link.href}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="concept-plain" aria-label="Как проходит обращение">
        <h2>Как проходит обращение</h2>
        <ol className="public-list">
          <li>
            Вы коротко пишете, что хотите купить или какой вопрос остался.
          </li>
          <li>Согласуем, какая помощь нужна и что войдёт в работу.</li>
          <li>
            Вы получаете результат: сравнение, список вопросов или письменный
            разбор.
          </li>
          <li>
            Стоимость называем после того, как ясен объём. На сайте нет прайса.
          </li>
        </ol>
        <p>
          <Link href="/how-it-works">Как устроен подбор, когда он открыт</Link>
        </p>
      </section>

      <section className="expert-summary" aria-labelledby="home-expert-title">
        <div>
          <p className="public-kicker">Эксперт</p>
          <h2 id="home-expert-title">{publicProfile.name}</h2>
          <ul className="expert-facts">
            <li>{publicProfile.experience}</li>
            <li>{publicProfile.education}</li>
          </ul>
          <p>
            {publicProfile.brand}. Можно написать напрямую: коротко опишите
            объект или вопрос. Документы в первое сообщение не нужны.
          </p>
        </div>
        <div className="expert-summary-actions">
          <a
            className="button button-primary"
            href={publicProfile.telegram.href}
          >
            {publicProfile.telegram.label}
          </a>
          <Link href="/about">Об эксперте</Link>
        </div>
      </section>
    </div>
  );
}
