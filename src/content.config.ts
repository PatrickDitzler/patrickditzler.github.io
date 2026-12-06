import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { kinds } from './site';

// One Markdown file in src/content/work/ is one piece of work.
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    // One sentence: what it is.
    summary: z.string(),
    // One or more kinds from src/site.ts. The piece is listed under the first;
    // the others show as a small "also" label.
    kinds: z.array(z.enum(kinds)).min(1),
    // Link to the code, if it is public.
    repo: z.url().optional(),
    // Lower numbers come first within a kind.
    order: z.number().default(100),
    // Drafts show in the local preview only. They are never published.
    draft: z.boolean().default(false),
  }),
});

export const collections = { work };
