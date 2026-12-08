import { defineConfig } from 'astro/config';

// Set SITE_URL where the site is hosted. Until then every page asks Google not to list it,
// so test copies with placeholder details never show up in search.
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.com',
  trailingSlash: 'always',
});
