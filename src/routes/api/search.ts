import { createFromSource, createSearchHandler } from "@docvia/search";
import { createFileRoute } from "@tanstack/react-router";
import { source } from "@/lib/source";

const handler = createFromSource(source).then(createSearchHandler);

export const Route = createFileRoute("/api/search")({
  server: {
    handlers: {
      GET: async ({ request }) => (await handler)(request),
    },
  },
});
