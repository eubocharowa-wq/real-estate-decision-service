"use client";

import Image from "next/image";
import Link from "next/link";

import {
  CRIMEA_SBER_PROGRAM,
  crimeaSubsidyOpen,
} from "../../../src/mortgage-calculator/calculate";
import { brandAssets } from "../../../src/site-content/brand-assets";
import { publicProfile } from "../../../src/site-content/public-profile";
import { mortgageAssetSrc } from "./asset-src";

const illustrationCaption = "Изображение носит иллюстративный характер";

const sources = [
  {
    mark: "1",
    label: "Минфин, информация от 06.11.2026",
    href: "https://www.garant.ru/products/ipo/prime/doc/415141973/",
  },
  {
    mark: "2",
    label: "Сбер, сообщение от 06.11.2026",
    href: "https://www.sberbank.com/ru/news-and-media/press-releases/article?blockID=7&lang=ru&newsID=7aadcab6-2909-4a39-8343-da8217e7b796&regionID=77&type=NEWS",
  },
  {
    mark: "3",
    label: "Домклик, региональная ипотека, Крым и Севастополь",
    href: "https://doneck.domclick.ru/ipoteka/products/na-novyh-territoriyah",
  },
] as const;

export function CrimeaProgramCard({ today }: { today?: Date }) {
  const offerOpen = crimeaSubsidyOpen(today ?? new Date());

  return (
    <article className="mortgage-program-card">
      <h3>{CRIMEA_SBER_PROGRAM.title}</h3>
      <p>
        Это отдельная региональная программа для жилья в Крыму и Севастополе, а
        не общее предложение для покупки в любом регионе.
      </p>
      <dl>
        <div>
          <dt>Ставка на льготный период</dt>
          <dd>8% годовых</dd>
        </div>
        <div>
          <dt>Сумма кредита</dt>
          <dd>до 8 000 000 ₽</dd>
        </div>
        <div>
          <dt>Первоначальный взнос</dt>
          <dd>от 20,1% в продукте Сбера</dd>
        </div>
        <div>
          <dt>Субсидирование</dt>
          <dd>до 15 лет с даты договора</dd>
        </div>
      </dl>
      <figure className="mortgage-program-photo">
        <Image
          src={mortgageAssetSrc(brandAssets.mortgageScenes.crimea)}
          alt="Терраса с видом на море, сосны и горы"
          width={1200}
          height={900}
          unoptimized
        />
        <figcaption>{illustrationCaption}</figcaption>
      </figure>
      <p>
        По информации Минфина от 06.11.2026 программа действует для строящейся
        квартиры или апартаментов в Крыму и Севастополе. Ставка 8% и лимит 8 млн
        рублей относятся к льготному кредиту. Первоначальный взнос по этому
        сообщению — не менее 20% цены договора. Договор можно заключить с 1
        ноября 2026 года по 30.04.2027 включительно.
      </p>
      <p>
        В продукте Сбера, сверенном 12.12.2026, порог взноса указан от 20,1%,
        сумма кредита — от 300 000 до 8 000 000 ₽, предельная цена — 350 000 ₽/м²
        на дату кредитного договора. Застройщик работает по 214-ФЗ и аккредитован
        Сбером. Первую проектную декларацию он разместил в ЕИСЖС по 31.10.2026
        включительно. Повторно открыть страницу Домклик 17.12.2026 не удалось,
        поэтому эти параметры продукта банка оставлены с датой прежней сверки.
      </p>
      <p>
        Обратиться может гражданин России независимо от региона регистрации, если
        ранее он не получал кредит по другим федеральным льготным программам.
        Банк отдельно проверяет заёмщика и конкретный объект.
      </p>
      <p>
        Срок кредита по продукту Сбера — до 30 лет. Ставка 8% относится только к
        периоду субсидирования до 15 лет. Если срок кредита длиннее, ставка 8% на
        весь срок не обещается: после льготного периода её определяет договор.
      </p>
      <p>
        Сверка сообщения Минфина: 17.12.2026. Сверка параметров продукта Сбера:
        12.12.2026. Окончание приёма договоров: 30.04.2027.
      </p>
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
        <Link href={publicProfile.contactsHref}>Обсудить условия с Еленой</Link>
      </p>
    </article>
  );
}
