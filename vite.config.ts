import { fileURLToPath } from "node:url";
import { cloudflare } from "@cloudflare/vite-plugin";
import { docvia } from "@docvia/build/vite";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const root = (path: string) => fileURLToPath(new URL(path, import.meta.url));

// Imported only by some routes, so the startup scan misses them. A late SSR re-bundle leaves the Worker with two
// React copies ("Invalid hook call ... reading 'useMemo'"), so pre-bundle them up front.
const LATE_DEPS = [
  "@base-ui/react/checkbox",
  "@base-ui/react/collapsible",
  "@base-ui/react/preview-card",
  "@base-ui/react/scroll-area",
  "@base-ui/react/separator",
  "@base-ui/react/switch",
  "@base-ui/react/tabs",
  "@unpic/react/base",
  "unpic",
];

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
    // Explicit too: tsconfigPaths only covers files tsconfig includes.
    alias: [
      { find: /^@\//, replacement: root("./src/") },
      { find: /^~\//, replacement: root("./src/") },
      { find: /^root\//, replacement: root("./") },
    ],
  },
  // Mermaid loads lazily from post bodies, so the startup scan misses it. Left undeclared, dev finds it
  // mid-session, re-bundles and reloads, and any in-flight lazy import() fails.
  optimizeDeps: { include: ["mermaid", "@docvia/core/react/client", ...LATE_DEPS] },
  environments: {
    ssr: {
      optimizeDeps: {
        // docvia() only adds its runtime to the client's optimizeDeps, so the Worker found it late and loaded a
        // second React. The source modules are what its generated collection code imports.
        include: [
          "@docvia/core/react",
          "@docvia/core/source",
          "@docvia/core/source/internal",
          "@docvia/core/source/macro-runtime",
          "@docvia/search",
          ...LATE_DEPS,
        ],
        // Client-only (see components/prose/mermaid.tsx); never loaded in the Worker.
        exclude: ["mermaid"],
      },
    },
  },
  plugins: [docvia(), tailwindcss(), cloudflare({ viteEnvironment: { name: "ssr" } }), tanstackStart(), viteReact()],
});
