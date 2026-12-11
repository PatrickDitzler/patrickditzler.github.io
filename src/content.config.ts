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
    // the others show as a small label.
    kinds: z.array(z.enum(kinds)).min(1),
    // Optional date (YYYY-MM-DD or YYYY-MM) when the piece was published or finished.
    date: z.coerce.date().optional(),
    // Link to the code, if it is public.
    repo: z.url().optional(),
    // Optional live site, demo, or external page for the piece.
    url: z.url().optional(),
    // Custom label for the live link button (defaults to "Open project").
    urlLabel: z.string().optional(),
    // Pin to the Home page once there are more than a few entries.
    featured: z.boolean().default(false),
    // Lower numbers come first within a kind.
    order: z.number().default(100),
    // Drafts show in the local preview only. They are never published.
    draft: z.boolean().default(false),
  }),
});

export const collections = { work };
