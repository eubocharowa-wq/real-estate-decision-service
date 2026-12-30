"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { PublicationGallery } from "./publication-gallery";
import { brandAssetSrc } from "../../src/site-content/brand-assets";
import {
  editorialPublications,
  editorialTopics,
  publicationsNewestFirst,
  type EditorialPublication,
} from "../../src/site-content/editorial-publications";

const ALL_TOPICS = "all";

const publicationFromHash = (): EditorialPublication | undefined => {
  if (typeof window === "undefined") return undefined;
  const id = window.location.hash.replace(/^#/, "");
  if (!id) return undefined;
  return editorialPublications.find((publication) => publication.id === id);
};

const scrollToPublication = (id: string): boolean => {
  const card = document.getElementById(id);
  if (!card) return false;
  card.scrollIntoView?.({ block: "start" });
  return true;
};

export function PublicationArchive() {
  const [topicId, setTopicId] = useState(ALL_TOPICS);
  const pendingScrollId = useRef<string | null>(null);

  const visible = useMemo(() => {
    const ordered = publicationsNewestFirst();
    if (topicId === ALL_TOPICS) return ordered;
    return ordered.filter((publication) => publication.topic === topicId);
  }, [topicId]);

  useEffect(() => {
    const revealHash = () => {
      const publication = publicationFromHash();
      if (!publication) return;
      pendingScrollId.current = publication.id;
      setTopicId((current) =>
        current === ALL_TOPICS || current === publication.topic
          ? current
          : ALL_TOPICS,
      );
      if (scrollToPublication(publication.id)) {
        pendingScrollId.current = null;
        return;
      }
      window.requestAnimationFrame(() => {
        const id = pendingScrollId.current;
        if (!id) return;
        if (scrollToPublication(id)) pendingScrollId.current = null;
      });
    };

    revealHash();
    window.addEventListener("hashchange", revealHash);
    return () => window.removeEventListener("hashchange", revealHash);
  }, []);

  useEffect(() => {
    const id = pendingScrollId.current;
    if (!id) return;
    if (scrollToPublication(id)) pendingScrollId.current = null;
  }, [topicId, visible]);

  return (
    <>
      <nav className="publication-topic-nav" aria-label="Темы архива">
        <button
          type="button"
          className="publication-topic-filter"
          aria-pressed={topicId === ALL_TOPICS}
          onClick={() => setTopicId(ALL_TOPICS)}
        >
          Все
        </button>
        {editorialTopics.map((topic) => (
          <button
            key={topic.id}
            type="button"
            className="publication-topic-filter"
            aria-pressed={topicId === topic.id}
            onClick={() => setTopicId(topic.id)}
          >
            {topic.title}
          </button>
        ))}
      </nav>

      <div className="publication-feed">
        {visible.map((publication) => {
          const hasMedia = publication.media.slides.length > 0;
          return (
            <article
              key={publication.id}
              id={publication.id}
              className={
                hasMedia
                  ? "publication-card"
                  : "publication-card publication-card-text"
              }
            >
              {hasMedia ? (
                <PublicationGallery
                  title={publication.title}
                  compact
                  slides={publication.media.slides.map((slide) => ({
                    ...slide,
                    src: brandAssetSrc(slide.src),
                  }))}
                />
              ) : null}
              <div className="publication-card-body">
                <p>
                  <time dateTime={publication.date}>{publication.dateLabel}</time>
                </p>
                {publication.extraDates?.map((extra) => (
                  <p key={`${publication.id}-${extra.date}`}>
                    <time dateTime={extra.date}>{extra.dateLabel}</time>
                    {` · ${extra.note}`}
                  </p>
                ))}
                <h3>{publication.title}</h3>
                {publication.historical ? (
                  <p className="publication-historical">
                    Исторический материал на дату выпуска.
                  </p>
                ) : null}
                <p>{publication.summary}</p>
                <ul className="public-list">
                  {publication.links.map((link) => (
                    <li key={link.url}>
                      <a href={link.url}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
