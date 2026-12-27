import { Renderer, type RendererComponents, type RenderOutput } from "@docvia/core/react";
import { type ComponentProps, useEffect } from "react";
import { TextLink } from "@/components/site/link";
import { cn } from "@/lib/cn";
import type { CompiledBody } from "@/lib/content.types";
import { registry } from "./registry";

function ProseLink({ href = "", children, ...props }: ComponentProps<"a">) {
  return (
    <TextLink href={href} {...props}>
      {children}
    </TextLink>
  );
}

// Decision (code): prose tables let the first column wrap and crowd the cells, so tables get our own frame;
// the first column stays on one line and the text columns keep a readable width.
function ProseTable({ className, ...props }: ComponentProps<"table">) {
  return (
    <div className="not-prose my-6 rounded-2xl bg-card p-1">
      <div className="overflow-x-auto rounded-xl bg-background shadow-(--surface-shadow) dark:bg-popover">
        <table
          className={cn(
            "w-full border-collapse text-left text-sm",
            "[&_th]:whitespace-nowrap [&_th]:px-4 [&_th]:py-3 [&_th]:font-medium [&_th]:text-foreground [&_th]:text-xs",
            "[&_th]:border-border [&_th]:border-b",
            "[&_td]:min-w-40 [&_td]:px-4 [&_td]:py-3.5 [&_td]:align-top [&_td]:text-muted-foreground [&_td]:leading-6",
            "[&_td:first-child]:min-w-0 [&_td:first-child]:whitespace-nowrap [&_td:first-child]:font-medium [&_td:first-child]:text-foreground",
            "[&_tbody_tr:not(:last-child)_td]:border-border [&_tbody_tr:not(:last-child)_td]:border-b",
            "[&_a]:underline [&_a]:decoration-border [&_a]:underline-offset-4",
            className,
          )}
          {...props}
        />
      </div>
    </div>
  );
}

const heading = (Tag: "h2" | "h3") =>
  function Heading({ id, children, ...props }: ComponentProps<"h2">) {
    return (
      <Tag id={id} className="group/heading scroll-mt-24" {...props}>
        {children}
        {id ? (
          <a
            href={`#${id}`}
            aria-label="Link to this section"
            className="ml-2 text-muted-foreground no-underline opacity-0 transition-opacity group-hover/heading:opacity-100 focus-visible:opacity-100"
          >
            #
          </a>
        ) : null}
      </Tag>
    );
  };

const components: RendererComponents = { a: ProseLink, table: ProseTable, h2: heading("h2"), h3: heading("h3") };

/** A compiled docvia body with the site's directive components, links, tables and heading anchors. */
export function Prose({ nodes }: { nodes: CompiledBody }) {
  useEffect(() => {
    // Code-block tabs and copy buttons are plain HTML from the compiler; these wire one document listener each.
    import("@docvia/core/react/client").then((m) => {
      m.installCodeGroups();
      m.installCopyButtons();
    });
  }, []);
  return <Renderer nodes={nodes as unknown as RenderOutput} registry={registry} components={components} />;
}
