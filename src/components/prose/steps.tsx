import type { ReactNode } from "react";

/** `:::steps` around an ordered list: numbered rows joined by a rail, for a process read top to bottom. */
export function Steps({ children }: { children?: ReactNode }) {
  return (
    <div
      className={[
        "not-prose my-6 [counter-reset:step] [&_ol]:m-0 [&_ol]:flex [&_ol]:list-none [&_ol]:flex-col [&_ol]:gap-5 [&_ol]:p-0",
        "[&_li]:relative [&_li]:pl-10 [&_li]:text-muted-foreground [&_li]:text-sm [&_li]:leading-6 [&_li]:[counter-increment:step]",
        "[&_li]:before:absolute [&_li]:before:top-0 [&_li]:before:left-0 [&_li]:before:flex [&_li]:before:size-6 [&_li]:before:items-center",
        "[&_li]:before:justify-center [&_li]:before:rounded-full [&_li]:before:bg-card [&_li]:before:font-medium [&_li]:before:text-foreground",
        "[&_li]:before:text-xs [&_li]:before:tabular-nums [&_li]:before:shadow-(--surface-shadow) [&_li]:before:content-[counter(step)]",
        "[&_li:not(:last-child)]:after:absolute [&_li:not(:last-child)]:after:top-7 [&_li:not(:last-child)]:after:bottom-[-1rem]",
        "[&_li:not(:last-child)]:after:left-3 [&_li:not(:last-child)]:after:w-px [&_li:not(:last-child)]:after:bg-border",
        "[&_strong]:font-medium [&_strong]:text-foreground [&_code]:text-foreground [&_a]:text-foreground [&_a]:underline",
      ].join(" ")}
    >
      {children}
    </div>
  );
}
