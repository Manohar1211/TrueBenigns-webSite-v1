# Editing content

Edit files inside src/data. JSON uses double quotes and excludes comments and trailing commas. Keep required arrays and objects, even when clearing optional entries. Use unique, stable lowercase IDs and URL slugs. Rebuild after editing and run node scripts/sitemap.mjs when changing paths.

## Identity and navigation

In company.json update name, tagline, mark, contact and socialLinks. Replace public/favicon.svg for a matching monogram or set logo.light and logo.dark to full wordmarks for the desktop bar. Use a light foreground on the transparent header. Update manifest.json, static title and organization tags in index.html and page SEO titles when rebranding. A social entry looks like this.

```json
{"label":"LinkedIn","href":"https://example.com/social/linkedin"}
```

Use navigation.json links in display order. Use implemented routes for all Our Story children. Change cta for the mobile and footer contact links. New page types need an AppRoutes entry. Footer navigation and service links are derived automatically. Edit footer.json for legal links, newsletter and disclosure copy.

## Photographs and page copy

Place approved compressed photos under public/images. Update home.json slides, actions, quotes, partners and final invitation. The first slide is the initial view. Update about.json for introduction photos, values, stats and process. Use the following image shape for local or HTTPS sources.

```json
{"src":"/images/office.jpg","alt":"Sunlit shared work area","fallback":"/images/fallback.svg"}
```

Edit ourstory.json timeline, chapters and gallery for history. Keep chapter order as journey, mission, milestones and culture because previews use these positions. Edit contact.json for form actions, privacy.json and terms.json for sample policies, and notfound.json for recovery text.

## Directory records

Append to the items array of the relevant file. Copy a working row when possible. Keep slugs unique within that file. Example service for services.json follows.

```json
{"id":"operations","slug":"operations","title":"Operations","category":"Managed IT Services","challenge":"Slow handovers","solution":"Agree on a single owner.","icon":"BriefcaseBusiness","description":"Review a handover.","overview":"Observe a pilot team for a week.","features":["Observation","Review"],"benefits":"Reduce rework","deliverables":"Process map","audience":"Operations leads","image":{"src":"/images/plan.jpg","alt":"Planning documents"},"isDemo":true}
```

For team.json use category for department, title for name and role for designation. Include description, background, experience, expertise, skills and socialLinks. Keep the first four entries as workplace gallery records.

For events.json include title, description, category, image, venue, speaker, agenda as an array, highlight and featured. Use an ISO date with offset such as "2027-09-06T14:00:00+05:30". Registration closes for past dates on detail page load. The first three entries appear on Home.

For pricing.json set currency to a supported three-letter code. Set monthly as a number and discount as a percentage for yearly billing. Each plan's features array must match the comparison row labels in order. Set recommended on one plan.

For faqs.json append a record like the following. Category values also drive filters. Keep Services and Pricing for their page previews. Home shows the first eight questions.

```json
{"id":"pilot-length","category":"Services","title":"How long is a pilot?","description":"A typical pilot lasts two weeks."}
```

Edit each page's seo.title, description, canonicalPath and ogImage. Directory detail metadata uses the record title, description, route and image. Change settings.json for the domain. Retain the demo notice and indexing safeguards until content and publication rights have been reviewed.
