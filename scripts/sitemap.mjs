import { readFileSync, writeFileSync } from "node:fs";
const read = (name) =>
  JSON.parse(readFileSync("src/data/" + name + ".json", "utf8"));
const domain = read("settings").seo.siteUrl;
const paths = [
  "home",
  "about",
  "services",
  "pricing",
  "team",
  "events",
  "faqs",
  "ourstory",
  "contact",
  "products",
  "blog",
  "careers",
  "privacy",
  "terms",
].flatMap((name) => {
  const page = read(name),
    base = page.seo.canonicalPath;
  return [
    base,
    ...(page.link ? [page.link] : []),
    ...(page.chapters || []).map((x) => x.path),
    ...(page.items || []).filter((x) => x.slug).map((x) => base + "/" + x.slug),
  ];
});
writeFileSync(
  "public/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    paths
      .map((path) => "<url><loc>" + new URL(path, domain).href + "</loc></url>")
      .join("\n") +
    "\n</urlset>\n",
);
