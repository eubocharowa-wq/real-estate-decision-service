import type { Metadata } from "next";
import Link from "next/link";

import { brandAssets } from "../../../src/site-content/brand-assets";
import {
  commercialRobots,
  DirectionContacts,
  ObjectIllustration,
} from "../direction-page";

export const metadata: Metadata = {
  title: "Земельные участки — Основание",
  description:
    "Помогаем разобрать земельный участок до оплаты: назначение, ограничения и то, что ещё не подтверждено. Это не каталог объявлений.",
  robots: commercialRobots,
};

const help = [
  "Смотрим, для чего участок заявлен и чем это подтверждено.",
  "Не заменяем неизвестные ограничения ни разрешением, ни запретом.",
  "До денег называем, что проверить по границам, доступу и сделке.",
];

export default function LandPage() {
  return (
    <div className="home-concept">
      <header className="concept-hero">
        <p className="public-kicker">Земля отдельно от квартиры и дома</p>
        <h1>Земельные участки</h1>
        <p className="public-lead">
          Участок — отдельная покупка. Помогаем понять, что о земле уже известно
          и что ещё нельзя считать решённым. Это не каталог участков.
        </p>
      </header>

      <div className="page-visual-band">
        <ObjectIllustration
          src={brandAssets.property.land}
          alt="Тематическая иллюстрация загородного участка. Это не конкретный объект продажи"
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
          Дом на участке разобран в разделе <Link href="/houses">дома</Link>,
          квартира — во <Link href="/secondary">вторичном жилье</Link>. Объём,
          срок и стоимость согласуем до начала.
        </p>
        <DirectionContacts />
      </section>
    </div>
  );
}
