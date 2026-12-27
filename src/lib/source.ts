import "@tanstack/react-start/server-only";
import { loader } from "@docvia/core/source";
import { OG_VERSION } from "~/og/version";
import { docs } from "./collections";
import { type DocMeta, toMeta } from "./content.types";

export const source = loader({ baseUrl: "/docs", source: docs.toDocviaSource() });

type DocPage = ReturnType<typeof source.getPages>[number];

export function toDocMeta(page: DocPage): DocMeta {
  return { ...toMeta(page), slugs: page.slugs, url: page.url };
}

export function getPageImage(page: DocPage) {
  return `/og/docs/${[...page.slugs, "image.png"].join("/")}?v=${OG_VERSION}`;
}

/** Newest first by `updated`, then `date`. */
export function sortedDocs() {
  const time = (p: DocPage) => new Date(p.data.updated ?? p.data.date).getTime() || 0;
  return source.getPages().toSorted((a, b) => time(b) - time(a));
}

/** Minutes at 200 wpm over the compiled text. */
export async function getReadTime(page: DocPage): Promise<number> {
  const { structuredData } = await page.data.load();
  const text = structuredData.contents.map((c) => c.content).join(" ");
  const words = text.split(/\s+/g).filter(Boolean).length || 500;
  return Math.max(1, Math.ceil(words / 200));
}
