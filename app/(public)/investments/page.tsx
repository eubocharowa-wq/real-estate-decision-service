import type { Metadata } from "next";

import { brandAssets } from "../../../src/site-content/brand-assets";
import {
  commercialRobots,
  DirectionContacts,
  ObjectIllustration,
} from "../direction-page";
import { ExpertPortrait } from "../brand-media";

export const metadata: Metadata = {
  title: "Инвестиции — Основание",
  description:
    "Разбираем объект или проект до вложения капитала. Доходность не обещаем. Это не каталог инвестиционных предложений.",
  robots: commercialRobots,
};

const help = [
  "Смотрим, на чём держится сценарий: цена входа, срок, расходы и спрос.",
  "Называем, какие данные подтверждены, а какие нельзя считать фактом.",
  "Показываем, где сценарий ломается, если срок или расходы изменятся.",
];

export default function InvestmentsPage() {
  return (
    <div className="home-concept">
      <header className="concept-hero">
        <p className="public-kicker">До вложения денег</p>
        <h1>Инвестиции</h1>
        <p className="public-lead">
          Разбираем объект или проект до вложения капитала. Доходность не
          обещаем. Это не каталог предложений.
        </p>
      </header>

      <ExpertPortrait
        src={brandAssets.experts.investments}
        width={1086}
        height={1448}
      />

      <ObjectIllustration
        src={brandAssets.investment}
        alt="Иллюстрация здания и площадки, не конкретный объект и не точная панорама города"
      />

      <ObjectIllustration
        src={brandAssets.property.commercial}
        alt="Тематическая иллюстрация коммерческого помещения. Это не конкретный объект и не отдельный раздел сайта"
        width={1200}
        height={900}
      />

      <section className="concept-plain" aria-label="Чем помогаем">
        <h2>Чем помогаем</h2>
        <ul className="public-list">
          {help.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Готовых инвестиционных лотов на этой странице нет. Объём, срок и
          стоимость согласуем до начала.
        </p>
        <DirectionContacts />
      </section>
    </div>
  );
}
