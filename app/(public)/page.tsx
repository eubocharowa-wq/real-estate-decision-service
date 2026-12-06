import type { Metadata } from "next";
import Link from "next/link";

import {
  entryScenarioHref,
  entryScenarioText,
  entryScenarios,
  isDigitalIntakeAvailable,
} from "../../src/site-content/entry-scenarios";
import { publicProfile } from "../../src/site-content/public-profile";
import { PublicCta, PublicPageHero } from "./public-page-components";

export const metadata: Metadata = {
  title: "Основание — выбор под ваши условия",
  description:
    "Сервис помогает выбрать недвижимость под вашу жизненную задачу: подбирает варианты по вашим условиям, объясняет соответствие и отдельно показывает, каким данным можно верить.",
};

const differences = [
  {
    title: "Соответствие и надёжность данных считаются отдельно",
    text: "Вы видите не один общий балл, а две величины: насколько объект подходит именно вам и насколько надёжны данные, на которых это посчитано. Высокое соответствие не означает, что всё подтверждено.",
  },
  {
    title: "«Неизвестно» так и называется",
    text: "Если про объект чего-то не известно, сервис не подставляет вместо пропуска удобное значение и не выдаёт незнание за отказ. Непроверенное условие помечается как то, что стоит выяснить до решения.",
  },
  {
    title: "Заявленное отделено от подтверждённого",
    text: "Текст в объявлении — это заявление продавца, а не факт. У критичных значений есть источник и статус проверки, а расхождения между источниками показываются, а не сглаживаются.",
  },
];

const steps = [
  "Вы описываете задачу обычными словами — без анкеты на тридцать полей.",
  "Сервис разбирает её в условия и показывает, как он вас понял, чтобы вы могли исправить.",
  "Вы получаете несколько вариантов с оценкой соответствия, причинами и компромиссами.",
  "Видно, что осталось неподтверждённым и что имеет смысл проверить до решения.",
];

export default function HomePage() {
  const intakeAvailable = isDigitalIntakeAvailable();
  return (
    <>
      <div className="home-intro">
        <PublicPageHero
          eyebrow="Выбор недвижимости"
          title="Помогаем выбрать недвижимость, а не листать объявления"
          lead={
            intakeAvailable
              ? "Расскажите, какую задачу вы решаете покупкой. Сервис подберёт подходящие варианты, объяснит, почему каждый из них вам подходит, где придётся пойти на компромисс и что ещё стоит проверить перед решением."
              : "Цифровой подбор сейчас не принимает новые запросы. Задачу можно обсудить с Еленой: что вы ищете, какой объект уже выбран или что в сделке осталось неясным."
          }
        />
        <section
          className="entry-scenarios"
          aria-labelledby="entry-scenarios-title"
        >
          <h2 id="entry-scenarios-title">С чего начать</h2>
          <ul className="entry-scenario-list">
            {entryScenarios.map((scenario) => (
              <li key={scenario.id}>
                <Link
                  href={entryScenarioHref(scenario)}
                  aria-describedby={`scenario-${scenario.id}-text`}
                  aria-labelledby={`scenario-${scenario.id}-title`}
                >
                  <h3 id={`scenario-${scenario.id}-title`}>{scenario.title}</h3>
                  <p id={`scenario-${scenario.id}-text`}>
                    {entryScenarioText(scenario)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section
        className="public-section"
        aria-label="Чем это отличается от каталога объявлений"
      >
        <h2>Чем это отличается от каталога объявлений</h2>
        <p>
          Классифайд показывает больше вариантов. Мы решаем другую задачу —
          помочь понять, что из этого действительно подходит вам и насколько
          можно доверять тому, что написано.
        </p>
        <div className="public-cards">
          {differences.map((difference) => (
            <article key={difference.title}>
              <h3>{difference.title}</h3>
              <p>{difference.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="public-section" aria-label="Как проходит подбор">
        <h2>Как проходит подбор</h2>
        {intakeAvailable ? null : (
          <p>
            Так подбор устроен, когда приём запросов на сайте открыт. Сейчас
            новый запрос через сайт не отправить.
          </p>
        )}
        <ol className="public-list">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>
          <Link href="/how-it-works">Подробно о том, как работает подбор</Link>
        </p>
      </section>

      <section className="public-section" aria-label="Экспертная проверка">
        <h2>Когда цифрового контура недостаточно</h2>
        <p>
          Часть условий невозможно подтвердить по открытым данным: нужно
          разобрать документы, уточнить условия сделки у продавца или посмотреть
          объект вживую. В этих точках подключается экспертная проверка — она не
          заменяет подбор, а закрывает именно те места, где данных не хватает.
        </p>
        <p>
          <Link href="/expert-review">Что такое экспертная проверка</Link>
        </p>
      </section>

      <section className="expert-summary" aria-labelledby="home-expert-title">
        <div>
          <p className="public-kicker">Лично о вашей задаче</p>
          <h2 id="home-expert-title">{publicProfile.name}</h2>
          <ul className="expert-facts">
            <li>{publicProfile.experience}</li>
            <li>{publicProfile.education}</li>
          </ul>
          <p>
            Если объект уже выбран или ситуация требует отдельного разбора,
            можно обратиться напрямую. Обсудим вопросы и согласуем, что нужно
            проверить.
          </p>
        </div>
        <div className="expert-summary-actions">
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Обсудить задачу с Еленой
          </Link>
          <Link href="/about">Об эксперте и подходе</Link>
        </div>
      </section>

      <PublicCta
        title={
          intakeAvailable
            ? "Начните с описания задачи"
            : "Обсудите задачу с Еленой"
        }
        text={
          intakeAvailable
            ? "Подбор бесплатный. Достаточно нескольких предложений о том, что для вас важно."
            : "Подбор на сайте сейчас не принимает новые запросы. Достаточно коротко описать ситуацию в сообщении или по телефону."
        }
        href={intakeAvailable ? "/selection" : publicProfile.contactsHref}
        action={
          intakeAvailable ? "Начать бесплатный подбор" : "Перейти к контактам"
        }
      />
    </>
  );
}
