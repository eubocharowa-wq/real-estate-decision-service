import archive from "./editorial-publications.json";

export type EditorialLink = Readonly<{
  label: string;
  url: string;
}>;

export type EditorialExtraDate = Readonly<{
  date: string;
  dateLabel: string;
  note: string;
}>;

export type EditorialSlide = Readonly<{
  src: string;
  alt: string;
  width: number;
  height: number;
}>;

export type EditorialMediaStatus =
  | "carousel"
  | "photo"
  | "cover"
  | "none";

export type EditorialMedia = Readonly<{
  status: EditorialMediaStatus;
  photoCount: number;
  source: string;
  note?: string;
  absenceReason?: string;
  slides: readonly EditorialSlide[];
}>;

export type EditorialPublication = Readonly<{
  id: string;
  date: string;
  dateLabel: string;
  firstPublishedAt: string;
  title: string;
  summary: string;
  topic: string;
  historical: boolean;
  vkIds: readonly number[];
  extraDates?: readonly EditorialExtraDate[];
  links: readonly EditorialLink[];
  media: EditorialMedia;
}>;

export type EditorialTopic = Readonly<{
  id: string;
  title: string;
}>;

export type EditorialArchive = Readonly<{
  schemaVersion: number;
  topics: readonly EditorialTopic[];
  publications: readonly EditorialPublication[];
}>;

export const editorialArchive = archive as EditorialArchive;

export const editorialTopics = editorialArchive.topics;

export const editorialPublications = editorialArchive.publications;

const publishedAtValue = (publication: EditorialPublication): number => {
  const parsed = Date.parse(publication.firstPublishedAt || publication.date);
  return Number.isNaN(parsed) ? 0 : parsed;
};

export const publicationsNewestFirst = (
  publications: readonly EditorialPublication[] = editorialPublications,
): readonly EditorialPublication[] =>
  [...publications].sort((left, right) => {
    const delta = publishedAtValue(right) - publishedAtValue(left);
    if (delta !== 0) return delta;
    return 0;
  });

export const publicationsForTopic = (
  topicId: string,
): readonly EditorialPublication[] =>
  publicationsNewestFirst(
    editorialPublications.filter((publication) => publication.topic === topicId),
  );

export const publicationsForTopics = (
  topicIds: readonly string[],
): readonly EditorialPublication[] =>
  publicationsNewestFirst(
    editorialPublications.filter((publication) =>
      topicIds.includes(publication.topic),
    ),
  );
