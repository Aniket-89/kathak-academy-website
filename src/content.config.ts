import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    cover: z.string().optional().nullable(),
    draft: z.boolean().default(false),
  }),
});

const classes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/classes' }),
  schema: z.object({
    name: z.string(),
    ageGroup: z.string(), image: z.string().nullish(),
    level: z.string(),
    duration: z.string(),
    order: z.number().default(0),
    summary: z.string(),
    adult: z.boolean().default(false),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: z.object({
    name: z.string(),
    relation: z.string(),
    quote: z.string(),
    order: z.number().default(0),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/gallery' }),
  schema: z.object({
    image: z.string(),
    caption: z.string(),
    youtube: z.string().optional().nullable(),
    order: z.number().default(0),
  }),
});

export const collections = { blog, classes, testimonials, gallery };
