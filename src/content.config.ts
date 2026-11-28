import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const referenceSchema = z.object({
  title: z.string().min(1),
  author: z.string().min(1),
  year: z.number().int().min(1950).max(2100),
  url: z.string().url(),
});

const articles = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(10),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    author: z.string().default("Cryogen Editorial"),
    topic: z.string().min(1),
    tags: z.array(z.string().min(1)).min(1),
    series: z
      .object({
        name: z.string().min(1),
        order: z.number().int().positive(),
      })
      .optional(),
    draft: z.boolean().default(false),
    license: z.string().default("CC BY 4.0"),
    canonicalUrl: z.string().url().optional(),
    references: z.array(referenceSchema).default([]),
  }),
});

export const collections = { articles };
