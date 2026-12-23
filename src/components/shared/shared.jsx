import SEO from "../../seo/SEO";
import "./shared.css";
import useDynamicData from "../../hooks/useDynamicData";
import SocialMark from "./SocialMark";
import images from "../../data/images";
import { Enquire } from "../forms/forms";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import useImageFallback from "../../hooks/useImageFallback";
import useTheme from "../../hooks/useTheme";
import defaults from "../../data/company.json";
export function BrandImage({ src, ...props }) {
  const { company } = useDynamicData();
  const { theme } = useTheme();
  const image = useImageFallback(
    src === company.mark && theme === "dark" ? company.logo.dark || src : src,
    defaults.mark,
  );
  return <img {...props} {...image} />;
}

export function SmartImage({
  image: source,
  loading = "lazy",
  ratio = "16/10",
  width = 900,
  height = 600,
  skeleton = true,
  decoding = "async",
  ...props
}) {
  const image =
    typeof source === "string" && Object.hasOwn(images, source)
      ? images[source]
      : source;
  const { src, onError } = useImageFallback(image);
  const [loaded, setLoaded] = useState();
  const ready = !src || loaded === src;
  return (
    <span
      className={"tb-image " + (!ready && skeleton ? "loading" : "")}
      style={{ aspectRatio: ratio }}
    >
      <img
        {...props}
        src={src}
        alt={image?.alt || ""}
        loading={loading}
        decoding={decoding}
        width={width}
        height={height}
        onLoad={() => setLoaded(src)}
        onError={onError}
      />
    </span>
  );
}
export function Section({ title, label, children, id }) {
  return (
    <section className="tb-band" id={id}>
      <div className="container section tb-flow">
        {label && (
          <span data-aos="fade-up" className="tb-label">
            {label}
          </span>
        )}
        {title && <h2 data-aos="fade-up">{title}</h2>}
        {children}
      </div>
    </section>
  );
}
export function Action({ to, children, secondary = false }) {
  return (
    <Link
      className={"btn " + (secondary ? "btn-outline" : "btn-primary")}
      to={to}
    >
      {children}
      {secondary ? <ArrowUpRight size={19} /> : <ArrowRight size={19} />}
    </Link>
  );
}
export function Social({ links }) {
  const { company } = useDynamicData();

  return (
    <div className="tb-row">
      {(links ?? company.socialLinks).map((l) => (
        <a key={l.id ?? l.href} className="tb-link" href={l.href}>
          <SocialMark label={l.label} /> {l.label}
          <ArrowUpRight size={14} />
        </a>
      ))}
    </div>
  );
}
export function PageHero({ data, parent }) {
  const { company } = useDynamicData();

  const { pathname } = useLocation();
  return (
    <>
      <SEO
        data={
          data.seo || {
            title: data.title + " | " + company.name,
            canonicalPath: pathname,
            description: data.description,
            ogImage: (images[data.image] || data.image)?.src,
          }
        }
      />
      <section
        className={
          "tb-pagehero " +
          (pathname === "/our-story"
            ? "tb-storyhero"
            : pathname === "/about"
              ? "tb-storyhero tb-about-banner"
              : "")
        }
      >
        <div className="container grid-2 tb-split">
          <div className="tb-flow">
            <nav aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              {parent && (
                <>
                  {" "}
                  / <Link to={parent.seo.canonicalPath}>{parent.title}</Link>
                </>
              )}{" "}
              / {data.title}
            </nav>
            <h1>{data.title}</h1>
            {data.role && <strong>{data.role}</strong>}
            <p>{data.description}</p>
            <small>{company.notice}</small>
          </div>
          <SmartImage
            image={data.image}
            ratio={data.role ? "5/4" : "16/10"}
            loading="eager"
          />
        </div>
      </section>
    </>
  );
}
export function CTA() {
  const { home } = useDynamicData();
  if (home.hideCta) return null;

  return (
    <section
      className="tb-cta"
      style={{
        backgroundImage:
          "linear-gradient(#092750d9,#081c3cd9),url(" + images.dots.src + ")",
      }}
    >
      <div className="container section tb-flow" data-aos="fade-up">
        <h2>{home.call?.title ?? home.cta}</h2>
        <p>{home.call?.description ?? home.support}</p>
        <div className="tb-actions">
          {home.call?.buttonUrl ? (
            <Action to={home.call.buttonUrl}>
              {home.call.buttonText ?? "Schedule a Consultation"}
            </Action>
          ) : (
            <Enquire
              title="Consultation"
              label={home.call?.buttonText ?? "Schedule a Consultation"}
            />
          )}
          <Action secondary to={home.call?.secondaryButtonUrl ?? "/contact"}>
            {home.call?.secondaryButtonText ?? "Contact Our Team"}
          </Action>
        </div>
      </div>
    </section>
  );
}
export function Facts({ items = [] }) {
  return (
    <div className="grid-2">
      {items.map((x) => (
        <article className="tb-box" key={x.id} data-aos="fade-up">
          <h3>{x.title}</h3>
          <p>{x.description}</p>
        </article>
      ))}
    </div>
  );
}
