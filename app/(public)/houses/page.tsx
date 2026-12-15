import type { Metadata } from "next";
import Link from "next/link";

import { brandAssets } from "../../../src/site-content/brand-assets";
import { publicProfile } from "../../../src/site-content/public-profile";
import { BrandImage } from "../brand-media";
import { CommunitySubscribe } from "../community-subscribe";
import { commercialRobots, DirectionContacts } from "../direction-page";
import { HouseSectionLink, RestoreHouseSection } from "./section-link";

export const metadata: Metadata = {
  title: "Дома — Основание",
  description:
    "Помогу выбрать готовый дом или оценить строительство на собственном участке. Сравню расходы до переезда, сроки и стоимость содержания. Тула и Тульская область — первый регион работы.",
  robots: commercialRobots,
};

const illustrationCaption = "Изображение носит иллюстративный характер";

const purposes = [
  {
    title: "Для постоянного проживания",
    text: "Планировка и число спален, отопление и вода, ежедневные поездки, школы, медицина, интернет и то, как дорога ведёт себя зимой.",
  },
  {
    title: "Для загородного отдыха",
    text: "Расстояние от города, окружение, приватность и то, как дом будет стоять, когда хозяев нет. Сезонное использование отдельно от постоянного.",
  },
  {
    title: "Для сдачи в аренду",
    text: "Расположение, насколько такой формат спрашивают, сезонность и расходы на содержание. Доходность не обещаю.",
  },
] as const;

const steps = [
  "Цель приобретения.",
  "Бюджет с учётом дополнительных расходов.",
  "Расположение.",
  "Характеристики дома и участка.",
  "Сравнение подходящих вариантов.",
] as const;

const inspections = [
  {
    title: "Дом и качество строительства",
    text: "Фундамент, стены, кровля, утепление и то, что видно без вскрытия. Визуальный осмотр не заменяет профессионального строительного обследования.",
  },
  {
    title: "Земельный участок",
    text: "Границы, площадь, назначение земли, где стоят строения, как устроен подъезд и какие есть ограничения на использование.",
  },
  {
    title: "Коммуникации",
    text: "Подключены ли фактически электричество, газ, вода, отопление и канализация. Какие работы ещё предстоят.",
  },
  {
    title: "Документы",
    text: "Права на дом и на участок, собственники, обременения и совпадает ли бумага с тем, что построено.",
  },
  {
    title: "Предстоящие расходы",
    text: "Ремонт, обслуживание оборудования, отопление, благоустройство и содержание участка после покупки.",
  },
] as const;

const buyerResults = [
  "Сравнение стоимости аналогичных предложений.",
  "Перечень выявленных вопросов и рисков.",
  "Ориентир по дополнительным расходам.",
  "Рекомендации по дальнейшим действиям.",
] as const;

const readyHouse = [
  "Стоимость дома и участка.",
  "Состояние здания и коммуникаций.",
  "Необходимый ремонт.",
  "Срок возможного переезда.",
  "Расходы на содержание.",
] as const;

const buildHouse = [
  "Приобретение или подготовка участка.",
  "Проектирование и комплектация.",
  "Фундамент, стены, кровля и окна.",
  "Инженерные системы.",
  "Подключение коммуникаций.",
  "Отделка и благоустройство.",
  "Сроки и дополнительные работы.",
] as const;

const mortgagePoints = [
  "Первоначальный взнос.",
  "Ежемесячная финансовая нагрузка.",
  "Требования банка к дому и участку.",
  "Требования к подрядчику, если дом ещё строится.",
  "Дополнительные расходы помимо платежа.",
] as const;

export default function HousesPage() {
  return (
    <div className="country-page">
      <RestoreHouseSection />
      <section className="country-hero" aria-labelledby="houses-title">
        <div className="country-hero-copy">
          <h1 id="houses-title">
            Загородные дома в Туле и Тульской области
          </h1>
          <div className="country-hero-text">
            <p>
              Помогу выбрать готовый дом или оценить перспективы строительства
              на собственном участке. Сравню расходы до переезда, сроки и
              стоимость дальнейшего содержания.
            </p>
            <p>
              Если вы планируете продажу, обсудим преимущества вашего дома и
              обоснованность его стоимости.
            </p>
          </div>
        </div>
        <div className="country-hero-action">
          <HouseSectionLink section="buy" className="button button-primary">
            Купить дом
          </HouseSectionLink>
          <HouseSectionLink section="sell" className="button button-secondary">
            Продать дом
          </HouseSectionLink>
          <HouseSectionLink section="build" className="button button-secondary">
            Построить дом
          </HouseSectionLink>
          <HouseSectionLink section="inspect" className="country-inline-link">
            Уже выбрали дом? Проверить перед покупкой
          </HouseSectionLink>
        </div>
        <figure className="country-hero-portrait">
          <BrandImage
            src={brandAssets.portrait}
            alt="Елена Бочарова"
            width={1200}
            height={1500}
            priority
          />
        </figure>
        <div className="country-facts">
          <p className="country-expert-name">{publicProfile.name}</p>
          <p>{publicProfile.experience}.</p>
          <p>{publicProfile.education}.</p>
        </div>
      </section>

      <section
        className="country-band country-band-navy"
        id="buy"
        aria-labelledby="houses-buy"
      >
        <div className="country-wrap">
          <div className="country-split">
            <figure className="country-photo">
              <BrandImage
                src={brandAssets.houseScenes.garden}
                alt="Кирпичный дом с деревянной террасой и садом: дорожка, газон, женщина и девочка"
                width={1200}
                height={900}
              />
              <figcaption>{illustrationCaption}</figcaption>
            </figure>
            <div>
              <h2 id="houses-buy">Каким должен быть дом для вашей семьи</h2>
              <ul className="country-purpose-list">
                {purposes.map((item) => (
                  <li key={item.title}>
                    <article className="country-check">
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </article>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <h2>Как идёт выбор</h2>
          <ol className="country-steps">
            {steps.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <Link className="button button-primary" href={publicProfile.contactsHref}>
            Обсудить покупку дома
          </Link>
        </div>
      </section>

      <section
        className="country-band country-band-light"
        id="inspect"
        aria-labelledby="houses-inspect"
      >
        <div className="country-wrap">
          <div className="country-split">
            <div>
              <h2 id="houses-inspect">
                Что необходимо выяснить до внесения задатка
              </h2>
              <p>
                В объявлении указано, что газ проходит по границе участка.
                Подключён ли сам дом? Какие работы предстоят и сколько
                дополнительно потребуется вложить?
              </p>
            </div>
            <figure className="country-photo">
              <BrandImage
                src={brandAssets.houseScenes.plot}
                alt="Кирпичный дом с участком, забором, навесом и машиной на парковке, вид сверху"
                width={1200}
                height={900}
              />
              <figcaption>{illustrationCaption}</figcaption>
            </figure>
          </div>
          <ul className="country-check-grid">
            {inspections.map((item) => (
              <li key={item.title}>
                <article className="country-check">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </li>
            ))}
          </ul>
          <h2>Что получает покупатель</h2>
          <ol className="country-outcomes">
            {buyerResults.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p>
            <Link className="country-card-link" href="/property-check">
              Перейти к выездной проверке
            </Link>
          </p>
          <Link className="button button-primary" href={publicProfile.contactsHref}>
            Обсудить выбранный дом
          </Link>
        </div>
      </section>

      <section
        className="country-band country-band-deep"
        id="sell"
        aria-labelledby="houses-sale"
      >
        <div className="country-wrap">
          <div className="country-split country-split-start">
            <figure className="country-photo">
              <BrandImage
                src={brandAssets.houseScenes.living}
                alt="Гостиная с камином и открытыми дверями в сад"
                width={1200}
                height={900}
              />
              <figcaption>{illustrationCaption}</figcaption>
            </figure>
            <div>
              <h2 id="houses-sale">
                Как определить стоимость дома с участком и подготовиться к
                продаже
              </h2>
              <p>
                Два дома одинаковой площади могут существенно отличаться по
                стоимости. На цену влияют расположение, характеристики участка,
                качество строительства, коммуникации и состояние объекта.
              </p>
            </div>
          </div>
          <h3>Конкурирующие предложения</h3>
            <p>
              Сравниваю дом с тем, что уже продаётся рядом: участок, дом,
              коммуникации и то, из-за чего покупатель выбирает один вариант.
            </p>
            <h3>Преимущества дома и участка</h3>
            <p>
              Что стоит назвать сразу: подъезд, инженерные сети, состояние
              построек и то, чем участок отличается от соседних.
            </p>
            <h3>Стартовая цена</h3>
            <p>
              Обосновываю цену выхода на рынок. Это не обещание суммы. Срок
              продажи и цена не гарантируются.
            </p>
            <h3>Документы</h3>
            <p>
              Права на дом и участок, собственники и то, чего не хватает до
              показов.
            </p>
            <h3>Подготовка к показам</h3>
            <p>Что привести в порядок в доме и на территории до первого визита.</p>
            <h3>Расчёты и передача</h3>
            <p>
              Задаток, порядок оплаты, срок освобождения и что передаётся
              вместе с домом и участком.
            </p>
            <p>
              Если после продажи нужна другая недвижимость, разберём
              последовательность двух сделок отдельно.
            </p>
            <p>
              <Link className="country-card-link" href="/expert-review">
                Перейти к сложным сделкам
              </Link>
            </p>
          <Link
            className="button button-primary"
            href={publicProfile.contactsHref}
          >
            Обсудить продажу дома
          </Link>
        </div>
      </section>

      <section
        className="country-band country-band-light"
        id="build"
        aria-labelledby="houses-build"
      >
        <div className="country-wrap">
          <div className="country-split">
            <div>
              <h2 id="houses-build">
                Купить готовый дом или построить собственный?
              </h2>
              <p>
                Чтобы сравнить эти варианты, необходимо понимать, сколько
                потребуется вложить до момента переезда и какие расходы
                возникнут впоследствии.
              </p>
            </div>
            <figure className="country-photo">
              <BrandImage
                src={brandAssets.houseScenes.construction}
                alt="Дом на этапе строительства: деревянные балки, блочные стены и остекление"
                width={1200}
                height={900}
              />
              <figcaption>{illustrationCaption}</figcaption>
            </figure>
          </div>
          <div className="country-compare">
            <article>
              <h3>Готовый дом</h3>
              <ul className="country-points">
                {readyHouse.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article>
              <h3>Строительство</h3>
              <ul className="country-points">
                {buildHouse.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
          <h2>Что входит в стоимость строительства</h2>
          <p>
            Предложения подрядчиков отличаются составом сметы, материалами и
            комплектацией. Смотрю, какие этапы оплачиваются и что написано в
            договоре, а какие работы остаются за его пределами.
          </p>
          <p>
            Сопоставлю предложения строительных компаний, выделю различия в
            комплектации и расходах. Покажу, какие работы необходимо учесть при
            расчёте бюджета до переезда.
          </p>
          <p>
            Это консультация по составу стоимости и условиям договора.
            Технический надзор и инженерные расчёты выполняет профильный
            специалист.
          </p>
          <Link className="button button-primary" href={publicProfile.contactsHref}>
            Обсудить строительство дома
          </Link>
        </div>
      </section>

      <section
        className="country-band country-band-navy"
        id="mortgage-terms"
        aria-labelledby="houses-mortgage"
      >
        <div className="country-wrap country-prose">
          <h2 id="houses-mortgage">
            Ипотека на покупку или строительство дома
          </h2>
          <p>
            Считаю нагрузку и смотрю, какие требования банк предъявляет к дому,
            участку и, при строительстве, к подрядчику. Ставки и условия
            программы беру только из проверенного источника. Решение об
            одобрении принимает банк.
          </p>
          <ul className="country-points">
            {mortgagePoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            <Link className="country-card-link" href="/mortgage">
              Подробнее об ипотеке
            </Link>
          </p>
        </div>
      </section>

      <section
        className="country-band country-band-light"
        aria-labelledby="houses-close"
      >
        <div className="country-wrap country-split">
          <figure className="country-photo">
            <BrandImage
              src={brandAssets.houseScenes.terrace}
              alt="Деревянная терраса дома вечером: кресла, ступени и сад"
              width={1200}
              height={900}
            />
            <figcaption>{illustrationCaption}</figcaption>
          </figure>
          <div>
            <h2 id="houses-close">Обсудим ваш будущий дом</h2>
            <p>
              Присматриваете дом, планируете строительство или готовитесь к
              продаже?
            </p>
            <p>
              Пришлите ссылку на объявление, предложение подрядчика или
              расскажите о своей ситуации.
            </p>
            <p>
              Определим, с чего начать и какие вопросы необходимо решить в
              первую очередь.
            </p>
            <p>Объём, срок и стоимость работы согласуем заранее.</p>
            <p>
              Первый регион работы — Тула и Тульская область. Возможность
              сопровождения в других регионах обсуждается индивидуально.
            </p>
            <DirectionContacts />
          </div>
        </div>
      </section>

      <CommunitySubscribe
        title="Разбираемся в недвижимости вместе"
        text="Загородные дома, земельные участки, строительство, документы и практические рекомендации."
        titleId="houses-subscribe"
      />
    </div>
  );
}
