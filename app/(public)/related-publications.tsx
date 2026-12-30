import Link from "next/link";

import type { EditorialPublication } from "../../src/site-content/editorial-publications";

type RelatedPublicationsProps = Readonly<{
  publications: readonly EditorialPublication[];
  heading?: string;
}>;

export function RelatedPublications({
  publications,
  heading = "Публикации по теме",
}: RelatedPublicationsProps) {
  if (publications.length === 0) return null;

  return (
    <section className="public-section" aria-label={heading}>
      <h2>{heading}</h2>
      <p>
        Карточки ведут в архив на странице «Материалы». Исходные тексты и видео
        открываются по ссылкам на площадках.
      </p>
      <ul className="public-list">
        {publications.map((publication) => (
          <li key={publication.id}>
            <Link href={`/materials#${publication.id}`}>
              {publication.dateLabel}: {publication.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
