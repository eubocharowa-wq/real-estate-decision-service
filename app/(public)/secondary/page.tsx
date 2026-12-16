import type { Metadata } from "next";
import Link from "next/link";

import { brandAssets } from "../../../src/site-content/brand-assets";
import { publicProfile } from "../../../src/site-content/public-profile";
import { BrandImage } from "../brand-media";
import { CommunitySubscribe } from "../community-subscribe";
import { commercialRobots, DirectionContacts } from "../direction-page";
import {
  RestoreSecondarySection,
  SecondarySectionLink,
} from "./section-link";

export const metadata: Metadata = {
  title: "Вторичное жильё — Основание",
  description:
    "Помогу определить обоснованную стоимость квартиры, проверить документы и согласовать условия сделки. Если покупка зависит от продажи вашей квартиры, выстрою последовательность расчётов и переезда.",
  robots: commercialRobots,
};

const secondaryIllustrationCaption =
  "Изображение носит иллюстративный характер";

const purposes = [
  {
    title: "Для собственного проживания",
    text: "Планировка, свет, шум, подъезд и ежедневный путь важнее свежего ремонта.",
  },
  {
    title: "Для сдачи в аренду",
    text: "Оцениваю, кто может снять квартиру, в каком она состоянии и какие расходы останутся у собственника.",
  },
  {
    title: "С расчётом на последующую перепродажу",
    text: "Смотрю перепланировку, цену входа и дом: что может ограничить следующую сделку. Сама перепродажа не обещается.",
  },
] as const;

const checks = [
  {
    title: "Стоимость аналогичных квартир",
    text: "Сопоставляю цену с похожими предложениями. Расхождение даёт основание для переговоров, но не обещает скидку.",
  },
  {
    title: "Состояние квартиры и дома",
    text: "Квартира, подъезд и дом в том виде, в каком их можно осмотреть. Визуальный осмотр не заменяет техническое обследование.",
  },
  {
    title: "Вложения после покупки",
    text: "Отделка, замена оборудования и другие расходы, которые не входят в цену и останутся после сделки.",
  },
  {
    title: "История собственности",
    text: "Как возникало право и как квартира переходила к нынешнему собственнику.",
  },
  {
    title: "Кому принадлежит квартира",
    text: "Собственники, ограничения и права третьих лиц. Разбор документов не является юридическим заключением и не является гарантией абсолютной юридической безопасности.",
  },
  {
    title: "Перепланировка",
    text: "Совпадает ли фактическая планировка с документами и чем это может помешать ипотеке или следующей продаже.",
  },
  {
    title: "Расчёты и передача квартиры",
    text: "Задаток, порядок оплаты, срок освобождения и что передаётся вместе с квартирой.",
  },
] as const;

const buyerResults = [
  "Сопоставление цены с аналогичными квартирами и перечень вложений после покупки.",
  "Замечания по состоянию квартиры, дома и перепланировке.",
  "Вопросы по собственникам, ограничениям и порядку расчётов до задатка.",
] as const;

const sellerResults = [
  "Обоснование стартовой цены по конкурирующим предложениям, без обещания суммы и срока.",
  "Что подготовить в квартире и в документах до первого показа.",
  "Порядок показов, переговоров, расчётов и передачи.",
] as const;

const linkedResults = [
  "Размер доплаты между ценой продажи и ценой покупки. Это расчёт, а не гарантия, что сделка состоится.",
  "Сроки расчётов, освобождения и переезда для обеих квартир.",
  "Какие обязательства можно принимать до продажи имеющейся квартиры, а какие только после неё.",
] as const;

export default function SecondaryHousingPage() {
  return (
    <div className="secondary-page">
      <RestoreSecondarySection />
      <section className="secondary-hero" aria-labelledby="secondary-title">
        <div className="secondary-hero-copy">
          <h1 id="secondary-title">
            Покупка и продажа квартир на вторичном рынке
          </h1>
          <div className="secondary-hero-text">
            <p>
              Помогу определить обоснованную стоимость квартиры, проверить
              документы и согласовать условия сделки.
            </p>
            <p>
              Если покупка нового жилья зависит от продажи вашей квартиры,
              выстрою последовательность расчётов и переезда.
            </p>
          </div>
        </div>
        <div className="secondary-hero-action">
          <SecondarySectionLink section="buy" className="button button-primary">
            Купить квартиру
          </SecondarySectionLink>
          <SecondarySectionLink
            section="sell"
            className="button button-secondary"
          >
            Продать квартиру
          </SecondarySectionLink>
          <SecondarySectionLink
            section="linked"
            className="button button-secondary"
          >
            Продать и купить другую
          </SecondarySectionLink>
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
        className="secondary-band secondary-band-navy"
        id="buy"
        aria-labelledby="secondary-buy"
      >
        <div className="secondary-wrap">
          <div className="secondary-split">
            <figure className="secondary-photo">
              <BrandImage
                src={brandAssets.secondaryScenes.purpose}
                alt="Ночной город у реки: огни домов, набережная и теплоход"
                width={1200}
                height={900}
              />
              <figcaption>{secondaryIllustrationCaption}</figcaption>
            </figure>
            <div>
              <h2 id="secondary-buy">
                Как цель покупки влияет на выбор квартиры
              </h2>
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
          <h2 id="secondary-checks">
            Что необходимо проверить до внесения задатка
          </h2>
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
          <div className="secondary-split secondary-result">
            <div>
              <h2>Что получает покупатель</h2>
              <ol className="secondary-outcomes">
                {buyerResults.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
            <figure className="secondary-photo">
              <BrandImage
                src={brandAssets.secondaryScenes.buyerResult}
                alt="Светлая спальня с синим покрывалом и панорамным окном"
                width={1200}
                height={900}
              />
              <figcaption>{secondaryIllustrationCaption}</figcaption>
            </figure>
          </div>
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
            <h3>Стартовая цена</h3>
            <p>
              Обосновываю цену, с которой можно выходить на рынок. Это не
              банковская оценка и не обещание суммы.
            </p>
            <h3>Конкурирующие предложения</h3>
            <p>
              Сравниваю квартиру с тем, что уже продаётся рядом: состав
              предложения, состояние и условия, которые влияют на выбор
              покупателя.
            </p>
            <h3>Подготовка квартиры и документов</h3>
            <p>
              До показов определяю, кому принадлежит квартира, какие есть
              ограничения и чего не хватает в документах. Отдельно согласовываю,
              что стоит подготовить в самой квартире.
            </p>
            <h3>Показы и переговоры</h3>
            <p>
              Организую показы и переговоры о цене и условиях. Срок продажи и
              цена не гарантируются.
            </p>
            <h3>Расчёты и передача</h3>
            <p>
              Согласовываю задаток, порядок оплаты, срок освобождения и состав
              того, что передаётся покупателю.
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
              src={brandAssets.secondaryScenes.sale}
              alt="Солнечная кухня с синими фасадами, деревянным столом и тюльпанами"
              width={1200}
              height={900}
            />
            <figcaption>{secondaryIllustrationCaption}</figcaption>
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
              alt="Семья с дочерью за завтраком у окна"
              width={1200}
              height={900}
            />
            <figcaption>{secondaryIllustrationCaption}</figcaption>
          </figure>
          <div>
            <h2 id="secondary-linked">
              Как согласовать продажу, покупку и переезд
            </h2>
            <p>
              Когда покупка следующей квартиры зависит от продажи имеющейся,
              важно заранее согласовать условия обеих сделок.
            </p>
            <p>
              Рассчитаю необходимую доплату, сопоставлю сроки расчётов и
              передачи квартир. Определю, какие обязательства можно принимать
              на каждом этапе.
            </p>
            <p>
              <Link className="secondary-card-link" href="/expert-review">
                Перейти к сложным сделкам
              </Link>
            </p>
            <h3>Что получает клиент</h3>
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
        <div className="secondary-wrap secondary-split secondary-contact">
          <figure className="secondary-photo">
            <BrandImage
              src={brandAssets.secondaryScenes.contact}
              alt="Вечерний город: небоскрёбы на фоне заката, вид из окна"
              width={1200}
              height={900}
            />
            <figcaption>{secondaryIllustrationCaption}</figcaption>
          </figure>
          <div className="secondary-contact-copy">
            <p>Объём, срок и стоимость работы согласуем до начала.</p>
            <DirectionContacts />
          </div>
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
