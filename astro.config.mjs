import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://elsadek-alumetal-web.pages.dev',
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => !page.includes('/warranty/'),
    }),
  ],
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
