import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const daily = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/daily" }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    tags: z.array(z.string()).optional(),
    summary: z.string().optional(),
  }),
});

const weekly = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/weekly" }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    tags: z.array(z.string()).optional(),
    summary: z.string().optional(),
  }),
});

const en = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/en" }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    tags: z.array(z.string()).optional(),
    summary: z.string().optional(),
  }),
});

const topics = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/topics" }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    type: z.literal("topic"),
    tags: z.array(z.string()).optional(),
    summary: z.string().optional(),
  }),
});

const tools = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/tools" }),
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    tags: z.array(z.string()).optional(),
    summary: z.string().optional(),
    last_updated: z.string(),
    auto_updated: z.boolean().default(true),
  }),
});

const models = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/models" }),
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    tags: z.array(z.string()).optional(),
    summary: z.string().optional(),
    data_source: z.string(),
    benchmarks: z.array(z.string()).optional(),
    last_updated: z.string(),
    auto_updated: z.boolean().default(true),
  }),
});

export const collections = { daily, weekly, en, topics, tools, models };
