import type { APIRoute } from 'astro';
// Pages themselves carry "noindex" until SITE_URL is set; crawlers must be able to read that.
export const GET: APIRoute = ({ site }) => new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site)}\n`);
