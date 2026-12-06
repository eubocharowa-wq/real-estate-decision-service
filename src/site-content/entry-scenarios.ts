/**
 * MKT-01 entry choices. Destinations are existing pages only.
 * `/add-url` is removed from the GitHub Pages export, so that build uses
 * the expert contact anchor instead of a missing route.
 */

export type EntryScenario = Readonly<{
  id: "search" | "chosen" | "complex";
  title: string;
  text: string;
  href: string;
  staticPreviewHref?: string;
}>;

export const entryScenarios: readonly EntryScenario[] = [
  {
    id: "search",
    title: "Ищу недвижимость",
    text: "Опишите задачу своими словами. Сервис покажет несколько вариантов, объяснит соответствие и отдельно отметит, каким данным можно верить.",
    href: "/selection",
  },
  {
    id: "chosen",
    title: "Объект уже выбран",
    text: "У меня уже есть вариант. Его можно разобрать отдельно: что совпадает с вашей задачей и что стоит проверить до решения.",
    href: "/add-url",
    staticPreviewHref: "/about#contacts",
  },
  {
    id: "complex",
    title: "Сложная ипотека или сделка",
    text: "Если условий много, следующий шаг — экспертная проверка. Это разбор вопросов, а не одобрение банка и не обещание ставки.",
    href: "/expert-review",
  },
];

export function isGithubPagesPreview(): boolean {
  return process.env.GITHUB_PAGES_STATIC_PREVIEW === "1";
}

export function entryScenarioHref(
  scenario: EntryScenario,
  isPagesPreview = isGithubPagesPreview(),
): string {
  if (isPagesPreview && scenario.staticPreviewHref) {
    return scenario.staticPreviewHref;
  }
  return scenario.href;
}
