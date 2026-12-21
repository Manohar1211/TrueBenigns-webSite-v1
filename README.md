# TrueBegins

Independent academic corporate website built with Vite, React, React Router DOM, Lucide, AOS, CSS and Google Fonts. The site demonstrates IT, training and workforce services with searchable directories, department pages, event listings, a plan comparison, FAQs and an illustrated company journey.

## Run locally

Use a modern Node release compatible with the installed Vite version. Development was tested using Node 26.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For a release check run the following.

```sh
node scripts/sitemap.mjs
npm run lint
npm run build
npm run preview
```

Publish the contents of dist with a fallback to index.html. See [deployment](documents/DEPLOYMENT.md).

## Project map

- src/routes and src/layouts define the shell and route matching.
- src/pages and src/components compose views and shared controls.
- src/data contains editable JSON. Start with company.json and home.json. See the [editing guide](documents/CONTENT_MANAGEMENT.md).
- src/context, src/hooks, src/seo and src/utils manage shared behavior.
- src/styles defines the [design system](documents/DESIGN_SYSTEM.md). Component styles live alongside their JSX.
- public/images contains generated WebP illustrations, existing stock JPEGs and a local SVG fallback. Replace samples with approved assets before release.
- documents covers [architecture](documents/ARCHITECTURE.md), [motion](documents/ANIMATION_GUIDE.md), [SEO](documents/SEO_GUIDE.md) and [testing](documents/TESTING_CHECKLIST.md).

Commercial offers, testimonials, partnerships and events are illustrative. Contact channels come from the supplied brief. The site has no official affiliation. Use fictional inputs only. Enquiries, registration and newsletter submissions are local simulations without delivery, payment or persistent form storage. Social links use example.com and the optional map embed is disabled. Crawling and indexing are disabled by default.

## Routes

The primary pages are /, /about, /services, /pricing, /team, /events, /faqs and /our-story. Services, departments and events accept an additional /:slug segment. The story chapters use /our-story/journey, /our-story/mission-vision, /our-story/milestones and /our-story/culture. Other pages include /products, /products/pplsync, /blog, /blog/:slug, /careers, /contact, /privacy-policy and /terms-and-conditions. Unknown paths show the recovery page.

## Configure the preview

Follow [content replacement](documents/CONTENT-REPLACEMENT-GUIDE.md) for photography, profiles, links and forms. Set plans[].monthly and discount in src/data/pricing.json. Replace company.json socialLinks with confirmed URLs. For real consultation and newsletter delivery, replace submitDemo in src/utils/formService.js with an approved server integration, pass validated values and mode from forms.jsx, and change the demo labels only after end-to-end delivery testing. Never include credentials in the browser bundle.

Review the [launch checklist](documents/PRE-LAUNCH-CHECKLIST.md) before making this public.
