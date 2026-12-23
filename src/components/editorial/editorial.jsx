import useDynamicData from "../../hooks/useDynamicData";
import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { Copy, Mail, Layers } from "lucide-react";
import {
  Section,
  PageHero,
  Action,
  SmartImage,
  CTA,
  Facts,
} from "../shared/shared";
import { Enquire, Form } from "../forms/forms";
import { Chapter } from "../story/story";
import careers from "../../data/careers.json";
import NotFound from "../../pages/notfound";
import "./editorial.css";
export function Product({ full = false }) {
  const { product, company, home } = useDynamicData();

  if (home.hideProduct) return null;
  return (
    <Section title={company.productTagline} label="Product concept">
      <div className="grid-2 tb-split">
        <SmartImage image={product.detail.image} />
        <div className="tb-flow">
          <h3 className="tb-row text-primary">
            <Layers />
            {company.product}
          </h3>
          <p>{product.detail.description}</p>
          <p>{product.benefits}</p>
          <div className="tb-actions">
            <Enquire title={company.product} label="Request Demo" />
            {!full && (
              <Action secondary to={product.link}>
                Learn More
              </Action>
            )}
          </div>
        </div>
      </div>
      <div className="grid-4">
        {product.modules.map((m, i) => (
          <div key={m + i} className="tb-box" data-aos="fade-up">
            <small>Proposed module</small>
            <h3>{m}</h3>
          </div>
        ))}
      </div>
    </Section>
  );
}
export function Insights({ exclude }) {
  const { blog } = useDynamicData();

  return (
    <Section
      label={blog.managed ? "Latest insights" : "Latest insights · Draft"}
      title={exclude ? "Related articles" : blog.title}
    >
      <div className={exclude ? "grid-3" : "tb-insights"}>
        {blog.items
          .filter((x) => x !== exclude)
          .map((x) => (
            <Link key={x.id} data-aos="fade-up" to={"/blog/" + x.slug}>
              <SmartImage image={x.image} />
              <div>
                <small className="text-primary">
                  {x.category} · 1 min read
                </small>
                <h3>{x.title}</h3>
              </div>
            </Link>
          ))}
      </div>
    </Section>
  );
}
function Article({ x }) {
  const { blog, company } = useDynamicData();

  const [message, set] = useState("");
  return (
    <>
      <PageHero data={x} parent={blog} />
      <Section
        label={
          company.name +
          (blog.managed ? " Editorial Team · " : " Editorial Team · Draft · ") +
          x.category +
          " · 1 min read"
        }
      >
        <article className="tb-article">
          {x.sections.map((y) => (
            <div key={y.id}>
              <h2>{y.title}</h2>
              <p>{y.description}</p>
            </div>
          ))}
        </article>
        <div className="tb-row">
          <button
            className="tb-link"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(location.href);
                set("Link copied");
              } catch {
                set(location.href);
              }
            }}
          >
            <Copy />
            Copy link
          </button>
          <a
            className="tb-link"
            href={
              "mailto:?subject=" +
              encodeURIComponent(x.title) +
              "&body=" +
              encodeURIComponent(location.href)
            }
          >
            <Mail />
            Share by email
          </a>
          <p role="status">{message}</p>
        </div>
      </Section>
      <Insights exclude={x} />
    </>
  );
}
export default function Editorial({ kind }) {
  const { blog, product } = useDynamicData();

  const { slug } = useParams(),
    x = blog.items.find((y) => y.slug === slug || String(y.id) === slug);
  if (slug && !x) return <NotFound />;
  return (
    <>
      {kind === "blog" ? (
        x ? (
          <Article x={x} />
        ) : (
          <>
            <PageHero data={blog} />
            <Insights />
          </>
        )
      ) : kind === "careers" ? (
        <>
          <PageHero data={careers} />
          <Chapter index={3} />
          <Section>
            <Facts items={careers.sections} />
          </Section>
          <Section
            title="Interested in working with us? Share your profile with our recruitment team."
            label="Career enquiry · Demo"
          >
            <Form mode="career" />
          </Section>
        </>
      ) : (
        <>
          <PageHero
            data={kind === "detail" ? product.detail : product}
            parent={kind === "detail" ? product : null}
          />
          <Product full={kind === "detail"} />
        </>
      )}
      <CTA />
    </>
  );
}
