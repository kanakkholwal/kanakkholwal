import type { ReactNode } from "react";
import { Icon, type IconType } from "@/components/icons";
import Link from "@/components/link";
import { cn } from "@/lib/cn";

/** The framed link card every embed shares: icon tile, title, a line of detail and trailing meta. */
export function EmbedCard({
  href,
  icon,
  title,
  detail,
  meta,
  className,
}: {
  href: string;
  icon: IconType;
  title: ReactNode;
  detail?: ReactNode;
  meta?: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group/embed not-prose my-6 flex items-center gap-3 rounded-2xl bg-card p-1 pr-4 outline-none",
        "transition-[background-color,scale] duration-(--duration-base) ease-(--ease-out) hover:bg-foreground/[0.04]",
        "focus-visible:ring-2 focus-visible:ring-ring active:scale-(--press-scale-surface)",
        className,
      )}
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-background text-foreground shadow-(--surface-shadow) dark:bg-popover">
        <Icon name={icon} className="size-5" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-medium text-foreground text-sm">{title}</span>
        {detail ? <span className="truncate text-muted-foreground text-xs">{detail}</span> : null}
      </span>
      {meta ? <span className="shrink-0 text-muted-foreground text-xs tabular-nums">{meta}</span> : null}
      <Icon
        name="arrow-up-right"
        className="size-4 shrink-0 text-muted-foreground transition-transform duration-(--duration-fast) group-hover/embed:-translate-y-0.5 group-hover/embed:translate-x-0.5"
      />
    </Link>
  );
}
