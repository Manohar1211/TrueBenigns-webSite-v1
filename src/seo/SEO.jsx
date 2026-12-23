import useDynamicData from "../hooks/useDynamicData";
import { useEffect } from "react";
import settings from "../data/settings.json";

function updateMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

export default function SEO({ data = {} }) {
  const { company } = useDynamicData();

  useEffect(() => {
    const title = data.title || settings.application.name;

    const description = data.description || settings.seo.defaultDescription;

    document.title = title;

    updateMeta("name", "description", description);

    updateMeta(
      "name",
      "robots",
      settings.seo.allowIndexing
        ? data.robots || "index, follow"
        : "noindex, nofollow",
    );

    updateMeta("property", "og:title", data.ogTitle || title);

    updateMeta("property", "og:description", data.ogDescription || description);

    const image = new URL(data.ogImage || company.mark, settings.seo.siteUrl)
      .href;
    updateMeta("property", "og:image", image);
    updateMeta("name", "twitter:image", image);
    updateMeta("name", "twitter:card", "summary_large_image");
    updateMeta("property", "og:site_name", company.name);

    updateMeta("name", "twitter:title", data.ogTitle || title);

    updateMeta(
      "name",
      "twitter:description",
      data.ogDescription || description,
    );

    let canonical = document.head.querySelector('link[rel="canonical"]');

    if (settings.seo.siteUrl && data.canonicalPath) {
      const canonicalUrl = new URL(data.canonicalPath, settings.seo.siteUrl)
        .href;

      if (!canonical) {
        canonical = document.createElement("link");
        canonical.rel = "canonical";
        document.head.appendChild(canonical);
      }

      canonical.href = canonicalUrl;

      updateMeta("property", "og:url", canonicalUrl);
    } else {
      canonical?.remove();

      document.head.querySelector('meta[property="og:url"]')?.remove();
    }
    const script = document.createElement("script");
    script.type = "application/ld+json";
    const path = data.canonicalPath || "/";
    const crumbs = path.split("/").slice(1);
    const schema =
      path === "/"
        ? {
            "@type": "WebSite",
            name: company.name,
            url: settings.seo.siteUrl,
            description,
          }
        : {
            "@type": "BreadcrumbList",
            itemListElement: ["Home", ...crumbs].map((name, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name:
                i === crumbs.length
                  ? title.split(" | ")[0]
                  : name.replaceAll("-", " "),
              item: new URL(
                "/" + crumbs.slice(0, i).join("/"),
                settings.seo.siteUrl,
              ).href,
            })),
          };
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      ...schema,
    });
    document.head.append(script);
    return () => script.remove();
  }, [data, company.name, company.mark]);

  return null;
}
