import { defineCollection, reference, z } from "astro:content";
import { glob } from "astro/loaders";

const categories = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/data/categories" }),
  schema: z.object({
    name: z.string(),
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),
  }),
});

const games = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/data/games" }),
  schema: z.object({
    title: z.string(),
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),
    embedUrl: z.string(),
    jump: z.boolean().optional(),
    image: z.object({
      url: z.string(),
      alt: z.string(),
    }),
    category: reference("categories"),
    tags: z.array(z.string()),
    rating: z.number(),
    isTrending: z.boolean(),
    isPopular: z.boolean(),
    publishedAt: z.string().date(),
  }),
});

export const collections = { games, categories };
