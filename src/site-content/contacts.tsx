import type { ReactNode } from "react";

/**
 * Contacts printed on the draft legal pages. The phone and personal Telegram
 * match the public profile. The email is carried forward from the earlier
 * contact block and still needs the owner's confirmation. The retired
 * @CENTR_BIZNES_INVEST handle is not a current public contact.
 */
export const cbiContacts = {
  name: "Елена Бочарова",
  phone: { label: "+7 (910) 943-44-22", href: "tel:+79109434422" },
  email: {
    label: "e.u.bocharowa@yandex.ru",
    href: "mailto:e.u.bocharowa@yandex.ru",
  },
  telegramChannels: [
    { label: "@ELENA_BOCHAROWA", href: "https://t.me/ELENA_BOCHAROWA" },
    {
      label: "@centr_nedvegemosti_osnovanie",
      href: "https://t.me/centr_nedvegemosti_osnovanie",
    },
  ],
} as const;

/** Renders the contacts above as a definition list, for legal pages. */
export function ContactDetails(): ReactNode {
  return (
    <dl className="contact-details">
      <div>
        <dt>Телефон</dt>
        <dd>
          <a href={cbiContacts.phone.href}>{cbiContacts.phone.label}</a>
        </dd>
      </div>
      <div>
        <dt>Email</dt>
        <dd>
          <a href={cbiContacts.email.href}>{cbiContacts.email.label}</a>
        </dd>
      </div>
      {cbiContacts.telegramChannels.map((channel) => (
        <div key={channel.href}>
          <dt>Telegram</dt>
          <dd>
            <a href={channel.href} target="_blank" rel="noopener noreferrer">
              {channel.label}
            </a>
          </dd>
        </div>
      ))}
    </dl>
  );
}
