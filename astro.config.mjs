import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: process.env.PAGES_SITE || undefined,
  base: process.env.PAGES_BASE || '/',
  trailingSlash: 'always',
});
