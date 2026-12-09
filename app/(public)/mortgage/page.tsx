import type { Metadata } from "next";

import { brandAssets } from "../../../src/site-content/brand-assets";
import { commercialRobots, DirectionContacts } from "../direction-page";
import { BrandImage, ExpertPortrait } from "../brand-media";

export const metadata: Metadata = {
  title: "Ипотека — Основание",
  description:
    "Разбираем условия кредитования и сложную ситуацию до заявки. Это не одобрение банка и не обещание ставки.",
  robots: commercialRobots,
};

const help = [
  "Смотрим, какие условия уже известны и какие ещё нужно уточнить до заявки.",
  "Сверяем кредит с выбранным объектом: что стыкуется, а что пока только предполагается.",
  "В сложной ситуации разбираем вопрос. Решение банка этим разбором не заменяется.",
];

export default function MortgagePage() {
  return (
    <div className="home-concept">
      <header className="concept-hero">
        <p className="public-kicker">До заявки в банк</p>
        <h1>Ипотека</h1>
        <p className="public-lead">
          Помогаем понять условия кредитования и сложную ситуацию до подачи
          заявки. Это не одобрение банка и не обещание ставки.
        </p>
      </header>

      <ExpertPortrait
        src={brandAssets.experts.mortgage}
        width={1024}
        height={1536}
      />

      <figure className="direction-page-visual">
        <BrandImage
          src={brandAssets.mortgage}
          alt="Иллюстрация документов по покупке жилья"
          width={1600}
          height={1200}
        />
      </figure>

      <section className="concept-plain" aria-label="Чем помогаем">
        <h2>Чем помогаем сейчас</h2>
        <ul className="public-list">
          {help.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Программы банков, семейная ипотека, рефинансирование и расчёты в этот
          раздел ещё не выложены. Сейчас здесь нет каталога ставок и нет
          готового расчёта платежа.
        </p>
        <p>Объём, срок и стоимость согласуем до начала.</p>
        <DirectionContacts />
      </section>
    </div>
  );
}
