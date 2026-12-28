import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getWriting } from '../lib/content';
import { url } from '../lib/url';

/** Pieces with a full date. */
export async function GET(context: APIContext) {
  const dated = (await getWriting()).filter(({ data }) => data.date.length === 10);
  return rss({
    title: 'Rithwik Shivnani: Writing',
    description: 'Writing by Rithwik Shivnani.',
    site: new URL(url(), context.site),
    items: dated.map(({ data }) => ({
      title: data.title,
      link: data.link,
      description: `Published in ${data.venue}.`,
      pubDate: new Date(`${data.date}T12:00:00Z`),
    })),
    customData: '<language>en-us</language>',
  });
}
