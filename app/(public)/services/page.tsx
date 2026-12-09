import type { Metadata } from "next";
import Link from "next/link";

import { brandAssets } from "../../../src/site-content/brand-assets";
import {
  commercialRobots,
  DirectionContacts,
  ObjectIllustration,
} from "../direction-page";
import { ExpertPortrait } from "../brand-media";

export const metadata: Metadata = {
  title: "Услуги — Основание",
  description:
    "Проверка недвижимости, выездной осмотр, юридическое сопровождение и помощь в сложных сделках. Стоимость называем после согласования объёма.",
  robots: commercialRobots,
};

const services = [
  {
    title: "Проверка недвижимости",
    text: "Дистанционно разбираем объект, доступные документы, стоимость и условия сделки до аванса. Это проверка выбранного объекта, а не обзор всего рынка.",
    href: "/property-check",
    action: "Как проходит проверка",
  },
  {
    title: "Выездной осмотр",
    text: "Смотрим объект на месте: фасад, двор и то, что видно без вскрытия конструкций. Это визуальный осмотр, а не техническое обследование. Тула и Тульская область — первая территория таких выездов; другие регионы обсуждаем отдельно.",
  },
  {
    title: "Юридическое сопровождение",
    text: "Помогаем разобрать документы и условия сделки до решения. Разбор документа не является юридическим заключением.",
  },
  {
    title: "Помощь в сложных сделках",
    text: "Несколько участников, спорные условия или не хватает подтверждённых данных. Разбираем, что уже известно и какой вопрос закрыть до денег.",
    href: "/expert-review",
    action: "Когда нужна такая помощь",
  },
] as const;

export default function ServicesPage() {
  return (
    <div className="home-concept">
      <header className="concept-hero">
        <p className="public-kicker">До аванса и сделки</p>
        <h1>Услуги</h1>
        <p className="public-lead">
          Четыре задачи, с которыми можно прийти, когда объект или сделка уже
          требуют разбора. Прайс на этой странице не опубликован: объём, срок и
          стоимость согласуем до начала.
        </p>
      </header>

      <ExpertPortrait
        src={brandAssets.experts.legal}
        width={1086}
        height={1448}
      />

      <ObjectIllustration
        src={brandAssets.propertyCheck}
        alt="Иллюстрация фасада и документов, не конкретный объект"
      />

      <section className="concept-plain" aria-label="Состав услуг">
        <h2>Что можно разобрать</h2>
        <div className="public-cards">
          {services.map((service) => (
            <article key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              {"href" in service ? (
                <p>
                  <Link href={service.href}>{service.action}</Link>
                </p>
              ) : null}
            </article>
          ))}
        </div>
        <DirectionContacts />
      </section>
    </div>
  );
}
