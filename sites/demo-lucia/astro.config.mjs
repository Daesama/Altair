// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Se publica dentro de altairdev.com, en /demos/lucia/ (ver tools/build-web.mjs).
export default defineConfig({
  site: 'https://altairdev.com',
  base: '/demos/lucia/',
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: { format: 'directory' },
  integrations: [
    sitemap(),
  ],
});
