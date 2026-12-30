import type { Metadata } from "next";
import Link from "next/link";

import { brandAssets } from "../../../src/site-content/brand-assets";
import { publicProfile } from "../../../src/site-content/public-profile";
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

const vacancyScenarios = [
  {
    scenario: "12 оплаченных месяцев",
    receipts: "960 000 ₽",
    difference: "—",
  },
  {
    scenario: "2 месяца простоя",
    receipts: "800 000 ₽",
    difference: "−160 000 ₽",
  },
  {
    scenario: "4 месяца простоя",
    receipts: "640 000 ₽",
    difference: "−320 000 ₽",
  },
] as const;

const documentsBeforeDeposit = [
  "Кадастровый номер и выписку ЕГРН. Сверю помещение и проверю обременения.",
  "Договор аренды с приложениями. Проверю срок, право досрочного выхода, уведомление и арендные каникулы.",
  "Подтверждения платежей и расходы собственника. Сверю, сколько поступает фактически и кто оплачивает содержание.",
  "Планировку и документы по входу и коммуникациям. Проверю, кому ещё может подойти помещение и сколько будет стоить его переоборудование.",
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
      </section>

      <section
        id="tula-kutuzova-45b"
        className="concept-plain investment-case"
        aria-labelledby="tula-kutuzova-45b-title"
      >
        <h2 id="tula-kutuzova-45b-title">
          Помещение с арендатором в Туле. Что изменится, если он съедет?
        </h2>
        <p>
          В двух объявлениях совпадают адрес и площадь. В одном просят 13,8 млн
          ₽, в другом — 12,6 млн ₽. До аванса я сверю, относятся ли обе цены к
          одному помещению.
        </p>
        <p className="investment-case-date">
          Дата сверки открытых источников — 31 декабря 2026 года, МСК.
        </p>

        <h3>Что известно из открытых источников</h3>
        <p>
          Тула, улица Кутузова, 45Б. Помещение 93,2 м², первый этаж. В карточке
          за 13,8 млн ₽ указан магазин «Красное & Белое». Заявленная плата — 80
          000 ₽ в месяц. В карточке указан срок аренды до августа 2031 года.{" "}
          <a
            href="https://ru.m2bomber.com/obj/1414247994/view/commercial-sell/tula-164-2538203/prodaetsa-pomesenie-svobodnogo-naznacenia-932-m"
            rel="noreferrer"
            target="_blank"
          >
            Объявление с условиями аренды
          </a>
          .
        </p>
        <p>
          Во второй карточке за 12,6 млн ₽ указаны те же адрес, площадь и этаж.
          Разница — 1,2 млн ₽, или 15 заявленных месячных платежей. Я запрошу
          кадастровый номер, чтобы сверить объект и уточнить действующую цену.{" "}
          <a
            href="https://cre.mirkvartir.ru/371036066/"
            rel="noreferrer"
            target="_blank"
          >
            Карточка с ценой 12,6 млн ₽
          </a>
          .
        </p>
        <p>
          Магазин указан по этому адресу и в городском справочнике. Для этого
          разбора договор аренды и подтверждения оплаты не предоставлялись.{" "}
          <a
            href="https://mestam.info/ru/tula/address/kutuzova-45b"
            rel="noreferrer"
            target="_blank"
          >
            Справочник по адресу
          </a>
          .
        </p>

        <h3>Что меняет простой</h3>
        <p>
          Это условные сценарии на первые 12 месяцев. Расчёт основан на
          заявленной плате 80 000 ₽ в месяц. После простоя предполагаю сдачу по
          той же ставке. Срок поиска нового арендатора пока неизвестен.
        </p>
        <table className="investment-case-table">
          <caption>Условные сценарии на первые 12 месяцев</caption>
          <thead>
            <tr>
              <th scope="col">Сценарий</th>
              <th scope="col">Арендные поступления за 12 месяцев</th>
              <th scope="col">Разница с годом без простоя</th>
            </tr>
          </thead>
          <tbody>
            {vacancyScenarios.map((row) => (
              <tr key={row.scenario}>
                <th scope="row">{row.scenario}</th>
                <td>{row.receipts}</td>
                <td>{row.difference}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Из поступлений предстоит вычесть расходы собственника, налоги и
          платежи по кредиту, если он используется. На смену арендатора могут
          потребоваться ремонт, комиссия и время без оплаты.
        </p>

        <h3>Что я запрошу до аванса</h3>
        <ul className="public-list">
          {documentsBeforeDeposit.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h3>Когда я вернусь к вопросу о цене</h3>
        <p>
          Сначала установлю кадастровый номер помещения и уточню цену у
          продавца. Затем сверю договор и фактические платежи. До этого я бы
          оставила аванс на паузе. Если договор допускает быстрый выход,
          пересчитаю расходы и время до нового платежа.
        </p>
        <p>
          Есть своё помещение на примете? Пришлите адрес или ссылку на
          объявление. Я скажу, какие документы запрошу и что войдёт в письменный
          разбор.
        </p>
        <p className="public-hero-actions">
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Запросить разбор объекта
          </Link>
        </p>
      </section>

      <section
        className="concept-plain"
        aria-labelledby="invest-first-step-title"
      >
        <h2 id="invest-first-step-title">Первый шаг</h2>
        <p>
          Пришлите тип объекта, город, срок и какую задачу должен решить
          капитал. Объём, срок и стоимость согласую до начала.
        </p>
        <DirectionContacts />
      </section>
    </div>
  );
}
