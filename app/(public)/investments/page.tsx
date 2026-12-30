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
    "Разберу объект или проект до вложения капитала. Доходность не обещаю. Это не каталог инвестиционных предложений.",
  robots: commercialRobots,
};

const review = [
  "Цену входа, срок, расходы и то, на чём держится спрос.",
  "Какие сведения подтверждены, а какие нельзя считать фактом.",
  "Где сценарий ломается, если срок или расходы изменятся.",
];

const absent = [
  "Готовых инвестиционных лотов на странице нет.",
  "Доходность не обещаю и не выбираю объект за вас.",
  "Разбор не заменяет проверку документов, оценку и решение банка.",
];

export default function InvestmentsPage() {
  return (
    <div className="home-concept">
      <header className="concept-hero">
        <p className="public-kicker">До вложения денег</p>
        <h1>Инвестиции</h1>
        <p className="public-lead">
          Разберу объект или проект до вложения капитала. Доходность не обещаю.
          Это не каталог предложений.
        </p>
      </header>

      <ExpertPortrait
        src={brandAssets.experts.investments}
        width={1086}
        height={1448}
      />

      <ObjectIllustration
        src={brandAssets.investment}
        alt="Офисный корпус из стекла и светлого камня у городской набережной. Это не конкретный объект"
      />

      <ObjectIllustration
        src={brandAssets.property.commercial}
        alt="Витрина с керамическими вазами в крытой галерее. Это не конкретный объект"
        width={1200}
        height={900}
      />

      <section className="concept-plain" aria-labelledby="invest-review-title">
        <h2 id="invest-review-title">Что разберу</h2>
        <ul className="public-list">
          {review.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2>Чего здесь нет</h2>
        <ul className="public-list">
          {absent.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <h2>Первый шаг</h2>
        <p>
          Пришлите тип объекта, город, срок и какую задачу должен решить
          капитал. Объём, срок и стоимость согласую до начала.
        </p>
        <DirectionContacts />
      </section>
    </div>
  );
}
