import type { APIRoute } from 'astro';
import choreography from '../data/choreography.json';
import { getPosts } from '../lib/content.ts';

const skip = ['404', 'credits', ...(choreography.show ? [] : ['choreography'])];
const names = [...Object.keys(import.meta.glob('./*.astro')), ...Object.keys(import.meta.glob('./blog/index.astro'))].map((f) => f.replace(/^\.\/|\.astro$/g, ''));

export const GET: APIRoute = async ({ site }) => {
  const paths = names.filter((n) => !skip.includes(n)).map((n) => (n === 'index' ? '/' : `/${n.replace(/\/index$/, '')}/`));
  const posts = (await getPosts()).map((p) => `/blog/${p.id}/`);
  const urls = [...paths, ...posts].map((p) => `<url><loc>${new URL(p, site)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
