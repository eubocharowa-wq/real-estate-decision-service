import { BrandImage } from "../brand-media";
import { brandAssets } from "../../../src/site-content/brand-assets";
import {
  calculateMortgage,
  roundRubles,
} from "../../../src/mortgage-calculator/calculate";

const illustrationCaption = "Изображение носит иллюстративный характер";

const price = 6_000_000;
const downPayment = 1_800_000;
const rate = 12;

const scenario = (termYears: number) => {
  const result = calculateMortgage({
    propertyPrice: price,
    downPaymentAmount: downPayment,
    annualRatePercent: rate,
    termYears,
    oneTimeExpenses: 0,
    annualInsurance: 0,
  });
  if (!result.ok) {
    throw new Error(result.message);
  }
  return result.scenario;
};

const shorter = scenario(15);
const longer = scenario(20);

const rubles = (value: number): string =>
  `${new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(roundRubles(value))} ₽`;

export function MortgageTermExample() {
  const paymentDrop = roundRubles(
    shorter.monthlyPayment - longer.monthlyPayment,
  );
  const interestGrowth = roundRubles(
    longer.totalInterest - shorter.totalInterest,
  );

  return (
    <aside className="mortgage-term-example" aria-labelledby="mortgage-term-title">
      <h3 id="mortgage-term-title">Сколько стоит уменьшить ежемесячный платёж?</h3>
      <p>Отдельный учебный пример. Он не связан с полями калькулятора.</p>
      <p>Стоимость квартиры — {rubles(price)}.</p>
      <p>Первоначальный взнос — {rubles(downPayment)}.</p>
      <p>Сумма кредита — {rubles(shorter.loanAmount)}.</p>
      <p>Условная фиксированная ставка — {rate}%.</p>
      <p>
        15 лет: платёж — {rubles(shorter.monthlyPayment)}. Проценты —{" "}
        {rubles(shorter.totalInterest)}.
      </p>
      <p>
        20 лет: платёж — {rubles(longer.monthlyPayment)}. Проценты —{" "}
        {rubles(longer.totalInterest)}.
      </p>
      <p>
        Увеличение срока на пять лет уменьшает ежемесячный платёж примерно на{" "}
        {new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 }).format(paymentDrop)}{" "}
        рубль.{" "}
        {interestGrowth > 2_000_000
          ? "При этом общая сумма процентов увеличивается более чем на 2 млн рублей."
          : null}
      </p>
      <p>
        Расчёт ориентировочный, без страховок, дополнительных расходов и
        досрочного погашения.
      </p>
      <figure className="mortgage-scene">
        <BrandImage
          src={brandAssets.mortgageScenes.kitchen}
          alt="Кухня с зелёными фасадами, островом и видом на деревья"
          width={1200}
          height={900}
        />
        <figcaption>{illustrationCaption}</figcaption>
      </figure>
    </aside>
  );
}
