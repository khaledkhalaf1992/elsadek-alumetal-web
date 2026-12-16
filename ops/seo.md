# Elsadek production delivery

Cloudflare Pages project elsadek-alumetal-web is uploaded manually. The deployment observed on 2026-12-16 (0a3d8f46) has a different revision from GitHub main. Do not overwrite its content without comparing both builds.

Worker elsadek-seo runs ops/elsadek-seo.mjs as an ES module on elsadek.mansoura.city/* only. Its upstream is the current Pages response. It normalizes production URLs, serves the Search Console verification meta tag, and adds GTM-TGTWLZRL to public HTML. Keep the route active across Pages releases. Do not add a separate GA4 snippet. The container routes events to G-DD5DZFP8Z9. Form submission indicates an attempt to open WhatsApp, not a delivered message or sale. Never send form values to analytics.

For release checks, verify robots.txt, sitemap-index.xml, sitemap-0.xml and the homepage canonical on the custom domain. Search Console should accept the live URL. Verify one page_view per load in GA4. Roll back by restoring the previous Worker version or removing this specific route to serve Pages unchanged. Removing the route also removes tracking and the verification meta tag.
