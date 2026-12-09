import type { ReactNode } from "react";

import { publicProfile } from "../../src/site-content/public-profile";

type CommunityId = (typeof publicProfile.communities)[number]["id"];

function community(id: CommunityId) {
  const item = publicProfile.communities.find((entry) => entry.id === id);
  if (!item) {
    throw new Error(`Community ${id} is missing from publicProfile`);
  }
  return item;
}

function SocialIcon({ id }: { id: CommunityId }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": true,
  } as const;
  const marks: Record<CommunityId, ReactNode> = {
    vk: (
      <text
        x="1.2"
        y="17.2"
        fill="currentColor"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="13"
        fontWeight="700"
      >
        VK
      </text>
    ),
    "telegram-channel": (
      <path d="M21.2 4.6 2.9 11.4c-.8.3-.8.8-.1 1l4.6 1.4 1.8 5.5c.2.6.1.8.7.8.3 0 .5-.1.7-.4l2.3-2.2 4.8 3.5c.7.4 1.2.2 1.4-.7l2.8-13.2c.3-1.1-.4-1.6-1.7-1.1Z" />
    ),
  };
  return (
    <svg className="community-subscribe-icon" {...common}>
      {marks[id]}
    </svg>
  );
}

/** Two equal community cards. Personal Telegram is not included. */
export function CommunitySubscribeCards() {
  const cards = [community("telegram-channel"), community("vk")];
  return (
    <ul className="community-subscribe-list">
      {cards.map((item) => (
        <li key={item.id}>
          <a
            className="community-subscribe-card"
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <SocialIcon id={item.id} />
            <span className="community-subscribe-name">{item.name}</span>{" "}
            <span className="community-subscribe-action">
              {item.subscribeLabel}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Reusable end-of-page invitation for commercial pages. */
export function CommunitySubscribe() {
  return (
    <section
      className="community-subscribe"
      aria-labelledby="community-subscribe-title"
    >
      <div className="community-subscribe-inner">
        <h2 id="community-subscribe-title">
          Будьте в курсе рынка недвижимости
        </h2>
        <p>
          Обзоры новостроек, изменения ипотечных программ, разборы сделок и
          профессиональные рекомендации.
        </p>
        <p>Подписывайтесь на наши сообщества.</p>
        <CommunitySubscribeCards />
      </div>
    </section>
  );
}
