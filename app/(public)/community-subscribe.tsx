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
      <path d="M12.785 16.241s.288-.032.436-.194c.136-.148.132-.427.132-.427s-.02-1.304.587-1.496c.598-.19 1.366 1.26 2.18 1.815.616.42 1.084.328 1.084.328l2.178-.03s1.14-.071.599-.964c-.044-.073-.314-.661-1.618-1.868-1.365-1.263-1.182-1.059.462-3.244.999-1.329 1.398-2.141 1.273-2.488-.12-.331-.854-.244-.854-.244l-2.455.015s-.182-.025-.317.056c-.132.079-.217.262-.217.262s-.39 1.038-.91 1.921c-1.096 1.864-1.535 1.963-1.714 1.847-.417-.271-.313-1.088-.313-1.668 0-1.813.275-2.57-.535-2.765-.269-.065-.467-.107-1.155-.114-.882-.009-1.628.003-2.049.208-.28.137-.496.442-.364.46.162.022.53.099.726.363.253.341.244 1.107.244 1.107s.146 2.147-.34 2.413c-.334.183-.792-.19-1.775-1.892-.503-.864-.883-1.819-.883-1.819s-.073-.18-.204-.277c-.158-.117-.379-.154-.379-.154l-2.333.015s-.35.01-.479.162c-.114.135-.009.414-.009.414s1.826 4.271 3.893 6.422c1.896 1.973 4.047 1.843 4.047 1.843h.977z" />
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
export function CommunitySubscribe({
  title = "Будьте в курсе рынка недвижимости",
  text = "Обзоры новостроек, изменения ипотечных программ, разборы сделок и профессиональные рекомендации.",
  titleId = "community-subscribe-title",
}: {
  title?: string;
  text?: string;
  titleId?: string;
} = {}) {
  return (
    <section className="community-subscribe" aria-labelledby={titleId}>
      <div className="community-subscribe-inner">
        <h2 id={titleId}>{title}</h2>
        <p>{text}</p>
        <p>Подписывайтесь на наши сообщества.</p>
        <CommunitySubscribeCards />
      </div>
    </section>
  );
}
