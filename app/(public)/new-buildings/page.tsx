import type { Metadata } from "next";
import Link from "next/link";

import { publicProfile } from "../../../src/site-content/public-profile";

export const metadata: Metadata = {
  title: "Гид по новостройкам Тулы — Основание",
  description:
    "Раздел о новостройках Тулы. Каталог жилых комплексов ещё не опубликован: объекты не показываются, пока сведения не проверены.",
  robots: { index: false, follow: false },
};

const later = [
  "Каталог жилых комплексов",
  "Карточки застройщиков",
  "Сравнения комплексов и планировок",
  "Экспертные обзоры",
  "Анализ районов",
  "Ипотечные предложения по конкретным объектам",
];

export default function NewBuildingsGuidePage() {
  return (
    <div className="home-concept">
      <header className="concept-hero">
        <p className="public-kicker">Новостройки</p>
        <h1>Гид по новостройкам Тулы</h1>
        <p className="public-lead">
          Здесь будет разбор новостроек Тулы: что сравнивать у застройщика, в
          планировке и в условиях покупки. Каталога на этой странице нет. Мы не
          показываем жилые комплексы, пока сведения о них не проверены.
        </p>
      </header>

      <section className="concept-plain" aria-label="Что появится в гиде">
        <h2>Что появится в гиде</h2>
        <p>
          Список ниже — состав будущего раздела, а не объекты, которые уже можно
          выбрать.
        </p>
        <ul className="public-list">
          {later.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="concept-plain" aria-label="Что можно сделать сейчас">
        <h2>Что можно сделать сейчас</h2>
        <p>
          Напишите название комплекса, если оно уже есть, район, бюджет и что
          смущает: срок, планировка, отделка или условия покупки. Документы в
          первое сообщение присылать не нужно.
        </p>
        <p>
          Тула и Тульская область — первая территория проекта. Это не обещание,
          что на сайте уже собран весь рынок новостроек.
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
          <Link
            className="button button-secondary"
            href={publicProfile.contactsHref}
          >
            Перейти к контактам
          </Link>
        </div>
      </section>
    </div>
  );
}
