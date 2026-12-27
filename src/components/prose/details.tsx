import type { ReactNode } from "react";
import { Icon } from "@/components/icons";

/** `:::details{summary="..."}`: depth most readers can skip, folded away by default. */
export function Details({ summary = "More", children }: { summary?: string; children?: ReactNode }) {
  return (
    <details className="group/details not-prose my-6 rounded-2xl bg-card p-1">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-3 py-2.5 font-medium text-foreground text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
        {summary}
        <Icon
          name="chevron-down"
          className="size-4 text-muted-foreground transition-transform duration-(--duration-fast) group-open/details:rotate-180"
        />
      </summary>
      <div className="prose prose-sm max-w-none rounded-xl bg-background px-4 py-3 shadow-(--surface-shadow) dark:bg-popover">
        {children}
      </div>
    </details>
  );
}
