import type { TocItem } from "@docvia/core/source/macro";
import type { source as projectSource } from "./project.source";
import type { source as docsSource } from "./source";
import type { source as workSource } from "./work.source";

type DataOf<S extends { getPages(): { data: object }[] }> = Omit<ReturnType<S["getPages"]>[number]["data"], "load">;

/** Frontmatter plus `path`; `load()` stays on the server. */
export type ContentMeta<T> = T & { path: string };

export type ProjectType = ContentMeta<DataOf<typeof projectSource>>;
export type WorkExperienceType = ContentMeta<DataOf<typeof workSource>>;
export type DocMeta = ContentMeta<DataOf<typeof docsSource>> & { slugs: string[]; url: string };
export type { TocItem };

export function toMeta<T extends object>(page: { data: T & { load?: unknown }; path: string }) {
  const { load: _load, ...rest } = page.data;
  return { ...rest, path: page.path } as ContentMeta<Omit<T, "load">>;
}

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

/** A docvia `RenderOutput`, typed as JSON so server functions can return it; `Prose` reads it back. */
export type CompiledBody = { readonly kind: string } & { [key: string]: Json };

export const toBody = (content: unknown) => content as CompiledBody;
