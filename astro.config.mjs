// @ts-check
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// `site` must be the real final domain (canonical URLs, sitemap). Change it here and in src/data/site.ts.
export default defineConfig({
  site: 'https://clancy-lab.netlify.app',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
