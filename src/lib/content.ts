import { getRouteApi } from "@tanstack/react-router";

export type { DocMeta, ProjectType, WorkExperienceType } from "./content.types";

const rootRoute = getRouteApi("__root__");

/** Project frontmatter, sorted; loaded once by the root route. */
export function useProjects() {
  return rootRoute.useLoaderData({ select: (d) => d.projects });
}

export function useDocsCount() {
  return rootRoute.useLoaderData({ select: (d) => d.docsCount });
}

export function useWorkExperiences() {
  return rootRoute.useLoaderData({ select: (d) => d.work });
}
