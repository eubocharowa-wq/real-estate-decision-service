import type { Metadata } from "next";
import Link from "next/link";

import { brandAssets } from "../../../src/site-content/brand-assets";
import {
  commercialRobots,
  DirectionContacts,
  ObjectIllustration,
} from "../direction-page";

export const metadata: Metadata = {
  title: "Вторичное жильё — Основание",
  description:
    "Помогаем разобрать квартиру на вторичном рынке до задатка: цену, состав покупки и то, что ещё не подтверждено. Это не каталог объявлений.",
  robots: commercialRobots,
};

const help = [
  "Смотрим цену и то, что в неё входит: мебель, долги, торг, кто продаёт.",
  "Отделяем подтверждённое от неизвестного. Неизвестное не считаем ни «да», ни «нет».",
  "До задатка называем, что проверить по документам и условиям сделки.",
];

export default function SecondaryHousingPage() {
  return (
    <div className="home-concept">
      <header className="concept-hero">
        <p className="public-kicker">Квартиры от собственника и через агента</p>
        <h1>Вторичное жильё</h1>
        <p className="public-lead">
          Помогаем разобрать квартиру до задатка. Это работа с вашей задачей, а
          не каталог объявлений. Дома и земельные участки — отдельные
          направления.
        </p>
      </header>

      <div className="page-visual-band">
        <ObjectIllustration
          src={brandAssets.property.secondaryInterior}
          alt="Тематическая иллюстрация жилого интерьера. Это не объявление конкретной квартиры"
          width={1200}
          height={900}
        />
      </div>

      <section className="concept-plain" aria-label="Чем помогаем">
        <h2>Чем помогаем</h2>
        <ul className="public-list">
          {help.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          <Link href="/houses">Дома</Link> и{" "}
          <Link href="/land">земельные участки</Link> здесь не смешиваются с
          квартирой: у них другой состав покупки. Объём, срок и стоимость
          согласуем до начала.
        </p>
        <DirectionContacts />
      </section>
    </div>
  );
}
