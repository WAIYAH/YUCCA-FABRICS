import { env } from 'cloudflare:workers';
import type { APIRoute } from 'astro';

/**
 * Blocks only private and machine routes. Sign-in, bag and checkout pages stay crawlable on purpose: they are
 * linked from every page and carry a noindex tag, which search engines can only obey if they may fetch the page
 * (a blocked URL can still be indexed from links alone).
 */
export const GET: APIRoute = ({ url }) => {
  const base = env.SITE_URL || url.origin;
  const body = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /account',
    'Disallow: /api/',
    'Disallow: /order/',
    'Disallow: /classes/booking/',
    '',
    `Sitemap: ${new URL('/sitemap.xml', base)}`,
  ].join('\n');
  return new Response(`${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' } });
};
