/** Display order of the groups on /projects. */
export const PROJECT_CATEGORIES = [
  "Products",
  "Libraries",
  "Dev tools",
  "AI & research",
  "Hackathons",
  "Early work",
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

/** Projects at or past this `order` stay off the home page and journey, and only appear on /projects. */
export const ARCHIVE_ORDER = 100;
