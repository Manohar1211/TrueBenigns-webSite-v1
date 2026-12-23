import useDynamicData from "../../hooks/useDynamicData";
import {
  Award,
  Handshake,
  CodeXml,
  UsersRound,
  CheckCircle,
} from "lucide-react";
import getIcon from "../../utils/iconMapper";
import references from "../../data/references.json";
import images from "../../data/images";
import { useRef, useEffect } from "react";
import { Tilt } from "../collection/collection";
import { Section, SmartImage, Action } from "../shared/shared";
import "./process.css";
function Counter({ value }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (
      !window.IntersectionObserver ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      const start = performance.now();
      function step(now) {
        const fraction = Math.max(0, Math.min(1, (now - start) / 900));
        el.textContent = Math.round(value * fraction);
        if (fraction < 1) frame = requestAnimationFrame(step);
      }
      frame = requestAnimationFrame(step);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <strong ref={ref}>{value}</strong>;
}
export function Intro({ full = false }) {
  const { about, home } = useDynamicData();
  if (about.hidden) return null;

  return (
    <Section id="introduction">
      <div className="grid-2 tb-split">
        <div className="tb-stack" data-aos="fade-right">
          <SmartImage image={about.image} ratio="6/5" />
          <SmartImage image={about.secondary} />
        </div>
        <div className="tb-flow" data-aos="fade-left">
          <span className="tb-label">{about.eyebrow}</span>
          <h2>{full ? about.fullHeading : about.heading}</h2>
          <p>{about.description}</p>
          <p>{about.intro}</p>
          <ul className="tb-list">
            {about.areas.map((x, i) => (
              <li key={x + i}>{x}</li>
            ))}
          </ul>
          <Action to={full ? "/services" : "/about"}>
            {full ? home.actions.services : home.actions.about}
          </Action>
        </div>
      </div>
    </Section>
  );
}
export function Why() {
  const { about } = useDynamicData();

  return (
    <Section title={about.benefitsTitle} label={about.approach}>
      <p>
        Our services are customized to meet the unique requirements of every
        business.
      </p>
      <div className="grid-4">
        {about.why.map((x, i) => {
          const Icon = x.icon
            ? getIcon(x.icon)
            : [Award, Handshake, CodeXml, UsersRound][i % 4];
          return (
            <div key={x.id} data-aos="fade-up" data-aos-delay={i * 100}>
              <Tilt enabled={i % 2 === 0} className="tb-box tb-flow tb-benefit">
                <Icon size={36} className="text-primary" />
                <h3>{x.title}</h3>
                <p>{x.description}</p>
              </Tilt>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
export function Stats() {
  const { about } = useDynamicData();

  return (
    <div className="container grid-4">
      {about.stats.map((name, i) => {
        const stat = typeof name === "string" ? references.statistics[i] : name;
        return (
          <div key={name.id ?? name} className="tb-box" data-aos="fade-up">
            {stat?.verified && Number.isFinite(stat.value) ? (
              <>
                <Counter value={stat.value} />+ {stat.label ?? stat.title}
              </>
            ) : (
              <>
                <CheckCircle className="text-primary" />
                <h3>{name.title ?? name}</h3>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
export function Process() {
  const { about } = useDynamicData();

  return (
    <div
      className="tb-process"
      style={{
        backgroundImage:
          "linear-gradient(#070d19cc,#070d19cc),url(" +
          images.workspace.src +
          ")",
      }}
    >
      <Section title={about.methodTitle} label="How we work">
        <div className="tb-steps" data-aos="fade-up">
          {about.process.map((x, i) => (
            <article
              key={x.id}
              className="tb-box tb-flow"
              data-aos="fade-up"
              data-aos-delay={i * 100}
            >
              <span>0{i + 1}</span>
              <h3>{x.title}</h3>
              <p>{x.description}</p>
            </article>
          ))}
        </div>
      </Section>
    </div>
  );
}
