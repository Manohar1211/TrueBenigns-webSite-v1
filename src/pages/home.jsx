import Hero from "../components/hero/hero";
import { Section, CTA, Action } from "../components/shared/shared";
import { Intro, Why, Stats, Process } from "../components/process/process";
import { Cards } from "../components/collection/collection";
import {
  Featured,
  Explorer,
  Showcase,
  Technologies,
} from "../components/collection/Explorer";
import { Product, Insights } from "../components/editorial/editorial";
import Gallery from "../components/collection/Gallery";
import Quotes from "../components/quotes/quotes";
import FAQ from "../components/faq/faq";
import Plans from "../components/plans/plans";
import SEO from "../seo/SEO";
import home from "../data/home.json";
import team from "../data/team.json";
import events from "../data/events.json";
export default function Home() {
  return (
    <>
      <SEO data={home.seo} />
      <Hero />
      <Featured />
      <Intro />
      <Stats />
      <Why />
      <Process />
      <Explorer />
      <Plans preview />
      <Showcase />
      <Quotes />
      <Technologies />
      <Gallery title={team.title} items={team.items.slice(0, 4)} />
      <Product />
      <Section title={events.title} label="Sample events">
        <Cards data={events} items={events.items.slice(0, 3)} />
      </Section>
      <FAQ>
        <Action to="/faqs">{home.actions.faqs}</Action>
      </FAQ>
      <Insights />
      <CTA />
    </>
  );
}
