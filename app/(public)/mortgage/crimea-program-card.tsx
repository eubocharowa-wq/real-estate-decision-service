"use client";

import {
  CRIMEA_SBER_PROGRAM,
  crimeaSubsidyOpen,
} from "../../../src/mortgage-calculator/calculate";
import {
  brandAssets,
  illustrationCaption,
} from "../../../src/site-content/brand-assets";
import { publicProfile } from "../../../src/site-content/public-profile";
import { BrandImage } from "../brand-media";

const sources = [
  {
    mark: "1",
    label: "Сбер, сообщение от 06.11.2026",
    href: "https://www.sberbank.com/ru/news-and-media/press-releases/article?blockID=7&lang=ru&newsID=7aadcab6-2909-4a39-8343-da8217e7b796&regionID=77&type=NEWS",
  },
  {
    mark: "2",
    label: "Домклик, региональная ипотека, Крым и Севастополь",
    href: "https://doneck.domclick.ru/ipoteka/products/na-novyh-territoriyah",
  },
  {
    mark: "3",
    label: "Минфин, решение от 28.10.2026 № 24-68903-01277-Р",
    href: "https://www.consultant.ru/document/cons_doc_LAW_477393/2cf4b22ae6817454e52b8c3f355133a069101417/",
  },
] as const;

export function CrimeaProgramCard({ today }: { today?: Date }) {
  const offerOpen = crimeaSubsidyOpen(today ?? new Date());

  return (
    <article className="mortgage-program-card">
      <h3>{CRIMEA_SBER_PROGRAM.title}</h3>
      <figure className="mortgage-program-photo">
        <BrandImage
          src={brandAssets.mortgageCrimea}
          alt="Светлый жилой дом с балконами среди сосен на склоне у моря. Это не конкретный объект"
          width={1200}
          height={900}
        />
        <figcaption>{illustrationCaption}</figcaption>
      </figure>
      <dl>
        <div>
          <dt>Ставка на льготный период</dt>
          <dd>8% годовых</dd>
        </div>
        <div>
          <dt>Сумма кредита</dt>
          <dd>от 300 000 до 8 000 000 ₽</dd>
        </div>
        <div>
          <dt>Первоначальный взнос</dt>
          <dd>от 20,1%</dd>
        </div>
        <div>
          <dt>Субсидирование</dt>
          <dd>до 15 лет с даты договора</dd>
        </div>
      </dl>
      <p>
        Строящаяся квартира или апартаменты в Крыму либо Севастополе. Застройщик
        работает по 214-ФЗ и аккредитован Сбером. Предельная цена — 350 000 ₽/м²
        на дату заключения кредитного договора. Первую проектную декларацию
        застройщик разместил в ЕИСЖС по 31.10.2026 включительно.
      </p>
      <p>
        Заключение кредитного договора по программе — по 30.04.2027
        включительно. Программа для граждан РФ, место регистрации может быть в
        другом регионе. Банк проверяет прежнее участие в льготных программах,
        заёмщика и конкретный объект.
      </p>
      <p>
        Срок кредита по Домклик — до 30 лет. Ставка 8% относится к периоду
        государственного субсидирования до 15 лет и не обещается на весь срок
        кредита. Ставка после льготного периода определяется договором.
      </p>
      <p>Сверка условий: 12.12.2026. Окончание приёма договоров: 30.04.2027.</p>
      <ol className="mortgage-program-sources">
        {sources.map((source) => (
          <li key={source.mark}>
            [{source.mark}]{" "}
            <a href={source.href} rel="noreferrer" target="_blank">
              {source.label}
            </a>
          </li>
        ))}
      </ol>
      {offerOpen ? (
        <a
          className="button button-primary"
          href="#calculator"
          onClick={() => {
            window.dispatchEvent(new Event("osnovanie-crimea-program"));
          }}
        >
          Рассчитать по программе
        </a>
      ) : (
        <p>
          Срок заключения договора по опубликованным условиям истёк. Продление
          не подтверждено, поэтому расчёт действующей льготы здесь не
          предлагается.
        </p>
      )}
      <p>
        <a href={publicProfile.contactsHref}>Обсудить условия с Еленой</a>
      </p>
    </article>
  );
}
