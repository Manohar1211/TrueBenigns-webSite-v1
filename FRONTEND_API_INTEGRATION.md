# TrueBegins frontend API integration

## Connect the frontend

The root `.env` and tracked `.env.example` use these development values.

```env
VITE_API_BASE_URL=http://192.168.1.100:5000/api
VITE_API_TIMEOUT=10000
VITE_API_REFRESH_INTERVAL=60000
```

1. Replace the example IP with the backend computer's reachable LAN IP. Include the port and one `/api`. The browser running the site must be able to reach that computer. Ask the backend team to confirm the LAN interface, firewall, public GET routes and upload paths.
2. Run `npm install` and `npm run dev`. Restart Vite after editing the environment. Check the browser Network panel for the nine requests below. An empty base URL disables all CMS requests.
3. For Vercel set the three variables in project settings for each environment and redeploy. Use a public HTTPS URL such as `https://api.example.com/api`. Vite embeds these values at build time. Keep all secrets out of VITE variables. The LAN placeholder cannot serve public visitors. An HTTPS site can block HTTP requests and images.
4. The backend team should allow the exact frontend origins including protocol and port for development, preview and `https://truebegins.vercel.app` for production. Return the appropriate Access-Control-Allow-Origin on GET responses and handle OPTIONS if the deployment requires preflight. Allow Accept and serve public uploads over HTTPS. The client omits credentials and uses browser CORS enforcement.

## Data contract and rollout

The mappings below implement the supplied example contract. No live response was available. Confirm section keys, data types and identifiers against the actual CMS before rollout. For example, GET `/api/public/home` can return

```json
{"success":true,"data":{"page":"home","sections":{"hero":[{"id":1,"heading":"Welcome","image":"/uploads/hero.webp","display_order":1}],"client":[]}}}
```

The client checks HTTP success, JSON, success flag, matching page key and a sections object containing arrays of objects. It accepts snake_case, kebab-case and camelCase section and record keys and sorts by display_order. Use one consistent section key per collection. Use a unique id and a stable URL-safe slug per record. A missing slug uses the id. Supply nested arrays as JSON arrays. Text is rendered as text.

Bundled JSON appears immediately on each fresh load. Omit an unmanaged section to retain its previous in-memory value or initial default. For an unseeded database, return `sections: {}` until ready, or seed records before connecting. Publishing a list replaces that complete list. **Send an explicit empty array when deleting the last record.** An omitted key cannot signal deletion. Empty lists can leave existing headings and controls visible. A failed request, timeout or malformed envelope keeps the previous snapshot for that endpoint. A cold offline reload uses the original defaults. A direct visit to a CMS-only slug may briefly show 404 before the collection arrives.

One provider requests all nine pages on mount, route navigation, window focus and the configured interval in milliseconds. It skips in-flight requests per endpoint, keeps identical snapshots unchanged and aborts on unmount. The existing mutation and resize observers handle AOS updates. No persistent cache, hard reload, authentication, form transport or backend changes were added.

## Public GET routes and component mappings

Each route is relative to the base URL. Names below use snake_case. For catalog headings use header, page_header, hero or banner with a first row containing heading, description and image. Existing canonical routes stay fixed.

| Route | Sections and fields | Frontend use |
| --- | --- | --- |
| /public/company | company or info with name, legal_name, logo, dark_logo, mark, favicon, tagline, description, notice, email, phone, address. Optional contact, social_links, navigation, navigation_cta, footer, footer_links and legal_links | Navbar, mobile menu, search, footer, ContactInfo, social links, branding and SEO. Navigation rows take label, path or url, icon and children. Footer supports summary, newsletter, explore, services_title, contact_title, copyright and back. |
| /public/home | hero with heading, accent, description, image, label, button_text, button_url and secondary variants. client with name and logo. testimonials with name, quote, role, photo. technologies with title, icon or logo and description | Hero, Featured client marquee, Quotes, Technologies. settings and actions supply labels and action copy. |
| /public/home | company_overview, statistics, why_choose_us, work_process, featured_services, detailed_services, product_showcase, cta, blogs | Intro, Stats, Why, Process, Featured, Showcase, Product, CTA, Insights and Blog details. Product takes title, label, image, benefits, modules and link. CTA uses hero button fields. Blogs use cover_image and sections or content. events.blogs is also recognized. |
| /public/about | introduction with heading, full_heading, description, intro, image, secondary_image, areas. mission and vision or mission_vision, features, statistics, work_process | About and shared overview. Home-specific sections take precedence on Home. Stats use label, value and optional verified. |
| /public/services | services or items, categories with id and name, category_id or category, icon, features, challenge, solution, benefits, deliverables, audience, detail_url | Directory, detail, search, form choices, explorer tabs and cards. featured or primary selects highlights, showcase selects detailed services and footer selects footer links. Home selections can reference service_id or slug. The managed catalog determines membership. |
| /public/pricing | plans with name, monthly_price, yearly_price, discount, features, popular, button_text, button_url. settings with currency and discount. features for comparison labels | Plans preview, pricing toggle and table. Explicit yearly price wins. Otherwise the annual amount uses twelve monthly payments less the percentage discount. |
| /public/team | members or team with name, designation, profile_image, biography, skills, social_links | Preview gallery, directory, profiles and search. Social links take label and href or platform and url. |
| /public/events | events or items with title, date, location, description, cover_image, gallery_images, agenda, speaker, highlight | Home cards, directory, search, schedule and detail gallery. Use ISO dates with time zone. |
| /public/faqs | faqs or items with category, question and answer | Accordion, filter and shared previews. Services and Pricing previews use those category names. |
| /public/our-story | chapters identified by existing slug or path, or journey/history, mission_vision, milestones, culture. gallery with image and alt | Story and fixed chapter routes, About, Team and Careers previews. Chapter rows can include nested sections. |

Shared aliases include heading/name/question → title, answer/bio/quote → description, designation → role, location → venue, and image/logo/photo/cover_image → image. Unknown icons use the existing fallback. Service, event, team and blog details match slug or id from their collection and render NotFound when absent.

## Assets and scope

SmartImage accepts the existing image dictionary keys, imported asset URLs, public paths, absolute HTTPS URLs and image objects with src, alt and optional fallback. Paths beginning with /uploads/ or uploads/ resolve against the API origin without /api. Failed sources advance through a bounded fallback list ending at /images/fallback.svg. BrandImage retains the local company mark (/favicon.svg). The favicon switches after a successful image load.

Products and Blog retain local page banners and fallback data. Only shared product and article content described above can change. Careers, Contact, Privacy Policy, Terms and Conditions and NotFound retain static page copy, with shared branding, contacts, actions or chapters where present. Forms, newsletter, demo requests, registration and careers submissions remain simulations. The office map, store links, framework UI labels, some promotional headings, demo notices, SEO defaults and route definitions remain local. There is no independent CMS for those pages, arbitrary story routes or standalone detail API. The existing ContactInfo and SmartImage serve the roles of QuickContact and ImageWithFallback.

## Source inventory

Added or populated the configuration, provider, adapters, hooks and nine endpoint wrappers. The existing client, application and shared components were updated in place. All CSS, route definitions, original data files and package dependencies remain unchanged. The ignored local .env was also updated.

- .gitignore
- src/App.jsx
- src/components/collection/Explorer.jsx
- src/components/collection/Gallery.jsx
- src/components/collection/collection.jsx
- src/components/editorial/editorial.jsx
- src/components/faq/faq.jsx
- src/components/footer/footer.jsx
- src/components/forms/forms.jsx
- src/components/hero/hero.jsx
- src/components/mobilemenu/mobilemenu.jsx
- src/components/navbar/Search.jsx
- src/components/navbar/navbar.jsx
- src/components/plans/plans.jsx
- src/components/process/process.jsx
- src/components/quotes/quotes.jsx
- src/components/shared/SocialMark.jsx
- src/components/shared/shared.jsx
- src/components/story/story.jsx
- src/components/topbar/topbar.jsx
- src/pages/directory.jsx
- src/pages/home.jsx
- src/pages/information.jsx
- src/pages/notfound.jsx
- src/seo/SEO.jsx
- .env.example
- src/api/client.js
- src/api/company.api.js
- src/api/home.api.js
- src/api/about.api.js
- src/api/services.api.js
- src/api/pricing.api.js
- src/api/team.api.js
- src/api/events.api.js
- src/api/faqs.api.js
- src/api/ourstory.api.js
- src/config/api.config.js
- src/context/WebsiteDataContext.jsx
- src/hooks/useDynamicData.js
- src/hooks/useImageFallback.js
- src/utils/dataFallback.js
- src/utils/imageResolver.js
- src/utils/responseNormalizer.js

## Verification

- npm install, npm run lint, npm run build and git diff --check passed.
- A temporary Playwright Chromium run against the production build intercepted CMS traffic. Offline checks loaded the main routes, all four story chapters, representative service, event, team and article details and an unknown URL. The local header mark loaded.
- Simulated responses exercised dynamic hero content, requests at the backend upload origin, broken image and logo fallback, search navigation, focus revalidation, last-good retention, explicit empty sections and removal of four detail records. Each deleted detail switched to 404. The browser clock advanced 60 seconds and newly published service data appeared. Request counts showed one GET per endpoint per tested cycle.
- Checked the mobile menu, yearly pricing and FAQ accordion at 390px and checked page width at 768px. No page exceptions or duplicate-key messages were observed in the production run. Production React suppresses some development diagnostics. These smoke checks do not establish pixel parity across every device or theme.
- Live API payloads, backend CORS, real uploaded files, deployment and real CMS edits remain unverified. Replace the placeholder URL and compare the Network responses against this contract before production use.
