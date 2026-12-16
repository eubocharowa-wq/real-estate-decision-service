import type { Metadata } from "next";
import Link from "next/link";

import { brandAssets } from "../../../src/site-content/brand-assets";
import { publicProfile } from "../../../src/site-content/public-profile";
import { BrandImage } from "../brand-media";
import { CommunitySubscribe } from "../community-subscribe";
import { commercialRobots, DirectionContacts } from "../direction-page";
import { LandSectionLink, RestoreLandSection } from "./section-link";

export const metadata: Metadata = {
  title: "Земельные участки — Основание",
  description:
    "Помогу выбрать, проверить или подготовить к продаже земельный участок. Разберу документы, ограничения, подключение коммуникаций и расходы на освоение.",
  robots: commercialRobots,
};

const illustrationCaption = "Изображение носит иллюстративный характер";

const purposes = [
  {
    title: "Для строительства жилого дома",
    text: "Поместится ли дом нужной площади и планировки, где встанут постройки, как подъедет техника, что с коммуникациями и с инфраструктурой рядом.",
  },
  {
    title: "Для загородного отдыха",
    text: "Окружение, расстояние от города, приватность, доезд в сезон, возможности благоустройства и расходы на содержание территории.",
  },
  {
    title: "Для бизнеса и инвестиций",
    text: "Совпадает ли земля с предполагаемым проектом, что на ней можно делать, какие ограничения уже видны и каких затрат потребует освоение.",
  },
] as const;

const inspections = [
  {
    title: "Права на землю и документы",
    text: "Собственники, основания возникновения права, обременения и права третьих лиц.",
  },
  {
    title: "Назначение и возможности использования",
    text: "Категория земель, вид разрешённого использования, территориальная зона, градостроительные требования, охранные и другие ограничительные зоны.",
  },
  {
    title: "Границы и особенности участка",
    text: "Сведения ЕГРН, площадь, конфигурация, фактическое расположение ограждений, рельеф и видимые признаки подтопления.",
  },
  {
    title: "Подъезд и коммуникации",
    text: "Фактический и правовой доступ к участку, электричество, газ, вода, канализация, доступная мощность и условия подключения.",
  },
  {
    title: "Расположение и окружение",
    text: "Соседние объекты, дороги, инфраструктура, окружающая застройка и возможные источники неудобств.",
  },
] as const;

const buyerResults = [
  "Сравнение характеристик земельных участков.",
  "Перечень выявленных ограничений.",
  "Оценку обоснованности стоимости.",
  "Перечень дополнительных расходов.",
  "Вопросы, требующие подтверждения.",
  "Рекомендации по дальнейшим действиям.",
] as const;

const plotOne = [
  "Ниже стоимость приобретения.",
  "Требуется подготовка территории.",
  "Необходимо организовать подъезд.",
  "Условия подключения сетей предстоит выяснить.",
] as const;

const plotTwo = [
  "Выше стоимость приобретения.",
  "Территория подготовлена.",
  "Обустроен въезд.",
  "Электричество подключено.",
] as const;

const businessUses = [
  "Коммерческая недвижимость.",
  "Гостиничные проекты и загородные комплексы.",
  "Базы отдыха и туристические объекты.",
  "Складские и производственные помещения.",
  "Жилищное строительство.",
] as const;

const investmentPoints = [
  "Обоснованность стоимости приобретения.",
  "Существующий и потенциальный спрос.",
  "Возможные сценарии использования.",
  "Расходы на освоение и содержание.",
  "Факторы, влияющие на ликвидность.",
  "Возможности последующей продажи.",
  "Риски и обстоятельства, ограничивающие проект.",
] as const;

const financePoints = [
  "Приобретение земли за собственные средства.",
  "Возможность использования ипотечных программ.",
  "Покупка участка с последующим строительством.",
  "Требования банка к земле и проекту.",
  "Первоначальный взнос и дополнительные расходы.",
] as const;

export default function LandPage() {
  return (
    <div className="land-page">
      <RestoreLandSection />
      <section className="land-hero" aria-labelledby="land-title">
        <div className="land-hero-copy">
          <h1 id="land-title">
            Покупка, продажа и проверка земельных участков
          </h1>
          <div className="land-hero-text">
            <p>
              Планируете строительство дома, развитие бизнеса или приобретение
              земли для инвестиций?
            </p>
            <p>
              Помогу определить, насколько участок соответствует вашим планам.
              Проверю документы, ограничения и условия подключения
              коммуникаций. Оценю предстоящие расходы на освоение территории.
            </p>
            <p>
              Если вы собственник, обсудим преимущества участка и
              обоснованность его стоимости.
            </p>
          </div>
        </div>
        <div className="land-hero-action">
          <LandSectionLink section="buy" className="button button-primary">
            Купить участок
          </LandSectionLink>
          <LandSectionLink section="sell" className="button button-secondary">
            Продать участок
          </LandSectionLink>
          <LandSectionLink
            section="business"
            className="button button-secondary"
          >
            Земля для бизнеса и инвестиций
          </LandSectionLink>
          <LandSectionLink section="inspect" className="land-inline-link">
            Уже выбрали участок? Проверить перед покупкой
          </LandSectionLink>
        </div>
        <figure className="land-hero-portrait">
          <BrandImage
            src={brandAssets.portrait}
            alt="Елена Бочарова"
            width={1200}
            height={1500}
            priority
          />
        </figure>
        <div className="land-facts">
          <p className="land-expert-name">{publicProfile.name}</p>
          <p>{publicProfile.experience}.</p>
          <p>{publicProfile.education}.</p>
        </div>
      </section>

      <section
        className="land-band land-band-navy"
        id="buy"
        aria-labelledby="land-buy"
      >
        <div className="land-wrap">
          <div className="land-split">
            <figure className="land-scene">
              <BrandImage
                src={brandAssets.landScenes.view}
                alt="Участок на склоне к реке: лужайка между домами, берёзы и дорога"
                width={1200}
                height={900}
              />
              <figcaption>{illustrationCaption}</figcaption>
            </figure>
            <div>
              <h2 id="land-buy">Для каких целей вы приобретаете землю?</h2>
              <ul className="land-purpose-list">
                {purposes.map((item) => (
                  <li key={item.title}>
                    <article className="land-check">
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                      {item.title === "Для бизнеса и инвестиций" ? (
                        <p>
                          <LandSectionLink
                            section="business"
                            className="land-card-link"
                          >
                            Перейти к разделу о бизнесе и инвестициях
                          </LandSectionLink>
                        </p>
                      ) : null}
                    </article>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <h2 id="for-house">
            Как выбрать участок под конкретный проект дома
          </h2>
          <p>
            Если вы уже определились с проектом дома, важно сопоставить его
            размеры и планировку с характеристиками участка.
          </p>
          <p>
            Площадь земли, конфигурация, рельеф и действующие ограничения могут
            повлиять на расположение дома и стоимость строительства.
          </p>
          <p>
            Возможность строительства подтверждают документы и действующие
            ограничения.
          </p>
          <Link className="button button-primary" href={publicProfile.contactsHref}>
            Обсудить покупку участка
          </Link>
          <p>
            <Link className="land-card-link" href="/houses">
              Подробнее о домах
            </Link>
          </p>
        </div>
      </section>

      <section
        className="land-band land-band-light"
        id="inspect"
        aria-labelledby="land-inspect"
      >
        <div id="checks" className="land-alias" />
        <div id="chosen" className="land-alias" />
        <div className="land-wrap">
          <div className="land-split">
            <div>
              <h2 id="land-inspect">
                Что необходимо выяснить до внесения задатка
              </h2>
              <p>
                В объявлении указано, что электричество и газ проходят по
                границе участка.
              </p>
              <p>
                Какая мощность доступна? Подтверждена ли возможность
                подключения? Какие работы потребуется выполнить за собственный
                счёт?
              </p>
            </div>
            <figure className="land-scene">
              <BrandImage
                src={brandAssets.landScenes.access}
                alt="Гравийный въезд к дороге: кирпичный дом, забор и деревянные ворота"
                width={1200}
                height={900}
              />
              <figcaption>{illustrationCaption}</figcaption>
            </figure>
          </div>
          <ul className="land-check-grid">
            {inspections.map((item) => (
              <li key={item.title}>
                <article className="land-check">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              </li>
            ))}
          </ul>
          <p>
            Разбор выполняется на основании доступных документов и сведений. Он
            не заменяет кадастровые работы, инженерные изыскания или профильное
            техническое обследование.
          </p>
          <h2>Что получает покупатель</h2>
          <ol className="land-outcomes">
            {buyerResults.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p>
            <Link className="land-card-link" href="/property-check">
              Перейти к выездной проверке
            </Link>
          </p>
          <Link className="button button-primary" href={publicProfile.contactsHref}>
            Проверить выбранный участок
          </Link>
        </div>
      </section>

      <section
        className="land-band land-band-deep"
        id="compare"
        aria-labelledby="land-compare"
      >
        <div id="utilities" className="land-alias" />
        <div className="land-wrap">
          <h2 id="land-compare">Какой участок в итоге обойдётся дешевле?</h2>
          <p>
            Два участка одинаковой площади могут потребовать совершенно разных
            вложений.
          </p>
          <p>Ниже условный пример состава затрат.</p>
          <div className="land-compare">
            <article>
              <h3>Участок №1</h3>
              <ul className="land-points">
                {plotOne.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
            <article>
              <h3>Участок №2</h3>
              <ul className="land-points">
                {plotTwo.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
          <p>
            Сопоставлю стоимость приобретения, расходы на подготовку территории
            и подключение коммуникаций.
          </p>
          <p>
            Покажу, какие затраты уже известны, а какие ещё необходимо
            уточнить.
          </p>
          <Link className="button button-primary" href={publicProfile.contactsHref}>
            Сравнить мои варианты
          </Link>
        </div>
      </section>

      <section
        className="land-band land-band-light"
        id="sell"
        aria-labelledby="land-sale"
      >
        <div className="land-wrap">
          <div className="land-split land-split-start">
            <figure className="land-scene">
              <BrandImage
                src={brandAssets.landScenes.orchard}
                alt="Сад с цветущей яблоней, тюльпанами и деревянной беседкой"
                width={1200}
                height={900}
              />
              <figcaption>{illustrationCaption}</figcaption>
            </figure>
            <div>
              <h2 id="land-sale">
                Как определить стоимость участка и подготовиться к продаже
              </h2>
              <p>
                На стоимость земли влияют расположение, назначение, возможности
                строительства, конфигурация и обеспеченность коммуникациями.
              </p>
              <p>
                Даже соседние участки одинаковой площади могут существенно
                отличаться в цене.
              </p>
            </div>
          </div>
          <h3>Конкурирующие предложения</h3>
          <p>
            Сравниваю участок с тем, что уже продаётся рядом, и смотрю, за счёт
            чего цена отличается.
          </p>
          <h3>Преимущества участка</h3>
          <p>
            Что стоит назвать сразу: подъезд, сети, форма участка и то, что
            можно на нём разместить.
          </p>
          <h3>Стартовая цена</h3>
          <p>
            Обосновываю цену выхода на рынок. Это не обещание суммы. Срок
            продажи и цена не гарантируются.
          </p>
          <h3>Документы</h3>
          <p>
            Проверяю, какие бумаги уже есть и каких не хватает до показов.
          </p>
          <h3>Что может затруднить продажу</h3>
          <p>
            Обременения, споры о границах, неясный подъезд и расхождения между
            документами и тем, что видно на земле.
          </p>
          <h3>Подготовка к показам</h3>
          <p>Что привести в порядок на территории до первого визита.</p>
          <h3>Расчёты и передача</h3>
          <p>
            Задаток, порядок оплаты и что передаётся вместе с участком.
          </p>
          <p>
            Если на земле стоят дом, баня или другие строения, разбираем
            участок и постройки вместе: права, состояние и то, как это влияет
            на цену.
          </p>
          <p>
            Если в документах или в использовании земли есть сложные
            обстоятельства, разберём их отдельно.
          </p>
          <p>
            <Link className="land-card-link" href="/expert-review">
              Перейти к сложным сделкам
            </Link>
          </p>
          <Link className="button button-primary" href={publicProfile.contactsHref}>
            Обсудить продажу участка
          </Link>
        </div>
      </section>

      <section
        className="land-band land-band-navy"
        id="business"
        aria-labelledby="land-business"
      >
        <div className="land-wrap">
          <div className="land-split">
            <div>
              <h2 id="land-business">
                Подходит ли земельный участок для вашего проекта?
              </h2>
              <p>
                Земля для бизнеса и земля как вложение проверяются по-разному.
                Сначала сверяю участок с проектом, затем смотрю на стоимость.
              </p>
            </div>
            <figure className="land-scene">
              <BrandImage
                src={brandAssets.landScenes.business}
                alt="Гостевые дома среди сосен у озера: деревянный настил и дорожка"
                width={1200}
                height={900}
              />
              <figcaption>{illustrationCaption}</figcaption>
            </figure>
          </div>
          <div className="land-compare">
            <article>
              <h3>Земля для бизнеса</h3>
              <p>
                Каждый проект требует отдельной проверки: допускается ли такое
                использование земли.
              </p>
              <ul className="land-points">
                {businessUses.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                Смотрю транспортную доступность, требования к инженерным сетям,
                где можно разместить объекты, какие ограничения действуют и
                каких затрат потребует освоение территории.
              </p>
              <p>
                Планируете построить несколько гостевых домов на участке у
                воды?
              </p>
              <p>
                До приобретения земли необходимо выяснить, допускается ли
                реализация такого проекта, какие ограничения действуют на
                территории и каких вложений потребует инфраструктура.
              </p>
            </article>
            <article>
              <h3>Земля как инвестиция</h3>
              <ul className="land-points">
                {investmentPoints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>Рост стоимости земли и доходность не гарантируются.</p>
            </article>
          </div>
          <Link className="button button-primary" href={publicProfile.contactsHref}>
            Обсудить инвестиционную задачу
          </Link>
          <p>
            <Link className="land-card-link" href="/investments">
              Подробнее об инвестициях
            </Link>
          </p>
        </div>
      </section>

      <section
        className="land-band land-band-deep"
        id="mortgage-terms"
        aria-labelledby="land-mortgage"
      >
        <div className="land-wrap">
          <h2 id="land-mortgage">
            Покупка участка и финансирование строительства
          </h2>
          <ul className="land-points">
            {financePoints.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p>
            Ставки и условия программы публикую только из проверенного
            источника. Окончательное решение об одобрении принимает банк.
          </p>
          <Link className="button button-secondary" href="/mortgage">
            Подробнее об ипотеке
          </Link>
        </div>
      </section>

      <section className="land-band land-band-light" aria-labelledby="land-close">
        <div className="land-wrap land-split">
          <figure className="land-scene">
            <BrandImage
              src={brandAssets.landScenes.sunset}
              alt="Двое на лугу у берёз на закате, внизу река и поля"
              width={1200}
              height={900}
            />
            <figcaption>{illustrationCaption}</figcaption>
          </figure>
          <div>
            <h2 id="land-close">Обсудим ваши планы на этот участок</h2>
            <p>Уже нашли подходящий вариант? Пришлите ссылку на объявление или кадастровый номер.</p>
            <p>
              Если вы только начинаете поиск, расскажите, для каких целей
              приобретаете землю и какой бюджет планируете.
            </p>
            <p>
              Собственники могут обратиться для обсуждения стоимости участка и
              подготовки к продаже.
            </p>
            <p>Объём, срок и стоимость работы согласуем заранее.</p>
            <p>
              Работаю с земельными участками по всей России. Формат проверки и
              сопровождения согласуем с учётом вашей задачи и расположения
              участка.
            </p>
            <DirectionContacts />
          </div>
        </div>
      </section>

      <CommunitySubscribe
        title="Разбираемся в недвижимости вместе"
        text="Земельные участки, строительство, документы, ограничения и практические рекомендации перед покупкой."
        titleId="land-subscribe"
      />
    </div>
  );
}
