import { publicProfile } from "./public-profile";

/**
 * The owner's public menu. Every item is a real page. Homepage anchors are
 * not a substitute for a section.
 */
export const propertyNavigation = [
  { href: "/new-buildings", label: "Новостройки" },
  { href: "/secondary", label: "Вторичное жильё" },
  { href: "/houses", label: "Дома" },
  { href: "/land", label: "Земельные участки" },
] as const;

export const commercialNavigation = [
  ...propertyNavigation,
  { href: "/mortgage", label: "Ипотека" },
  { href: "/expert-review", label: "Сложные сделки" },
  { href: "/investments", label: "Инвестиции" },
  { href: "/services", label: "Услуги" },
  { href: "/materials", label: "Полезные материалы" },
  { href: "/about", label: "Об эксперте" },
  { href: publicProfile.contactsHref, label: "Контакты" },
] as const;

const pagesBasePath = "/real-estate-decision-service";

/** Path without a query, hash, Pages base or trailing slash. */
export function commercialPathname(pathname: string): string {
  const pathOnly = pathname.split("?")[0]?.split("#")[0] ?? "/";
  const withoutBase = pathOnly.startsWith(pagesBasePath)
    ? pathOnly.slice(pagesBasePath.length) || "/"
    : pathOnly;
  if (withoutBase.length > 1 && withoutBase.endsWith("/")) {
    return withoutBase.slice(0, -1);
  }
  return withoutBase || "/";
}
