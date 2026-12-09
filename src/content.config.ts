import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guidesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(['bg', 'en']).default('bg'),
    pubDate: z.coerce.date(),
    modDate: z.coerce.date().optional(),
    author: z.string().default('Екипът на IPTV Bulgaria'),
    category: z.string().default('Ръководство за стрийминг'),
    readingTime: z.string().default('6'),
    quickSummary: z.string(),
    keywords: z.array(z.string()).default([]),
    toc: z
      .array(
        z.object({
          title: z.string(),
          anchor: z.string(),
        })
      )
      .optional(),
    faqs: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = {
  guides: guidesCollection,
};
