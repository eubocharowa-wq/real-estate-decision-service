import Link from "next/link";

import { publicProfile } from "../src/site-content/public-profile";

/** Informational fallback only; the API policy remains the write boundary. */
export function PublicDataWriteNotice({
  headingLevel = 2,
}: {
  readonly headingLevel?: 1 | 2;
}) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <section className="entry-card" aria-labelledby="intake-closed-title">
      <Heading id="intake-closed-title">
        Приём новых запросов временно закрыт
      </Heading>
      <p>
        Сейчас отправить новую задачу через сайт нельзя. Её можно обсудить с
        Еленой напрямую: что вы ищете, какой объект уже выбран или что в сделке
        осталось неясным.
      </p>
      <div className="public-hero-actions">
        <Link
          className="button button-primary"
          href={publicProfile.contactsHref}
        >
          Обсудить задачу с Еленой
        </Link>
        <a
          className="button button-secondary"
          href={publicProfile.telegram.href}
        >
          {publicProfile.telegram.label}
        </a>
        <a className="button button-secondary" href={publicProfile.phone.href}>
          {publicProfile.phone.label}
        </a>
      </div>
      <p>
        <Link href="/methodology">Как проверяем информацию</Link>
      </p>
    </section>
  );
}
