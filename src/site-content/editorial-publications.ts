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

export const publicationsForTopic = (
  topicId: string,
): readonly EditorialPublication[] =>
  editorialPublications.filter((publication) => publication.topic === topicId);

export const publicationsForTopics = (
  topicIds: readonly string[],
): readonly EditorialPublication[] =>
  editorialPublications.filter((publication) =>
    topicIds.includes(publication.topic),
  );

/** Next applies the Pages base path only when the static preview build asks. */
export const editorialAssetSrc = (src: string): string =>
  process.env.GITHUB_PAGES_STATIC_PREVIEW === "1"
    ? `/real-estate-decision-service${src}`
    : src;
