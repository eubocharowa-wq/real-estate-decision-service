import type { ReactNode } from "react";

import { publicProfile } from "./public-profile";

/** Legal-page contact list. Values come from publicProfile, not a second copy. */
export const cbiContacts = {
  name: publicProfile.name,
  phone: publicProfile.phone,
  email: publicProfile.email,
  telegramChannels: [
    {
      label: "@ELENA_BOCHAROWA",
      href: publicProfile.telegram.href,
    },
    {
      label: "@centr_nedvegemosti_osnovanie",
      href: publicProfile.communities[1].href,
    },
  ],
} as const;

/** Renders the confirmed public identity once, for the draft legal pages. */
export function ContactDetails(): ReactNode {
  const { legal } = publicProfile;
  return (
    <dl className="contact-details">
      <div>
        <dt>Исполнитель</dt>
        <dd>
          {legal.status} {legal.fullName}
        </dd>
      </div>
      <div>
        <dt>ИНН</dt>
        <dd>{legal.inn}</dd>
      </div>
      <div>
        <dt>ОГРНИП</dt>
        <dd>{legal.ogrnip}</dd>
      </div>
      <div>
        <dt>Дата регистрации</dt>
        <dd>{legal.registeredOn}</dd>
      </div>
      <div>
        <dt>Налоговый орган</dt>
        <dd>{legal.taxAuthority}</dd>
      </div>
      <div>
        <dt>Телефон</dt>
        <dd>
          <a href={publicProfile.phone.href}>{publicProfile.phone.label}</a>
        </dd>
      </div>
      <div>
        <dt>Email</dt>
        <dd>
          <a href={publicProfile.email.href}>{publicProfile.email.label}</a>
        </dd>
      </div>
      <div>
        <dt>Telegram</dt>
        <dd>
          <a
            href={publicProfile.telegram.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            @ELENA_BOCHAROWA
          </a>
        </dd>
      </div>
      {publicProfile.communities.map((community) => (
        <div key={community.href}>
          <dt>{community.label}</dt>
          <dd>
            <a href={community.href} target="_blank" rel="noopener noreferrer">
              {community.href}
            </a>
          </dd>
        </div>
      ))}
    </dl>
  );
}
