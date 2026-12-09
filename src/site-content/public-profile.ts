/**
 * Single public source for the brand, contacts and confirmed entrepreneur
 * details. Bank details, document scans and a personal address stay out.
 */
export const publicProfile = {
  brand: "Центр ипотеки и недвижимости «Основание»",
  brandDescriptor: "Центр ипотеки и недвижимости",
  shortBrand: "Основание",
  name: "Елена Бочарова",
  experience: "15 лет в недвижимости",
  education: "Высшее юридическое образование",
  contactsHref: "/about#contacts",
  phone: { label: "+7 (910) 943-44-22", href: "tel:+79109434422" },
  email: {
    label: "e.u.bocharowa@yandex.ru",
    href: "mailto:e.u.bocharowa@yandex.ru",
  },
  telegram: {
    label: "Написать Елене в Telegram",
    href: "https://t.me/ELENA_BOCHAROWA",
  },
  /**
   * Order is part of the contact list: VK, then the information channel.
   * `telegram` above is Elena's personal chat and is not a community.
   */
  communities: [
    {
      id: "vk",
      name: "ВКонтакте",
      label: "Сообщество VK",
      subscribeLabel: "Подписаться на сообщество",
      href: "https://vk.ru/club231315767",
    },
    {
      id: "telegram-channel",
      name: "Telegram",
      label: "Канал в Telegram",
      subscribeLabel: "Подписаться на канал",
      href: "https://t.me/centr_nedvegemosti_osnovanie",
    },
  ],
  legal: {
    status: "Индивидуальный предприниматель",
    fullName: "Бочарова Елена Юрьевна",
    inn: "711804138503",
    ogrnip: "324710000082672",
    registeredOn: "24.12.2024",
    taxAuthority: "УФНС России по Тульской области",
  },
} as const;
