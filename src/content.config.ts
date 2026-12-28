import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const entries = (name: string) =>
  glob({ base: `./src/content/${name}`, pattern: '**/*.{md,mdx}' });

const work = defineCollection({
  loader: entries('work'),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    role: z.string(),
    /** Dates as shown, such as "May to August 2026". */
    when: z.string(),
    location: z.string(),
    /** Lines for the CV, HTML allowed. */
    cv: z.array(z.string()),
  }),
});

const research = defineCollection({
  loader: entries('research'),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    kind: z.enum(['paper', 'working paper']),
    /** Where a paper was accepted. */
    venue: z.string().optional(),
    /** Year of a working paper. */
    year: z.number().optional(),
  }),
});

const writing = defineCollection({
  loader: entries('writing'),
  schema: z.object({
    title: z.string(),
    kind: z.enum(['essay', 'article']),
    /** Year, or full date. */
    date: z
      .union([z.date().transform((d) => d.toISOString().slice(0, 10)), z.number().transform(String)])
      .refine((d) => /^\d{4}(-\d{2}-\d{2})?$/.test(d), 'Use 2025 or 2025-04-12'),
    venue: z.string(),
    link: z.url(),
  }),
});

export const collections = { work, research, writing };
