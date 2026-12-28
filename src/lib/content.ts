import { getCollection } from 'astro:content';

export const getWork = async () =>
  (await getCollection('work')).sort((a, b) => a.data.order - b.data.order);

export const getResearch = async () =>
  (await getCollection('research')).sort((a, b) => a.data.order - b.data.order);

/** Newest first. */
export const getWriting = async () =>
  (await getCollection('writing')).sort(
    (a, b) => b.data.date.localeCompare(a.data.date) || a.data.title.localeCompare(b.data.title),
  );

/** "2025" stays as it is. "2025-04-12" becomes "April 12, 2025". */
export function formatDate(date: string): string {
  if (date.length === 4) return date;
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
