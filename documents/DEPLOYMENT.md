# Deployment

Install with npm install on a compatible Node version. From the root run node scripts/sitemap.mjs, npm run lint and npm run build. Run npm run preview to inspect dist locally. Do not expose the development server as a production host.

## Netlify

Select the project root, build with npm run build and publish dist. public/_redirects supplies the SPA rewrite. public/_headers adds noindex. Test direct loads, refreshes and actual asset URLs.

## Vercel

Choose Vite, npm run build and dist. The root vercel.json supplies the history fallback and assignment robots header. Check the preview before assigning a domain.

## Other static hosts

Upload dist contents at the domain root. Serve existing assets first and fall back to /index.html for client paths. For nginx use `try_files $uri $uri/ /index.html;` in the root location. Enable HTTPS, serve HTML with revalidation and cache hashed assets. Set X-Robots-Tag to noindex, nofollow for the demo.

Set the origin in src/data/settings.json before regenerating the sitemap and rebuilding. Keep example.com and indexing safeguards for the assignment. Follow SEO_GUIDE.md before changing public visibility. No deployment is performed by a local build.
