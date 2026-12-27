import "@tanstack/react-start/server-only";
import { loader } from "@docvia/core/source";
import { OG_VERSION } from "~/og/version";
import { projects } from "./collections";
import { type ProjectType, toMeta } from "./content.types";

export type { ProjectType };

export const source = loader({ baseUrl: "/projects", source: projects.toDocviaSource() });

/** End of a `dates` range like "Feb 2025 - Present" as a timestamp; "Present" sorts first. */
function endTime(dates: string) {
  const end = dates.split(" - ").at(-1)?.trim() ?? "";
  return end === "Present" ? Number.POSITIVE_INFINITY : Date.parse(`1 ${end}`) || 0;
}

/** Sorted by `order`, then most recent `dates`. */
export function getProjectList(): ProjectType[] {
  return source
    .getPages()
    .map(toMeta)
    .toSorted((a, b) => {
      if ((a.order ?? 99) !== (b.order ?? 99)) {
        return (a.order ?? 99) - (b.order ?? 99);
      }
      return endTime(b.dates) - endTime(a.dates) || 0;
    });
}

export function getPageImage(id: string) {
  return `/projects/og?slug=${id}&v=${OG_VERSION}`;
}
