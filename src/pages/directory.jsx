import { useState } from "react";
import Gallery from "../components/collection/Gallery";
import { Accordion } from "../components/faq/faq";
import { useParams } from "react-router-dom";
import {
  Section,
  PageHero,
  CTA,
  Facts,
  Social,
} from "../components/shared/shared";
import { Cards, Finder, Schedule } from "../components/collection/collection";
import { Process, Why } from "../components/process/process";
import { Enquire } from "../components/forms/forms";
import { Chapter } from "../components/story/story";
import FAQ from "../components/faq/faq";
import services from "../data/services.json";
import team from "../data/team.json";
import events from "../data/events.json";
import NotFound from "./notfound";
const catalogs = { services, team, events };
function Detail({ data, x }) {
  const [now] = useState(Date.now);
  const fields =
    data === services
      ? {
          "Business challenge": x.challenge,
          "Proposed solution": x.solution,
          Benefits: x.benefits,
          "Key capabilities": x.features?.join(" · "),
          Deliverables: x.deliverables,
          "Who it’s for": x.audience,
        }
      : data === team
        ? {
            "Professional background": x.background,
            Experience: x.experience,
            Expertise: x.expertise,
            Skills: x.skills?.join(" · "),
          }
        : { Speaker: x.speaker, Highlights: x.highlight };
  return (
    <>
      <PageHero data={x} parent={data} />
      <Section
        title={
          data === events
            ? "Session details"
            : data === team
              ? "Department focus"
              : "Inside the service"
        }
      >
        {data === events && x.isDemo && (
          <p>Sample event · Dates and venue pending confirmation.</p>
        )}
        {x.date && <Schedule item={x} />}
        <Facts
          items={Object.entries(fields)
            .filter(([, v]) => v)
            .map(([title, description]) => ({ title, description, id: title }))}
        />
        {data === team && x.socialLinks && (
          <Social links={x.socialLinks || []} />
        )}
        {data === events && (
          <>
            <h3>Agenda</h3>
            <ol className="tb-list">
              {x.agenda?.map((a, i) => (
                <li key={a}>
                  {i + 1}. {a}
                </li>
              ))}
            </ol>
            {!x.date || Date.parse(x.date) > now ? (
              <Enquire title={x.title} label={events.register} />
            ) : (
              <p>Registration closed</p>
            )}
          </>
        )}
      </Section>
      {data === services && <Process />}
      <Section title={data.related}>
        <Cards
          data={data}
          items={data.items
            .filter((y) => y.id !== x.id)
            .sort(
              (a, b) =>
                Number(b.category === x.category) -
                Number(a.category === x.category),
            )
            .slice(0, 3)}
        />
      </Section>
      {data === services && (
        <Section title="Common questions">
          <Accordion
            items={[
              {
                id: 1,
                title: "What does " + x.title + " include?",
                description: x.solution,
              },
              {
                id: 2,
                title: "How can we assess the result?",
                description:
                  "Agree on a baseline during discovery and review the outcome against this goal — " +
                  x.benefits,
              },
            ]}
          />
        </Section>
      )}
      <CTA />
    </>
  );
}
export default function Directory({ kind }) {
  const { slug } = useParams(),
    data = catalogs[kind],
    items = data.items || [];
  if (slug) {
    const x = items.find((x) => x.slug === slug);
    return x ? <Detail data={data} x={x} /> : <NotFound />;
  }
  const featured = items.filter((x) => x.featured);
  return (
    <>
      <PageHero data={data} />
      {(data === events || data === team) && (
        <Gallery
          title={data === events ? "Sample event gallery" : "Workplace culture"}
          items={items.slice(0, 4)}
        />
      )}
      {!!featured.length && (
        <Section title={data.featuredTitle}>
          <Cards data={data} items={featured} />
        </Section>
      )}
      <Finder data={data}>
        {(results) => <Cards data={data} items={results} />}
      </Finder>
      {data === services && (
        <>
          <Why />
          <Process />
          <FAQ category="Services" />
        </>
      )}
      {data === team && <Chapter index={3} />}
      <CTA />
    </>
  );
}
