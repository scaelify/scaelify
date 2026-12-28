import { projects, type Project } from "./content";

export type Still = Project["stills"][number];
export type WorkItem = Project;

export const work: WorkItem[] = projects;
export const coverOf = (item: WorkItem) => item.thumbnail;
export const getWork = (slug: string) => work.find((item) => item.id === slug);
export const getNextWork = (slug: string) => {
  const index = work.findIndex((item) => item.id === slug);
  return index < 0 ? work[0] : work[(index + 1) % work.length];
};
