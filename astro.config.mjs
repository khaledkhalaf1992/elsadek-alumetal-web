import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://elsadek-alumetal-web.pages.dev',
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => !page.includes('/warranty/'),
      // Priority/sitemap hints: city landing pages are the commercial entries,
      // the gallery carries the image inventory.
      serialize(item) {
        const path = new URL(item.url).pathname;
        if (path === '/') {
          return { ...item, changefreq: 'weekly', priority: 1.0 };
        }
        if (path.startsWith('/areas/') && path !== '/areas/') {
          return { ...item, changefreq: 'monthly', priority: 0.9 };
        }
        if (['/kitchens', '/windows-doors', '/maintenance-mansoura', '/kitchen-planner'].includes(path)) {
          return { ...item, changefreq: 'monthly', priority: 0.85 };
        }
        if (path === '/portfolio') {
          return { ...item, changefreq: 'weekly', priority: 0.8 };
        }
        return { ...item, changefreq: 'monthly', priority: 0.6 };
      },
    }),
  ],
  output: 'static',
  build: {
    inlineStylesheets: 'auto',
  },
});
