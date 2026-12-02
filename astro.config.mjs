import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://edwardchoi.me",
  prefetch: { prefetchAll: true },
  markdown: {
    // Leave ```mermaid blocks as plain code so the post page can render them as diagrams.
    syntaxHighlight: { type: "shiki", excludeLangs: ["mermaid"] },
  },
});
