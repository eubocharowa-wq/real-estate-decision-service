import { publicProfile } from "./public-profile";

/**
 * The owner's public menu. Every item is a real page. Homepage anchors are
 * not a substitute for a section.
 */
export const commercialNavigation = [
  { href: "/new-buildings", label: "Новостройки" },
  { href: "/secondary", label: "Вторичное жильё" },
  { href: "/houses", label: "Дома" },
  { href: "/land", label: "Земельные участки" },
  { href: "/mortgage", label: "Ипотека" },
  { href: "/investments", label: "Инвестиции" },
  { href: "/services", label: "Услуги" },
  { href: "/materials", label: "Полезные материалы" },
  { href: "/about", label: "Об эксперте" },
  { href: publicProfile.contactsHref, label: "Контакты" },
] as const;
