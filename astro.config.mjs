import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hideki.codexbase.dev',
  integrations: [sitemap()],
  build: {
    assets: '_assets',
  },
});
