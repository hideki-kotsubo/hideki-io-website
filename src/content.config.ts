import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    year_start: z.number(),
    year_end: z.number().optional(),
    client: z.string().optional(),
    industry: z.string(),
    tags: z.array(z.string()),
    summary: z.string(),
    status: z.enum(['active', 'completed', 'discontinued']),
    featured: z.boolean().default(false),
    cover_image: z.string().optional(),
  }),
});

export const collections = { projects };
