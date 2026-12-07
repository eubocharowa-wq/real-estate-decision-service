import type { Metadata } from "next";

import { publicProfile } from "../../../src/site-content/public-profile";
import { PublicCta, PublicPageHero } from "../public-page-components";

export const metadata: Metadata = {
  title: "Экспертная проверка — Основание",
  description:
    "Проверка выбранного объекта или сделки, когда не хватает подтверждённых данных. Стоимость согласуется до начала работы.",
  robots: { index: false, follow: false },
};

const included = [
  "проверка конкретного условия по документам, которые вы готовы показать;",
  "сопоставление расхождений между источниками, если они есть;",
  "визуальный осмотр объекта, когда он нужен для вопроса;",
  "письменное пояснение: что подтверждено и что осталось открытым.",
];

export default function ExpertReviewPage() {
  return (
    <div data-contour="invest">
      <PublicPageHero
        eyebrow="Сложная сделка"
        title="Экспертная проверка"
        lead="Центр подключается, когда по выбранному объекту или сделке не хватает подтверждённых данных. Разбирается конкретный вопрос, а не весь рынок."
      />

      <section className="public-section" aria-label="Когда нужна проверка">
        <h2>Когда это нужно</h2>
        <ul className="public-list">
          <li>важное условие ещё не подтверждено;</li>
          <li>источники расходятся, и непонятно, на что опираться;</li>
          <li>нужно прочитать документы до аванса;</li>
          <li>остались два или три варианта, и нужен выбор;</li>
          <li>объект нужно увидеть на месте.</li>
        </ul>
      </section>

      <section className="public-section" aria-label="Что входит в услугу">
        <h2>Что входит</h2>
        <ul className="public-list">
          {included.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Разбор документов не является юридическим заключением. Визуальный
          осмотр не является техническим обследованием.
        </p>
      </section>

      <section className="public-section" aria-label="Цена и срок">
        <h2>Цена и срок</h2>
        <p>
          Стоимость и срок зависят от вопроса. На этой странице они не указаны.
          До начала согласуем объём, срок и стоимость.
        </p>
      </section>

      <section className="public-section" aria-label="Как обратиться">
        <h2>Как обратиться</h2>
        <p>
          Напишите, какой объект уже выбран и какой вопрос нужно закрыть.
          Цифровой подбор для этого шага не требуется.
        </p>
      </section>

      <PublicCta
        title="Обсудить эту ситуацию с Еленой"
        text="Следующий шаг — прямой разговор: что уже известно и какой вопрос нужно разобрать."
        href={publicProfile.contactsHref}
        action="Написать Елене"
      />
    </div>
  );
}
