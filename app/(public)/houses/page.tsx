import type { Metadata } from "next";
import Link from "next/link";

import { commercialRobots, DirectionContacts } from "../direction-page";

export const metadata: Metadata = {
  title: "Дома — Основание",
  description:
    "Помогаем разобрать покупку дома: строение, участок под ним, документы и состав цены. Это не каталог объявлений.",
  robots: commercialRobots,
};

const help = [
  "Разделяем дом и землю под ним: что продаётся вместе и что остаётся отдельно.",
  "Смотрим состав цены и то, что в документах уже есть, а чего ещё нет.",
  "До задатка называем, что проверить по строению, участку и сделке.",
];

export default function HousesPage() {
  return (
    <div className="home-concept">
      <header className="concept-hero">
        <p className="public-kicker">Дом и земля под ним</p>
        <h1>Дома</h1>
        <p className="public-lead">
          Дом разбираем отдельно от квартиры и от пустого участка. Это помощь с
          вашей покупкой, а не каталог домов.
        </p>
      </header>

      <section className="concept-plain" aria-label="Чем помогаем">
        <h2>Чем помогаем</h2>
        <ul className="public-list">
          {help.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Если по дому или земле что-то не подтверждено, мы не подставляем
          ответ. Квартиры собраны в разделе{" "}
          <Link href="/secondary">вторичное жильё</Link>, земля без дома — в
          разделе <Link href="/land">земельные участки</Link>. Объём, срок и
          стоимость согласуем до начала.
        </p>
        <DirectionContacts />
      </section>
    </div>
  );
}
