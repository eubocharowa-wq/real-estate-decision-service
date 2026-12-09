import type { Metadata } from "next";

import { brandAssets } from "../../../src/site-content/brand-assets";
import { publicProfile } from "../../../src/site-content/public-profile";
import { BrandCover, ExpertPortrait } from "../brand-media";

export const metadata: Metadata = {
  title: "Новостройки — Основание",
  description:
    "Елена Бочарова помогает выбрать новостройку: сравнить застройщиков, планировки и условия покупки до брони. Тула и Тульская область — первый регион наполнения каталога.",
  robots: { index: false, follow: false },
};

const help = [
  "Подбираем, какой комплекс смотреть под бюджет, район и срок.",
  "Сравниваем планировку, отделку и то, что входит в названную цену.",
  "Разбираем бронь и договор: что уже зафиксировано и что пока только обещано.",
  "Смотрим, стыкуется ли ипотека с этим объектом. Это не одобрение банка.",
];

export default function NewBuildingsGuidePage() {
  return (
    <div className="home-concept">
      <BrandCover
        src={brandAssets.newBuildingsCover}
        alt="Иллюстрация новой жилой застройки"
        width={1920}
        height={1080}
        bleed
      />
      <header className="concept-hero">
        <p className="public-kicker">{publicProfile.brand}</p>
        <h1>Новостройки</h1>
        <p className="public-lead">
          Помогаем выбрать жилой комплекс и сравнить застройщиков, планировки и
          условия покупки до брони. Это работа эксперта с вашей задачей, а не
          каталог объявлений.
        </p>
      </header>

      <ExpertPortrait
        src={brandAssets.experts.newBuildings}
        width={1086}
        height={1448}
      />

      <section className="concept-plain" aria-label="Чем помогаем">
        <h2>Чем помогаем</h2>
        <ul className="public-list">
          {help.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Тула и Тульская область — первый регион наполнения каталога, а не
          ограничение географии проекта. Объём, срок и стоимость согласуем до
          начала.
        </p>
      </section>

      <section className="concept-plain" aria-label="Результат">
        <h2>Что вы получаете</h2>
        <p>
          Понятно, какой комплекс рассматривать, чем варианты отличаются и что
          проверить до брони. Жилые комплексы списком на продажу здесь не
          выложены: разбираем ваш выбор, а не ленту объявлений.
        </p>
        <div className="public-hero-actions">
          <a
            className="button button-primary"
            href={publicProfile.telegram.href}
          >
            {publicProfile.telegram.label}
          </a>
          <a
            className="button button-secondary"
            href={publicProfile.phone.href}
          >
            {publicProfile.phone.label}
          </a>
        </div>
      </section>
    </div>
  );
}
