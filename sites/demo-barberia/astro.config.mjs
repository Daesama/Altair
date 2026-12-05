// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Se publica dentro de altairdev.com, en /demos/barberia/ (ver tools/build-web.mjs).
export default defineConfig({
  site: 'https://altairdev.com',
  base: '/demos/barberia/',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: { format: 'directory' },
  integrations: [
    sitemap(),
  ],
});
