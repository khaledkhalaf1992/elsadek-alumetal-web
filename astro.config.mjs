import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://elsadek-alumetal-web.pages.dev',
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => !page.includes('/warranty/'),
      // lastmod tells Google which URLs actually changed on this deploy, so it
      // re-crawls those first instead of re-reading all 26.
      lastmod: new Date(),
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
        if (['/kitchens', '/windows-doors', '/maintenance-mansoura', '/kitchen-planner', '/prices'].includes(path)) {
          return { ...item, changefreq: 'monthly', priority: 0.85 };
        }
        if (path === '/areas') {
          return { ...item, changefreq: 'monthly', priority: 0.8 };
        }
        if (path === '/portfolio' || path === '/design-3d' || path === '/contact') {
          return { ...item, changefreq: 'monthly', priority: 0.8 };
        }
        return { ...item, changefreq: 'monthly', priority: 0.6 };
      },
    }),
  ],
  output: 'static',
  // Emit /path/index.html but advertise /path everywhere (canonical + internal
  // links), so crawlers never see two URLs for one page. Cloudflare Pages
  // serves /path directly without a redirect.
  trailingSlash: 'never',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
});
