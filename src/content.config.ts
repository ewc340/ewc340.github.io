import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const links = z
  .object({
    code: z.string().optional(),
    paper: z.string().optional(),
    demo: z.string().optional(),
    poster: z.string().optional(),
    website: z.string().optional(),
  })
  .default({});

const writing = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/writing" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    group: z.enum(["apps", "research"]), // which section of /projects it appears in
    area: z.enum(["Web App", "Systems", "AI & Data", "Security", "Blockchain", "HCI"]),
    tags: z.array(z.string()).default([]),
    context: z.string(), // course, lab, or venue
    team: z.number().default(1),
    links,
    thumbnail: z.object({ src: image(), still: image().optional(), alt: z.string() }).optional(),
    featured: z.boolean().default(false),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/research" }),
  schema: z.object({
    title: z.string(),
    shortTitle: z.string(),
    summary: z.string(),
    affiliation: z.string(),
    period: z.string(),
    tags: z.array(z.string()).default([]),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    publications: z.array(
      z.object({
        title: z.string(),
        authors: z.string(),
        venue: z.string(),
        year: z.number(),
        url: z.string().optional(),
      }),
    ),
    links,
    order: z.number().default(0),
  }),
});

export const collections = { writing, projects, research };
