import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import {
  brandAssets,
  illustrationCaption,
} from "../../../src/site-content/brand-assets";
import { publicProfile } from "../../../src/site-content/public-profile";
import { BrandImage } from "../brand-media";
import { CommunitySubscribe } from "../community-subscribe";
import { commercialRobots, DirectionContacts } from "../direction-page";

export const metadata: Metadata = {
  title: "Вторичное жильё — Основание",
  description:
    "Елена Бочарова разбирает покупку, продажу и переход из одной квартиры в другую: цель, сравнение, цена, документы и расчёты до передачи денег. Это не каталог объявлений.",
  robots: commercialRobots,
};

const tasks = [
  {
    title: "Покупаю квартиру",
    text: "Сначала цель: жить, сдавать или продать позже.",
    href: "#buy",
    icon: "buy",
  },
  {
    title: "Продаю квартиру",
    text: "Ориентир цены, документы и порядок продажи.",
    href: "#sell",
    icon: "sell",
  },
  {
    title: "Продаю и покупаю",
    text: "Какая из двух сделок идёт первой и где они стыкуются.",
    href: "#linked",
    icon: "exchange",
  },
] as const;

const purposes = [
  {
    title: "Жить",
    text: "Планировка, свет, шум, подъезд и ежедневный маршрут важнее свежего ремонта.",
  },
  {
    title: "Сдавать",
    text: "Смотрю, кто может снять квартиру, в каком она состоянии и какие расходы останутся на собственнике.",
  },
  {
    title: "Продать позже",
    text: "Смотрю, что может помешать следующей сделке: перепланировка, цена входа и сам дом.",
  },
] as const;

const checks = [
  {
    title: "Квартира и дом",
    text: "Планировка, видимое состояние, подъезд, двор и то, что можно увидеть без технического обследования.",
  },
  {
    title: "Цена",
    text: "Похожие предложения и расходы, которые не входят в цену и останутся после покупки.",
  },
  {
    title: "Права и документы",
    text: "Кто продаёт, как возникло право, обременения и совпадает ли планировка с документами.",
  },
  {
    title: "Расчёты и передача",
    text: "Задаток, порядок оплаты, срок освобождения и что остаётся в квартире.",
  },
] as const;

const buyerResults = [
  "Цель покупки и то, какие условия из неё следуют.",
  "Сравнение нескольких квартир по одному списку, а не по фотографиям объявлений.",
  "Что проверить до задатка и передачи денег.",
] as const;

const sellerResults = [
  "Диапазон цены для переговоров, без обещания суммы.",
  "Какие документы нужны до показов и задатка.",
  "Порядок продажи: показ, переговоры, расчёты, освобождение и передача.",
] as const;

const linkedResults = [
  "Какая операция идёт первой и от чего это зависит.",
  "Где стыкуются сроки, деньги и передача обеих квартир.",
  "Что оставить в обычной продаже, а что разобрать как сложную сделку.",
] as const;

const linkedSteps = [
  "Своя квартира: кто покупатель, откуда придут деньги и когда её нужно освободить.",
  "Следующая квартира: что можно фиксировать, пока своя ещё не продана.",
  "Стык двух дат: задатки, ипотека, если она есть, выезд и въезд.",
] as const;

function LineIcon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  const paths: Record<string, ReactNode> = {
    buy: (
      <>
        <path d="M4 10.5 12 4l8 6.5" />
        <path d="M6 9.5V20h12V9.5" />
      </>
    ),
    sell: (
      <>
        <path d="M4 12h10" />
        <path d="m11 8 4 4-4 4" />
        <path d="M18 5v14" />
      </>
    ),
    exchange: (
      <>
        <path d="M7 7h11l-3-3" />
        <path d="M17 17H6l3 3" />
      </>
    ),
  };
  return (
    <svg className="secondary-icon" {...common}>
      {paths[name]}
    </svg>
  );
}

export default function SecondaryHousingPage() {
  return (
    <div className="secondary-page">
      <section className="secondary-hero" aria-labelledby="secondary-title">
        <div className="secondary-hero-copy">
          <h1 id="secondary-title">
            Вторичное жильё. Купить, продать или сменить одну квартиру на
            другую.
          </h1>
          <div className="secondary-hero-text">
            <p>
              Разберу квартиру и дом, цену, права и порядок расчётов до задатка
              и передачи денег. Каталога объявлений здесь нет.
            </p>
          </div>
        </div>
        <div className="secondary-hero-action">
          <a className="button button-primary" href="#buy">
            Покупаю квартиру
          </a>
          <a className="button button-secondary" href="#sell">
            Продаю квартиру
          </a>
          <a className="button button-secondary" href="#linked">
            Продаю и покупаю
          </a>
        </div>
        <figure className="secondary-hero-portrait">
          <BrandImage
            src={brandAssets.portrait}
            alt="Елена Бочарова"
            width={1200}
            height={1500}
            priority
          />
        </figure>
        <div className="secondary-facts">
          <p className="secondary-expert-name">{publicProfile.name}</p>
          <p>{publicProfile.experience}.</p>
          <p>{publicProfile.education}.</p>
        </div>
      </section>

      <section
        className="secondary-band secondary-band-light"
        aria-labelledby="secondary-tasks"
      >
        <div className="secondary-wrap">
          <h2 id="secondary-tasks">Три разные задачи</h2>
          <ul className="secondary-situation-grid">
            {tasks.map((task) => (
              <li key={task.href}>
                <a className="secondary-situation" href={task.href}>
                  <LineIcon name={task.icon} />
                  <h3>{task.title}</h3>
                  <p>{task.text}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="secondary-band secondary-band-navy"
        id="buy"
        aria-labelledby="secondary-buy"
      >
        <div className="secondary-wrap">
          <div className="secondary-split">
            <figure className="secondary-photo">
              <BrandImage
                src={brandAssets.secondaryScenes.entrance}
                alt="Вход в квартиру с лестничной площадки: дверь, перила и вид в прихожую. Это не объявление конкретной квартиры"
                width={1200}
                height={900}
              />
              <figcaption>{illustrationCaption}</figcaption>
            </figure>
            <div>
              <h2 id="secondary-buy">Сначала цель покупки</h2>
              <ul className="secondary-purpose-list">
                {purposes.map((item) => (
                  <li key={item.title}>
                    <article className="secondary-check">
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </article>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <h2 id="secondary-compare">Как сравниваю варианты</h2>
          <p className="secondary-lead">
            Беру несколько квартир под выбранную цель и смотрю их по одному
            списку. Красивая фотография объявления в сравнение не входит.
          </p>
          <h2 id="secondary-checks">До передачи денег</h2>
          <ul className="secondary-check-grid">
            {checks.map((item) => (
              <li key={item.title}>
                <article className="secondary-check">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </li>
            ))}
          </ul>
          <p>
            Разбор документов не является юридическим заключением и не является
            гарантией абсолютной юридической безопасности. Визуальный осмотр не
            заменяет техническое обследование.
          </p>
          <h2>Что получает покупатель</h2>
          <ol className="secondary-outcomes">
            {buyerResults.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p>
            Квартира уже выбрана — пришлите ссылку на объявление или адрес.
            Условия кредита зависят от программы банка и самой квартиры. Решение
            об одобрении принимает банк.
          </p>
          <p>
            <Link className="secondary-card-link" href="/mortgage">
              Подробнее об ипотеке
            </Link>
          </p>
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Обсудить покупку
          </Link>
        </div>
      </section>

      <section
        className="secondary-band secondary-band-light"
        id="sell"
        aria-labelledby="secondary-sale"
      >
        <div className="secondary-wrap secondary-split">
          <div>
            <h2 id="secondary-sale">Продажа своей квартиры</h2>
            <h3>Ценовой ориентир</h3>
            <p>
              Сравниваю квартиру с похожими предложениями и называю диапазон, от
              которого можно вести переговоры. Это не банковская оценка и не
              обещание суммы.
            </p>
            <h3>Документы</h3>
            <p>
              До показов смотрю, кто в праве, есть ли обременения и совпадает ли
              планировка с документами.
            </p>
            <h3>Порядок продажи</h3>
            <p>
              Показы, переговоры, задаток, расчёты, срок освобождения и передача
              квартиры. Срок продажи и цена не гарантируются.
            </p>
            <h3>Что получает продавец</h3>
            <ol className="secondary-outcomes">
              {sellerResults.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <Link
              className="button button-primary"
              href={publicProfile.contactsHref}
            >
              Обсудить продажу
            </Link>
          </div>
          <figure className="secondary-photo">
            <BrandImage
              src={brandAssets.secondaryScenes.emptyRoom}
              alt="Пустая комната с окном и батареей перед продажей. Это не объявление конкретной квартиры"
              width={1200}
              height={900}
            />
            <figcaption>{illustrationCaption}</figcaption>
          </figure>
        </div>
      </section>

      <section
        className="secondary-band secondary-band-deep"
        id="linked"
        aria-labelledby="secondary-linked"
      >
        <div className="secondary-wrap secondary-split">
          <figure className="secondary-photo">
            <BrandImage
              src={brandAssets.secondaryScenes.move}
              alt="Машина с вещами у жилого дома: одна квартира уже позади, другая ещё впереди. Это не конкретный адрес"
              width={1200}
              height={900}
            />
            <figcaption>{illustrationCaption}</figcaption>
          </figure>
          <div>
            <h2 id="secondary-linked">
              Продажа одной квартиры и покупка другой
            </h2>
            <p>
              Это две операции. Сначала определяю, какая идёт первой, и не
              складываю их в одну сделку.
            </p>
            <ol className="secondary-outcomes">
              {linkedSteps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <p>
              Встречная продажа, доли, несколько собственников или материнский
              капитал меняют порядок. Это отдельный разбор, не обычная покупка.
            </p>
            <p>
              <Link className="secondary-card-link" href="/expert-review">
                Перейти к сложным сделкам
              </Link>
            </p>
            <h3>Что получает человек в двух сделках</h3>
            <ol className="secondary-outcomes">
              {linkedResults.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
            <Link
              className="button button-primary"
              href={publicProfile.contactsHref}
            >
              Обсудить две сделки
            </Link>
          </div>
        </div>
      </section>

      <section
        className="secondary-band secondary-band-light"
        aria-label="Как связаться"
      >
        <div className="secondary-wrap">
          <p>Объём, срок и стоимость работы согласуем до начала.</p>
          <DirectionContacts />
        </div>
      </section>

      <CommunitySubscribe
        title="Квартиры, документы и порядок сделки"
        text="Покупка, продажа, переход из одной квартиры в другую, ипотека и практические разборы."
        titleId="secondary-subscribe"
      />
    </div>
  );
}
