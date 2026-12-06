import { getCollection } from 'astro:content';

// Every work entry that should be visible: published ones always,
// drafts only in the local preview (npm run dev).
export async function getWork() {
  const entries = await getCollection('work', ({ data }) => !data.draft || import.meta.env.DEV);
  return entries.sort(
    (a, b) => a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );
}
