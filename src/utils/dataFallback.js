import company from "../data/company.json";
import navigation from "../data/navigation.json";
import footer from "../data/footer.json";
import services from "../data/services.json";
import pricing from "../data/pricing.json";
import faqs from "../data/faqs.json";
import events from "../data/events.json";
import team from "../data/team.json";
import blog from "../data/blog.json";
import home from "../data/home.json";
import about from "../data/about.json";
import story from "../data/ourstory.json";
import technologies from "../data/technologies.json";
import product from "../data/products.json";
import {
  records,
  links,
  fields,
  strings,
  socialUrls,
} from "./responseNormalizer";
import { resolveImage } from "./imageResolver";

function header(base, page) {
  const rows = page?.header ?? page?.pageHeader ?? page?.hero ?? page?.banner;
  if (!rows) return base;
  const row = rows[0];
  const [item] = records(rows);
  const title = item?.title ?? "";
  const description = item?.description ?? "";
  return {
    ...base,
    ...fields(
      row,
      "action related featuredTitle comparison custom customText recommended register future futureTitle galleryTitle",
    ),
    title,
    description,
    image: item?.image,
    seo: { ...base.seo, title, description, ogImage: item?.image?.src },
  };
}
function catalog(base, page, rows) {
  const data = header(base, page);
  if (!rows) return data;
  const items = records(rows);
  const categories = records(page.categories ?? page.serviceCategories);
  return {
    ...data,
    managed: true,
    items: items.map((item, i) => ({
      ...item,
      category:
        categories.find((c) => c.id === String(rows[i].categoryId))?.title ??
        item.category,
    })),
  };
}
function branding(page = {}) {
  const companyRows =
    page.company ?? page.info ?? page.profile ?? page.companyInfo;
  const info =
    companyRows?.[0] ??
    (companyRows
      ? {
          name: "",
          legalName: "",
          tagline: "",
          description: "",
          email: "",
          phone: "",
          address: "",
        }
      : {});
  const contact = page.contact
    ? (page.contact[0] ?? { address: "", phone: "", email: "" })
    : (info.contact ?? info);
  const name =
    fields({ name: info.name ?? info.companyName }, "name").name ??
    company.name;
  const light = resolveImage(
    info.logo?.light ??
      info.logo ??
      info.logoUrl ??
      info.lightLogo ??
      info.logoLight,
  );
  const dark = resolveImage(
    info.logo?.dark ?? info.darkLogo ?? info.logoDark ?? info.darkLogoUrl,
  );
  const socials =
    page.socialLinks ??
    page.socials ??
    page.socialMedia ??
    info.socialLinks ??
    (socialUrls(info).length ? socialUrls(info) : undefined);
  const nav =
    page.navigation ?? page.navigationLinks ?? page.navLinks ?? page.menu;
  const f = page.footer
    ? (page.footer[0] ?? {
        summary: "",
        newsletter: "",
        explore: "",
        copyright: "",
        links: [],
        legal: [],
      })
    : undefined;
  const footerLinks = page.footerLinks ?? f?.links;
  const legal = page.legalLinks ?? f?.legal;
  return {
    company: {
      ...company,
      ...fields(
        info,
        "legalName tagline description notice product productTagline",
      ),
      name,
      legalName:
        fields(info, "legalName").legalName ??
        (name === company.name ? company.legalName : name),
      contact: {
        ...company.contact,
        ...fields(
          { ...contact, phone: contact.phone ?? contact.phoneNumber },
          "email phone address",
        ),
      },
      logo: {
        light: light || company.logo.light,
        dark: dark || (light ? "" : company.logo.dark),
        alt: name + " company logo",
      },
      mark: resolveImage(info.mark) || light || company.mark,
      favicon: resolveImage(info.favicon ?? info.faviconUrl),
      socialLinks: socials == null ? company.socialLinks : links(socials),
    },
    navigation: {
      ...navigation,
      links: nav ? links(nav) : navigation.links,
      cta: page.navigationCta ? links(page.navigationCta)[0] : navigation.cta,
    },
    footer: {
      ...footer,
      ...fields(info, "copyright"),
      ...fields(
        { copyright: f?.copyrightText ?? info.copyrightText },
        "copyright",
      ),
      ...fields(
        f,
        "summary newsletter explore back submit copyright servicesTitle contactTitle",
      ),
      summary:
        fields(f, "summary").summary ??
        fields(info, "description").description ??
        footer.summary,
      links: footerLinks ? links(footerLinks) : undefined,
      legal: legal ? links(legal) : footer.legal,
    },
  };
}
function history(page = {}) {
  const chapters = records(page.chapters);
  const mapped = story.chapters.map((base) => {
    const key = base.id;
    const rows =
      page[key === "mission-vision" ? "missionVision" : key] ??
      (key === "journey" ? page.history : undefined);
    const match = chapters.find((x) => x.slug === key || x.href === base.path);
    if (!rows && !match) return page.chapters ? null : base;
    if (rows?.length === 0) return null;
    const items = records(rows);
    const item = items[0] ?? match;
    return {
      ...base,
      ...item,
      id: key,
      path: base.path,
      label: item.label ?? base.label,
      seo: undefined,
      sections: rows && !rows[0]?.sections ? items : item.sections,
    };
  });
  return {
    ...header(story, page),
    chapters: mapped,
    gallery: page.gallery
      ? records(page.gallery)
          .filter((x) => x.image)
          .map((x) => ({ ...x.image, id: x.id }))
      : story.gallery,
  };
}
function overview(page) {
  const rows =
    page.companyOverview ??
    page.companyIntroduction ??
    page.introduction ??
    page.overview ??
    page.intro;
  const item = rows?.[0];
  const heading = fields(item, "heading title");
  const why = page.whyChooseUs ?? page.why ?? page.features;
  const process = page.workProcess ?? page.process;
  const stats = page.companyStatistics ?? page.statistics ?? page.stats;
  const mission =
    page.missionVision ??
    (page.mission || page.vision
      ? [...(page.mission ?? []), ...(page.vision ?? [])]
      : undefined);
  return {
    ...header(about, page),
    ...fields(
      item,
      "description intro eyebrow approach benefitsTitle methodTitle",
    ),
    hidden: rows?.length === 0,
    heading: heading.heading ?? heading.title ?? about.heading,
    fullHeading:
      fields(item, "fullHeading").fullHeading ??
      heading.heading ??
      heading.title ??
      about.fullHeading,
    image: item?.image ?? header(about, page).image,
    secondary: item?.secondaryImage ?? item?.secondary ?? about.secondary,
    areas: Array.isArray(item?.areas) ? strings(item.areas) : about.areas,
    why: why ? records(why) : about.why,
    process: process ? records(process) : about.process,
    stats: stats ? records(stats) : about.stats,
    mission: mission ? records(mission) : undefined,
  };
}
export function buildWebsite(p, pathname) {
  const h = p.home ?? {},
    s = p.services ?? {},
    pr = p.pricing ?? {},
    a = p.about ?? {};
  const serviceData = catalog(services, s, s.services ?? s.service ?? s.items);
  if (serviceData.managed) {
    serviceData.categories = [
      ...new Set(serviceData.items.map((x) => x.category)),
    ];
  }
  const clients = h.client ?? h.clients ?? h.partners;
  const quotes = h.testimonials ?? h.testimonial ?? h.quotes;
  const tech =
    h.technologies ?? h.technologiesList ?? h.technology ?? h.technologyStack;
  const posts =
    h.blogPreview ?? h.blogs ?? h.blog ?? h.articles ?? p.events?.blogs;
  const plans =
    pr.plans ??
    pr.items ??
    pr.pricingPlan ??
    pr.pricing ??
    pr.plan ??
    pr.pricingPlans;
  const options = pr.settings?.[0] ?? pr.header?.[0] ?? pr.pricingSettings?.[0];
  const highlights = h.featuredServices ?? h.features;
  function serviceList(rows, flag, fallback) {
    if (!serviceData.managed) return rows ? records(rows) : fallback;
    if (rows)
      return records(rows).flatMap((x, i) =>
        serviceData.items.filter(
          (y) =>
            y.slug === x.slug || y.id === String(rows[i].serviceId ?? x.id),
        ),
      );
    return serviceData.items.filter(flag);
  }
  const cta = h.cta ?? h.contactCta;
  const showcase = h.productShowcase ?? h.product;
  const [demo] = records(showcase);
  const global = branding(p.company);
  if (demo) {
    global.company.product = demo.title;
    global.company.productTagline = demo.label ?? demo.title;
  }
  return {
    ...global,
    services: serviceData,
    story: history(p.story),
    team: catalog(
      team,
      p.team,
      p.team?.members ??
        p.team?.member ??
        p.team?.teamMember ??
        p.team?.team ??
        p.team?.teamMembers ??
        p.team?.items,
    ),
    events: catalog(
      events,
      p.events,
      p.events?.events ?? p.events?.event ?? p.events?.items,
    ),
    faqs: catalog(faqs, p.faqs, p.faqs?.faqs ?? p.faqs?.faq ?? p.faqs?.items),
    blog: posts ? { ...blog, managed: true, items: records(posts) } : blog,
    pricing: {
      ...header(pricing, pr),
      managed: !!plans,
      plans: plans ? records(plans) : pricing.plans,
      discount: Number(
        options?.discount ??
          plans?.[0]?.discount ??
          (plans ? 0 : pricing.discount),
      ),
      currency: /^[a-z]{3}$/i.test(options?.currency ?? plans?.[0]?.currency)
        ? String(options?.currency ?? plans?.[0]?.currency)
        : pricing.currency,
      features: pr.features
        ? records(pr.features).map((x) => x.title)
        : pricing.features,
    },
    technologies: tech ? records(tech) : technologies,
    product: demo
      ? {
          ...product,
          detail: {
            ...product.detail,
            title: demo.title,
            description: demo.description,
            image: demo.image,
          },
          link: demo.href ?? product.link,
          modules: strings(showcase[0].modules),
          benefits: demo.benefits ?? "",
        }
      : product,
    about: overview(
      pathname === "/"
        ? {
            ...a,
            companyOverview:
              h.companyOverview ?? h.overview ?? a.companyOverview,
            whyChooseUs: h.whyChooseUs ?? a.whyChooseUs,
            companyStatistics:
              h.companyStatistics ??
              h.statistics ??
              h.stats ??
              a.companyStatistics,
            workProcess: h.workProcess ?? h.process ?? a.workProcess,
          }
        : a,
    ),
    home: {
      ...home,
      partnersLabel: clients ? "Clients" : home.partnersLabel,
      quotesLabel: quotes ? "Testimonials" : home.quotesLabel,
      ...fields(
        h.settings?.[0],
        "label scroll partnersLabel quotesLabel partnersTitle explorerTitle showcaseTitle technologyTitle technologyDescription",
      ),
      slides: h.hero ? records(h.hero) : home.slides,
      partners: clients ? records(clients) : home.partners,
      quotes: quotes ? records(quotes) : home.quotes,
      features: serviceList(
        highlights,
        (x) => x.featured || x.primary,
        home.features,
      ),
      detailed: serviceList(
        h.detailedServices,
        (x) => x.showcase,
        services.items.filter((x) => x.showcase),
      ),
      call: records(cta)[0],
      hideCta: cta?.length === 0,
      hideProduct: showcase?.length === 0,
      actions: {
        ...home.actions,
        ...fields(
          h.actions?.[0],
          "services contact about pricing faqs home story",
        ),
      },
    },
  };
}
