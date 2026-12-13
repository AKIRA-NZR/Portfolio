import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const localizedString = z.object({
  pt: z.string(),
  en: z.string(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: localizedString,
    type: z.enum(['backend', 'frontend', 'fullstack', 'ai']).default('backend'),
    status: localizedString.optional(),
    summary: localizedString,
    featured: z.boolean().default(false),
    order: z.number().default(99),
    technologies: z.array(
      z.object({
        name: z.string(),
        icon: z.string().optional(),
      })
    ),
    githubUrl: z.string().url().optional(),
    liveUrl: z.string().url().optional(),
  }),
});

export const collections = { projects };
