import type { Metadata } from "next";
import Link from "next/link";

import {
  brandAssets,
  illustrationCaption,
} from "../../src/site-content/brand-assets";
import { publicProfile } from "../../src/site-content/public-profile";
import { BrandCover, BrandImage } from "./brand-media";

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
    image: brandAssets.newBuildings,
    photo: "Иллюстрация двора жилого комплекса",
    kicker: "Приоритетное направление",
    title: "Новостройки",
    help: "Помогаем выбрать жилой комплекс и сравнить застройщиков, планировки и условия покупки.",
    why: "До брони видно, что именно вы покупаете, что входит в цену и какие условия попадут в договор.",
    included:
      "Сравниваем район, срок, планировку и обещания застройщика с тем, что уже можно подтвердить.",
    result: "Понятно, какой вариант рассматривать и что проверить до брони.",
    links: [{ href: "/new-buildings", label: "Раздел «Новостройки»" }],
  },
  {
    id: "secondary",
    theme: "secondary",
    image: brandAssets.secondary,
    photo: "Иллюстрация квартиры",
    kicker: "Квартиры, дома и участки",
    title: "Вторичная недвижимость",
    help: "Разбираем квартиру, дом или участок, который продаёт собственник.",
    why: "До задатка понятны цена, состав покупки и то, что важно именно вам.",
    included:
      "Смотрим бюджет, дом или участок и условия, от которых зависит решение.",
    result: "Ясно, какие вопросы закрыть до передачи денег.",
    links: [],
  },
  {
    id: "mortgage",
    theme: "mortgage",
    image: brandAssets.mortgage,
    photo: "Иллюстрация документов по покупке жилья",
    kicker: "Условия кредита",
    title: "Ипотека",
    help: "Разбираем условия кредитования и сложную ситуацию до подачи заявки.",
    why: "Видно, на каких условиях кредит вообще обсуждается в вашей ситуации.",
    included:
      "Отделяем известные условия от того, что ещё предстоит уточнить. Это не одобрение банка и не обещание ставки.",
    result: "Понятно, какие шаги имеют смысл именно сейчас.",
    links: [],
  },
  {
    id: "check",
    theme: "check",
    image: brandAssets.propertyCheck,
    photo: "Иллюстрация проверки фасада и документов",
    kicker: "Объект уже выбран",
    title: "Проверка недвижимости",
    help: "Проверяем объект, доступные документы, стоимость и условия сделки.",
    why: "До аванса видно, что подтверждено, что сказано продавцом и чего не хватает.",
    included:
      "В работу входит согласованный объём: документы, цена, сроки и порядок расчётов.",
    result:
      "Письменный разбор, по которому можно решать, переводить ли деньги.",
    links: [{ href: "/property-check", label: "Как проходит проверка" }],
  },
  {
    id: "investment",
    theme: "investment",
    image: brandAssets.investment,
    photo: "Иллюстрация здания и площадки проекта",
    kicker: "До вложения денег",
    title: "Инвестиции",
    help: "Разбираем объект или проект до того, как вкладывать капитал.",
    why: "Решение опирается на исходные цифры и условия, а не на презентацию.",
    included: "Смотрим, что в расчёте уже подтверждено. Доходность не обещаем.",
    result: "Понятно, что ещё проверить до вложения.",
    links: [],
  },
] as const;

export default function HomePage() {
  return (
    <div className="home-concept">
      <header className="concept-hero">
        <BrandCover
          src={brandAssets.homeCover}
          alt="Елена Бочарова и знак центра «Основание»"
          width={1717}
          height={916}
          portrait
        />
        <p className="public-kicker">{publicProfile.brand}</p>
        <h1>Помогаем выбрать недвижимость и разобраться в условиях покупки</h1>
        <p className="public-lead">
          {`${publicProfile.name}: ${publicProfile.experience}, ${publicProfile.education}. Новостройка, квартира или дом, ипотека, уже выбранный объект или вложение: разбираем вашу задачу и показываем, на что опираться до решения.`}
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
              <figure className="direction-visual">
                <BrandImage
                  src={direction.image}
                  alt={direction.photo}
                  width={1600}
                  height={1200}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                {direction.id === "investment" ? (
                  <figcaption>{illustrationCaption}</figcaption>
                ) : null}
              </figure>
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
                {direction.links.map((link) => (
                  <p key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="concept-plain" aria-label="Как проходит работа">
        <h2>Как проходит работа</h2>
        <ol className="public-list">
          <li>Сначала понятна задача и то, какой результат вам нужен.</li>
          <li>
            До начала согласуем объём, срок и стоимость. После этого приступаем
            к работе.
          </li>
          <li>
            Сравниваем условия и отделяем подтверждённое от того, что пока
            только обещано.
          </li>
          <li>
            Вы получаете результат: что подходит, что проверить и какой
            следующий шаг.
          </li>
        </ol>
        <p>
          <Link href="/how-it-works">Как проходит подбор</Link>
        </p>
      </section>

      <section className="expert-summary" aria-labelledby="home-expert-title">
        <figure className="expert-portrait">
          <BrandImage
            src={brandAssets.portrait}
            alt="Елена Бочарова"
            width={1200}
            height={1500}
            style={{ width: "100%", height: "auto" }}
          />
          <figcaption>{publicProfile.name}</figcaption>
        </figure>
        <div>
          <p className="public-kicker">Эксперт</p>
          <h2 id="home-expert-title">{publicProfile.name}</h2>
          <ul className="expert-facts">
            <li>{publicProfile.experience}</li>
            <li>{publicProfile.education}</li>
          </ul>
          <p>
            {publicProfile.brand}. Разбирает объект, документы и условия покупки
            до решения.
          </p>
          <a
            className="button button-primary"
            href={publicProfile.telegram.href}
          >
            {publicProfile.telegram.label}
          </a>
        </div>
      </section>
    </div>
  );
}
