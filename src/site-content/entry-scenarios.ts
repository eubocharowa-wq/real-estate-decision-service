/**
 * MKT-01 entry choices. Destinations are existing pages only.
 * Digital intake follows the server write policy. While it is closed, or
 * when GitHub Pages has removed `/add-url`, a search goes to Elena's
 * contact. A buyer who already has an object goes to the static
 * `/property-check` page. `/mortgage/complex` is not linked.
 */

import { evaluatePublicDataWriteAccess } from "../privacy/public-data-write-guard";

type Environment = Readonly<Record<string, string | undefined>>;

export const expertContactHref = "/about#contacts";

export type EntryScenario = Readonly<{
  id: "search" | "chosen" | "complex";
  title: string;
  openText: string;
  closedText: string;
  href: string;
  closedHref?: string;
}>;

export const entryScenarios: readonly EntryScenario[] = [
  {
    id: "search",
    title: "Ищу недвижимость",
    openText:
      "Опишите задачу своими словами. Сервис покажет несколько вариантов, объяснит соответствие и отдельно отметит, каким данным можно верить.",
    closedText:
      "Новый запрос через сайт сейчас не отправить. Напишите Елене, какую недвижимость ищете и что для вас важно.",
    href: "/selection",
    closedHref: expertContactHref,
  },
  {
    id: "chosen",
    title: "Объект уже выбран",
    openText:
      "У меня уже есть вариант. Разберём объект, доступные документы, стоимость и условия сделки в согласованном объёме.",
    closedText:
      "У меня уже есть вариант. Разберём объект, доступные документы, стоимость и условия сделки в согласованном объёме.",
    href: "/property-check",
  },
  {
    id: "complex",
    title: "Сложная ипотека или сделка",
    openText:
      "Если условий много, следующий шаг — экспертная проверка. Это разбор вопросов, а не одобрение банка и не обещание ставки.",
    closedText:
      "Если условий много, следующий шаг — экспертная проверка. Это разбор вопросов, а не одобрение банка и не обещание ставки.",
    href: "/expert-review",
  },
];

export function isGithubPagesPreview(
  environment: Environment = process.env,
): boolean {
  return environment.GITHUB_PAGES_STATIC_PREVIEW === "1";
}

/** True only when a buyer can actually submit a new digital request. */
export function isDigitalIntakeAvailable(
  environment: Environment = process.env,
): boolean {
  if (isGithubPagesPreview(environment)) return false;
  return evaluatePublicDataWriteAccess("buyer_journey", environment).allowed;
}

export function entryScenarioHref(
  scenario: EntryScenario,
  environment: Environment = process.env,
): string {
  if (!isDigitalIntakeAvailable(environment) && scenario.closedHref) {
    return scenario.closedHref;
  }
  return scenario.href;
}

export function entryScenarioText(
  scenario: EntryScenario,
  environment: Environment = process.env,
): string {
  return isDigitalIntakeAvailable(environment)
    ? scenario.openText
    : scenario.closedText;
}
