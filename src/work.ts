import { getCollection, type CollectionEntry } from 'astro:content';
import { kinds, type Kind } from './site';

export type WorkEntry = CollectionEntry<'work'>;

export interface WorkGroup {
  kind: Kind;
  slug: string;
  items: WorkEntry[];
  start: number;
}

// Every work entry that should be visible: published ones always,
// drafts only in the local preview (npm run dev).
export async function getWork(): Promise<WorkEntry[]> {
  const entries = await getCollection('work', ({ data }) => !data.draft || import.meta.env.DEV);
  return entries.sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}

// Entries shown on the Home page: featured entries first, then the rest in order.
export function getFeaturedWork(entries: WorkEntry[], limit = 3): WorkEntry[] {
  const featured = entries.filter((entry) => entry.data.featured);
  const rest = entries.filter((entry) => !entry.data.featured);
  return [...featured, ...rest].slice(0, limit);
}

// URL-safe anchor id for a kind heading on the Work page.
export function slugifyKind(kind: string): string {
  return kind
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// Each piece is listed once, under its first kind, so nothing repeats.
// "start" keeps the row numbers counting on from one group to the next.
export function groupWorkByKind(entries: WorkEntry[]): WorkGroup[] {
  let count = 0;
  return kinds
    .map((kind) => ({
      kind,
      slug: slugifyKind(kind),
      items: entries.filter((entry) => entry.data.kinds[0] === kind),
    }))
    .filter((group) => group.items.length > 0)
    .map((group) => {
      const start = count + 1;
      count += group.items.length;
      return { ...group, start };
    });
}

// Previous and next entries in the Work page display order.
export function getAdjacentWork(
  entries: WorkEntry[],
  currentId: string,
): { prev?: WorkEntry; next?: WorkEntry } {
  const ordered = groupWorkByKind(entries).flatMap((group) => group.items);
  const index = ordered.findIndex((entry) => entry.id === currentId);
  if (index === -1) return {};
  return {
    prev: index > 0 ? ordered[index - 1] : undefined,
    next: index < ordered.length - 1 ? ordered[index + 1] : undefined,
  };
}
