import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    description: z.string(),
    category: z.enum([
      'recommendation',
      'review',
      'lines',
      'ip-types',
      'protocols',
      'clients',
      'guides',
      'troubleshooting',
    ]),
    primaryKeyword: z.string(),
    secondaryKeywords: z.array(z.string()).default([]),
    publishedAt: z.string(),
    updatedAt: z.string(),
    readingMinutes: z.number().default(8),
    featured: z.boolean().default(false),
    pillar: z.boolean().default(false),
    brandSlug: z.string().optional(),
    schemaType: z.enum(['Article', 'BlogPosting', 'HowTo']).default('Article'),
    summaryAnswer: z.string(),
    faq: z
      .array(
        z.object({
          q: z.string(),
          a: z.string(),
        })
      )
      .default([]),
    howToSteps: z
      .array(
        z.object({
          name: z.string(),
          text: z.string(),
        })
      )
      .default([]),
    references: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().optional(),
        })
      )
      .default([]),
    relatedSlugs: z.array(z.string()).default([]),
  }),
});

export const collections = { articles };
