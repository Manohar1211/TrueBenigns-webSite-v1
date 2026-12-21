# Replacing demonstration content

Start in src/data. Rebuild after editing and regenerate the sitemap after changing routes.

| Item | Location and changes |
| --- | --- |
| Identity | company.json controls name, legalName, tagline, mark and logo.light and logo.dark. Replace public/favicon.svg and update index.html and public/manifest.json too. |
| Photos | Replace files in public/images or change symbolic entries in images.js. The generated WebPs illustrate workplace scenarios. Use home.json slides for hero order, about.json image and secondary for office photos, team.json items for workplace photos and ourstory.json gallery for stock photos. SmartImage also accepts an object with src, alt and optional fallback. Update page SEO images in parallel. |
| Clients | Keep references.json private to the review process. The visible home.json partners array contains fictional wordmarks. For approved artwork, render SmartImage in Featured instead of the text mark. Enable a statistic only after verifying the value and its scope. |
| Contact | Update company.json contact, socialLinks, mapEmbed and stores. Supply a Google Maps embed URL only after privacy review. Directions use the address. Store links appear when populated. Review footer.json and both draft legal pages. |
| Pricing | Change pricing.json plans, monthly amounts in USD and discount percentage. The annual amount is calculated before currency formatting. Align feature positions across plans. |
| Team | The first four team.json items populate the workplace gallery. Keep department records until approved profiles and consent are available. Add only verified details and adapt the department labels for personal profiles. |
| Testimonials | Update home.json quotes and quotesLabel after securing consent and usage rights. Replace portraits alongside quotes. |
| Editorial | blog.json items control draft attribution context, sections, category and article slugs. Update reading time in editorial.jsx if articles grow. events.json items control sample agendas and categories. Only add dates and venues when confirmed. |
| Product | company.json contains the product name and tagline. products.json controls the detail copy, link, modules and benefits. Keep the route in AppRoutes.jsx synchronized. |
| Integration | No endpoint is configured. Replace submitDemo in src/utils/formService.js. Pass validated FormData, selection and mode from forms.jsx to a server-side handler. Support cancellation on unmount. Keep subscription consent distinct from enquiries. Show success only after a confirmed response. |

See CONTENT_MANAGEMENT.md for JSON examples.
