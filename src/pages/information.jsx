import company from "../data/company.json";
import Gallery from "../components/collection/Gallery";
import { Product } from "../components/editorial/editorial";
import { Technologies } from "../components/collection/Explorer";
import { Section, PageHero, CTA, Facts } from "../components/shared/shared";
import { Intro, Stats, Process, Why } from "../components/process/process";
import { Finder } from "../components/collection/collection";
import FAQ, { Accordion } from "../components/faq/faq";
import Plans from "../components/plans/plans";
import { Chapter } from "../components/story/story";
import { Form } from "../components/forms/forms";
import { ContactInfo } from "../components/footer/footer";
import { MapPin } from "lucide-react";
import about from "../data/about.json";
import team from "../data/team.json";
import pricing from "../data/pricing.json";
import faqs from "../data/faqs.json";
import contact from "../data/contact.json";
import privacy from "../data/privacy.json";
import terms from "../data/terms.json";
import story from "../data/ourstory.json";
export default function Information({ kind }) {
  const data = { about, pricing, faqs, contact, privacy, terms }[kind];
  return (
    <>
      <PageHero data={data} />
      {data === about && (
        <>
          <Intro full />
          <Section title="Mission, vision and values">
            <Facts items={story.chapters[1].sections} />
          </Section>
          <Chapter index={3} />
          <Stats />
          <Process />
          <Technologies />
          <Gallery title={team.title} items={team.items.slice(0, 4)} />
          <Product />
          <Chapter index={0} />
          <Why />
        </>
      )}
      {data === pricing && (
        <>
          <Plans />
          <FAQ category="Pricing" />
        </>
      )}
      {data === faqs && (
        <Finder data={data}>
          {(items) => <Accordion items={items} controls />}
        </Finder>
      )}
      {data === contact && (
        <Section>
          <div className="grid-2">
            <div className="tb-flow">
              <h2>Contact details</h2>
              <p>
                {company.legalName} · {company.tagline}
              </p>
              <ContactInfo />
              {company.mapEmbed && (
                <iframe
                  loading="lazy"
                  title="Office map"
                  width="100%"
                  height="300"
                  src={company.mapEmbed}
                />
              )}
              <div className="tb-panel tb-row">
                <MapPin />
                <a
                  href={
                    "https://www.google.com/maps/dir/?api=1&destination=" +
                    encodeURIComponent(company.contact.address)
                  }
                >
                  Get Directions
                </a>
              </div>
            </div>
            <div className="tb-box">
              <Form />
            </div>
          </div>
        </Section>
      )}
      {data.sections ? (
        <Section>
          <Facts items={data.sections} />
        </Section>
      ) : (
        data !== contact && <CTA />
      )}
    </>
  );
}
