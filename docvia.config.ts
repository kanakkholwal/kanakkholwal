import { defineConfig } from "@docvia/build/vite";
import { createReactRenderer } from "@docvia/core/react";
import { mermaid } from "@docvia/plugin-mermaid";
import { shiki } from "@docvia/plugin-shiki";

type MdNode = {
  type: string;
  children?: MdNode[];
  position?: { start: { offset?: number }; end: { offset?: number } };
};

// Docvia turns `:name` text directives into block divs that split the paragraph, and prose like "key:value"
// parses as one. Put their source back as text; components use `::leaf` and `:::block` directives.
function remarkTextDirectivesAsText() {
  return (tree: MdNode, file: { value: unknown }) => {
    const source = String(file.value);
    const walk = (node: MdNode) => {
      if (!node.children) return;
      node.children = node.children.map((child) => {
        if (child.type !== "textDirective") {
          walk(child);
          return child;
        }
        const { start, end } = child.position ?? { start: {}, end: {} };
        return { type: "text", value: source.slice(start.offset ?? 0, end.offset ?? 0) } as MdNode;
      });
    };
    walk(tree);
  };
}

const remarkPlugins = [remarkTextDirectivesAsText];

export default defineConfig({
  renderer: createReactRenderer({ staticHtml: { keepTags: ["a", "img", "table", "h2", "h3"] } }),
  plugins: [
    mermaid(),
    shiki({
      themes: { light: "github-light", dark: "github-dark" },
      langs: ["ts", "tsx", "js", "jsx", "json", "bash", "shell", "yaml", "go", "rust", "python", "sql", "css", "html"],
    }),
  ],
  markdown: { remarkPlugins },
});
