import type { TocItem as DocTocItem } from "@docvia/core/source/macro";
import { TableOfContents, type TocItem } from "@/components/ui/table-of-contents";

export function toTocItems(toc: DocTocItem[]): TocItem[] {
  return toc
    .filter((t) => t.depth === 2 || t.depth === 3)
    .map((t) => ({ id: t.url.replace(/^#/, ""), label: t.title, depth: t.depth as 2 | 3 }));
}

/** Sticky rail beside the reading column; xl only, where the pane has room for it. */
export function ArticleToc({ toc }: { toc: DocTocItem[] }) {
  const items = toTocItems(toc);
  if (items.length < 2) return null;
  return (
    <aside className="sticky top-24 hidden w-40 shrink-0 xl:block">
      <p className="mb-3 text-muted-foreground text-xs">on this page</p>
      {/* Accent is reserved for focus rings, so the active rail uses the foreground. */}
      <TableOfContents items={items} scrollOffset={80} className="[--primary:var(--accent-ink)]" />
    </aside>
  );
}
