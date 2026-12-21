import SocialMark from "./SocialMark";
import images from "../../data/images";
import { Enquire } from "../forms/forms";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import settings from "../../data/settings.json";
import company from "../../data/company.json";
import home from "../../data/home.json";
import SEO from "../../seo/SEO";
import "./shared.css";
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
  const image = images[source] || source;
  const [ready, setReady] = useState(false);
  return (
    <span
      className={"tb-image " + (!ready && skeleton ? "loading" : "")}
      style={{ aspectRatio: ratio }}
    >
      <img
        {...props}
        src={image?.src || settings.fallback}
        alt={image?.alt || ""}
        loading={loading}
        decoding={decoding}
        width={width}
        height={height}
        onLoad={() => setReady(true)}
        onError={(e) => {
          const el = e.currentTarget;
          const fallback = image?.fallback || settings.fallback;
          if (el.getAttribute("src") === settings.fallback) setReady(true);
          else
            el.src =
              el.getAttribute("src") === fallback
                ? settings.fallback
                : fallback;
        }}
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
export function Social({ links = company.socialLinks }) {
  return (
    <div className="tb-row">
      {links?.map((l) => (
        <a key={l.href} className="tb-link" href={l.href}>
          <SocialMark label={l.label} /> {l.label}
          <ArrowUpRight size={14} />
        </a>
      ))}
    </div>
  );
}
export function PageHero({ data, parent }) {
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
  return (
    <section
      className="tb-cta"
      style={{
        backgroundImage:
          "linear-gradient(#092750d9,#081c3cd9),url(" + images.dots.src + ")",
      }}
    >
      <div className="container section tb-flow" data-aos="fade-up">
        <h2>{home.cta}</h2>
        <p>{home.support}</p>
        <div className="tb-actions">
          <Enquire title="Consultation" label="Schedule a Consultation" />
          <Action secondary to="/contact">
            Contact Our Team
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
