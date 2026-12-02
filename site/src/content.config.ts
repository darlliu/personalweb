import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(),
    date: z.coerce.date(),
    slug: z.string(),
    description: z.string().default('Notes on machine learning and building things.'),
    category: z.string().default('Engineering'),
    featuredTitle: z.string().optional(),
    featuredImage: z.string().startsWith('/images/').optional(),
    socialImage: z.object({
      path: z.string().startsWith('/images/'),
      alt: z.string().min(1),
    }).optional(),
    draft: z.boolean().default(false),
  }),
});
export const collections = { blog };
