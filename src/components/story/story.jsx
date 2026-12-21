import story from "../../data/ourstory.json";
import {
  Action,
  Section,
  SmartImage,
  Facts,
  PageHero,
  CTA,
} from "../shared/shared";
import "./story.css";
export function Chapter({ index }) {
  const x = story.chapters[index];
  return (
    <Section>
      <div
        className={
          "grid-2 tb-split tb-story-chapter " + (index % 2 ? "tb-reverse" : "")
        }
      >
        <div data-aos={index % 2 ? "fade-left" : "fade-right"}>
          <SmartImage image={x.image} />
        </div>
        <div className="tb-flow">
          <h2>{x.title}</h2>
          <p>{x.description}</p>
          <p>{x.sections[0]?.description}</p>
          <Action to={x.path}>{x.title}</Action>
        </div>
      </div>
    </Section>
  );
}
export default function Story({ chapter }) {
  return (
    <>
      <PageHero data={chapter || story} parent={chapter && story} />
      {chapter ? (
        <Section title={chapter.label}>
          <Facts items={chapter.sections} />
        </Section>
      ) : (
        <Chapter index={0} />
      )}
      {!chapter && (
        <>
          <Chapter index={1} />
          <Chapter index={2} />
          <Chapter index={3} />
          <Section title={story.futureTitle}>
            <p>{story.future}</p>
          </Section>
        </>
      )}
      {chapter?.id === "culture" && (
        <Section title={story.galleryTitle}>
          <div className="grid-3">
            {story.gallery.map((x) => (
              <div key={x.src} data-aos="zoom-in">
                <SmartImage image={x} />
              </div>
            ))}
          </div>
        </Section>
      )}
      <CTA />
    </>
  );
}
