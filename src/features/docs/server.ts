import { createServerFn } from "@tanstack/react-start";
import { getReadTime, sortedDocs } from "@/lib/source";

export type WritingPost = {
  url: string;
  title: string;
  description?: string;
  date: string | null;
  category: string;
  readTime: number;
};

/** Every doc, newest first, with read time; shaped here so list pages render it as is. */
export const getWriting = createServerFn({ method: "GET" }).handler(async (): Promise<WritingPost[]> => {
  const pages = sortedDocs();
  return Promise.all(
    pages.map(async (p) => ({
      url: p.url,
      title: p.data.title,
      description: p.data.description,
      date: new Date(p.data.updated ?? p.data.date).toISOString(),
      category: p.slugs[0] ?? "notes",
      readTime: await getReadTime(p),
    })),
  );
});
