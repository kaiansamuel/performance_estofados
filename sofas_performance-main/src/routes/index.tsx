import { createFileRoute } from "@tanstack/react-router";
import siteHtml from "@/site.html?raw";

export const Route = createFileRoute("/")({
  server: {
    handlers: {
      GET: () =>
        new Response(siteHtml, {
          headers: { "Content-Type": "text/html; charset=utf-8" },
        }),
    },
  },
  component: () => null,
});
