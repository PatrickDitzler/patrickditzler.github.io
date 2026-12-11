import type { APIRoute } from 'astro';
import { getWork } from '../work';

function escapeXml(value: string): string {
  return value.replace(/[<>&'"]/g, (ch) => {
    switch (ch) {
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '&':
        return '&amp;';
      case "'":
        return '&apos;';
      case '"':
        return '&quot;';
      default:
        return ch;
    }
  });
}

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://patrickditzler.github.io');
  const work = await getWork();

  const urls: { loc: string; lastmod?: string }[] = [
    { loc: new URL('/', base).href },
    { loc: new URL('/about/', base).href },
  ];

  if (work.length > 0) {
    urls.push({ loc: new URL('/work/', base).href });
    for (const entry of work) {
      urls.push({
        loc: new URL(`/work/${entry.id}/`, base).href,
        lastmod: entry.data.date?.toISOString().slice(0, 10),
      });
    }
  }

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(({ loc, lastmod }) =>
      lastmod
        ? `  <url><loc>${escapeXml(loc)}</loc><lastmod>${lastmod}</lastmod></url>`
        : `  <url><loc>${escapeXml(loc)}</loc></url>`,
    ),
    '</urlset>',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
