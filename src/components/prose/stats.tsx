import type { ReactNode } from "react";

/** `:::stats` around a list of `**value** label` items: a row of figure tiles. */
export function Stats({ children }: { children?: ReactNode }) {
  return (
    <div
      className={[
        "not-prose my-6 [&_ul]:m-0 [&_ul]:grid [&_ul]:list-none [&_ul]:grid-cols-2 [&_ul]:gap-1 [&_ul]:rounded-2xl [&_ul]:bg-card [&_ul]:p-1 sm:[&_ul]:grid-cols-3",
        "[&_li]:flex [&_li]:flex-col [&_li]:gap-1 [&_li]:rounded-xl [&_li]:bg-background [&_li]:p-4 [&_li]:text-muted-foreground [&_li]:text-xs",
        "[&_li]:shadow-(--surface-shadow) dark:[&_li]:bg-popover",
        "[&_strong]:block [&_strong]:font-medium [&_strong]:text-2xl [&_strong]:text-foreground [&_strong]:tracking-tight [&_strong]:tabular-nums",
      ].join(" ")}
    >
      {children}
    </div>
  );
}
