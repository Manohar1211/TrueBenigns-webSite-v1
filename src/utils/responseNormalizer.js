import { resolveImage, safeUrl } from "./imageResolver";

const camel = (key) =>
  key.replace(/[-_ ]+(\w)/g, (_, letter) => letter.toUpperCase());
const object = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);
export function normalizeSections(sections) {
  return Object.fromEntries(
    Object.entries(sections).map(([name, list]) => {
      if (!Array.isArray(list) || !list.every(object))
        throw new Error("Malformed CMS section");
      return [camel(name), ordered(list)];
    }),
  );
}
function ordered(list) {
  return list
    .map((item) =>
      object(item)
        ? Object.fromEntries(
            Object.entries(item).map(([key, value]) => [camel(key), value]),
          )
        : { description: item },
    )
    .sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
}
export function fields(row, keys) {
  const result = {};
  for (const key of keys.split(" ")) {
    const value = row?.[key];
    if (["string", "number", "boolean"].includes(typeof value))
      result[key] = String(value);
  }
  return result;
}
const text = (...values) =>
  values
    .find((v) => typeof v === "string" || typeof v === "number")
    ?.toString();
const flag = (v) => v === true || v === 1 || v === "true" || v === "1";
const list = (v) => (Array.isArray(v) ? v : []);
export const strings = (v) =>
  list(v).map(
    (x) =>
      text(x?.title, x?.name, x?.label, x?.feature, x?.description, x) ?? "",
  );
export function socialUrls(row) {
  return [
    "LinkedIn",
    "Instagram",
    "Facebook",
    "Twitter",
    "YouTube",
    "GitHub",
  ].flatMap((label) => {
    const key = label.toLowerCase();
    const href = row[key + "Url"] ?? row[key];
    return href == null ? [] : [{ label, href }];
  });
}
export function links(rows) {
  return records(rows).map((x) => ({
    ...x,
    label: x.label ?? x.title,
    path: x.href ?? "/",
    href: x.href ?? "",
  }));
}
export function records(rows) {
  const seen = new Set();
  return ordered(list(rows)).map((r) => {
    const title =
      text(
        r.title,
        r.heading,
        r.name,
        r.question,
        r.memberName,
        r.clientName,
        r.planName,
        r.serviceName,
        r.eventTitle,
        r.author,
        r.platform,
        r.label,
      ) ?? "";
    const description =
      text(
        r.description,
        r.answer,
        r.biography,
        r.bio,
        r.quote,
        r.testimonial,
        r.message,
        r.content,
        r.text,
        r.summary,
      ) ?? "";
    const href = safeUrl(
      r.href ?? r.path ?? r.url ?? r.detailLink ?? r.detailUrl ?? r.link,
    );
    const image =
      r.image ??
      r.imageUrl ??
      r.imagePath ??
      r.coverImage ??
      r.coverImageUrl ??
      r.profileImageUrl ??
      r.profilePhoto ??
      r.profileImage ??
      r.photo ??
      r.avatar ??
      r.logo ??
      r.logoUrl ??
      r.src;
    const identity =
      text(r.id, r.slug, href, title || resolveImage(image) || description) ||
      "item";
    let id = identity;
    let suffix = 1;
    while (seen.has(id)) id = identity + "-" + suffix++;
    seen.add(id);
    const sections =
      r.sections ??
      (Array.isArray(r.content)
        ? r.content
        : typeof r.content === "string"
          ? [{ description: r.content }]
          : []);
    return {
      ...fields(
        r,
        "label challenge solution benefits deliverables audience background experience expertise speaker highlight icon buttonText secondaryButtonText discount",
      ),
      id,
      title,
      description,
      href,
      slug: text(r.slug) || id,
      image:
        image == null
          ? undefined
          : {
              src: resolveImage(image),
              alt: text(r.alt, r.imageAlt, image?.alt, title),
              fallback: resolveImage(image?.fallback),
            },
      accent: text(r.accent, r.highlightText) ?? "",
      role: text(r.role, r.designation, r.position),
      venue: text(r.venue, r.location),
      date: text(r.date, r.eventDate),
      category:
        text(
          r.category?.name,
          r.category,
          r.categoryName,
          r.serviceCategory,
          r.department,
        ) ?? "",
      primary: flag(r.primary),
      featured: flag(r.featured ?? r.isFeatured),
      showcase: flag(r.showcase),
      footer: flag(r.footer),
      recommended: flag(
        r.recommended ?? r.popular ?? r.isPopular ?? r.isRecommended,
      ),
      monthly: Number(
        r.monthly ?? r.monthlyPrice ?? r.priceMonthly ?? r.price ?? NaN,
      ),
      yearly:
        (r.yearly ?? r.yearlyPrice ?? r.priceYearly) == null
          ? undefined
          : Number(r.yearly ?? r.yearlyPrice ?? r.priceYearly),
      buttonUrl: safeUrl(r.buttonUrl ?? r.buttonLink),
      secondaryButtonUrl: safeUrl(r.secondaryButtonUrl),
      features: strings(r.features),
      skills: strings(r.skills),
      agenda: strings(r.agenda),
      socialLinks:
        r.socialLinks || r.socials || socialUrls(r).length
          ? links(r.socialLinks ?? r.socials ?? socialUrls(r))
          : undefined,
      children: links(r.children ?? r.dropdown ?? r.submenu),
      sections: records(sections),
      gallery: records(
        list(r.gallery ?? r.galleryImages).map((v) =>
          typeof v === "string" ? { image: v } : v,
        ),
      ),
      value: Number(r.value ?? r.count ?? r.number),
      verified: r.verified == null ? true : flag(r.verified),
    };
  });
}
