# Search and sharing

src/seo/SEO.jsx uses settings.json and page seo objects. It updates the title, description, canonical link, Open Graph and Twitter metadata and replaces JSON-LD on navigation. Detail records derive metadata from visible fields. WebSite describes the demo homepage and BreadcrumbList describes inner routes. Fictional people, services, events and review claims are excluded from business markup.

Use an absolute siteUrl in settings.json and root-relative canonicalPath and ogImage. Run node scripts/sitemap.mjs from the repository root after changes. It lists page, chapter and record URLs and excludes errors.

The assignment uses example.com, a static noindex tag in index.html, allowIndexing false in settings.json and Disallow / in public/robots.txt. Keep all safeguards for previews. A crawler blocked by robots may never see noindex. Use host access controls for private work.

Before an authorized release, verify every claim and asset, set the deployment origin, regenerate the sitemap, update the static head, change allowIndexing, remove deployment noindex headers, allow crawling and reference the real sitemap. Keep unknown URLs excluded. Serve a real 404 status where supported. Inspect rendered metadata and social cards for each template.

Static hosting returns one HTML shell and usually status 200 for fallback routes. Some crawlers and social previews never run JavaScript. Prerender or statically generate per-route head tags and HTML before depending on discoverability.
