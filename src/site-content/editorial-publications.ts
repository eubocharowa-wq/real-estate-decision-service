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
