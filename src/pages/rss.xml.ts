import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";
import { SITE } from "../site.config";

export async function GET(context: APIContext) {
  const posts = await getCollection("writing", (p) => !p.data.draft);
  return rss({
    title: `${SITE.name} — Writing`,
    description: SITE.description,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      description: p.data.description,
      pubDate: p.data.date,
      link: `/writing/${p.id}/`,
    })),
  });
}
