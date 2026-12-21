import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MonitorCog,
  CloudUpload,
} from "lucide-react";
import { Section, SmartImage, Action } from "../shared/shared";
import { Tilt } from "./collection";
import data from "../../data/services.json";
import home from "../../data/home.json";
import technologies from "../../data/technologies.json";
import getIcon from "../../utils/iconMapper";
import "./Explorer.css";
const path = (x) => "/services/" + x.slug;
const groups = data.categories
  .map((c) =>
    data.items
      .filter((x) => x.category === c)
      .sort((a, b) => Number(!!b.primary) - Number(!!a.primary)),
  )
  .filter((g) => g.length);
const icons = groups.map(([item]) => getIcon(item.icon));
export function Featured() {
  return (
    <>
      <div className="container grid-2 tb-feature">
        {home.features.map((x, i) => {
          const Icon = i ? MonitorCog : CloudUpload;
          return (
            <div key={x.title}>
              <Tilt enabled className="tb-highlight">
                <Icon size={60} />
                <div>
                  <h3>
                    <Link className="tb-cover" to={path(x)}>
                      {x.title}
                      <ArrowUpRight />
                    </Link>
                  </h3>
                  <p>{x.description}</p>
                </div>
              </Tilt>
            </div>
          );
        })}
      </div>
      <Section
        title="Built for Businesses. Designed for Growth."
        label={home.partnersLabel}
      >
        <div className="tb-belt">
          {[0, 1].map((i) => (
            <div key={i} aria-hidden={!!i}>
              {home.partners.map((x) => (
                <strong key={x} className="tb-mark">
                  {x}
                </strong>
              ))}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
export function Explorer() {
  const [index, set] = useState(0),
    ref = useRef();
  if (!groups.length) return null;
  const group = groups[index],
    x = group[0],
    Icon = icons[index];
  function change(i) {
    i = (i + groups.length) % groups.length;
    set(i);
    const tab = ref.current.children[i];
    tab.focus({ preventScroll: true });
    tab.scrollIntoView({ block: "nearest", inline: "center" });
  }
  return (
    <Section
      label="Explore services"
      title="Reliable IT Solutions for a Better and Smarter Business."
    >
      <div className="tb-tabs">
        <button
          aria-label="Previous category"
          onClick={() => change(index - 1)}
        >
          <ArrowLeft />
        </button>
        <div
          ref={ref}
          role="tablist"
          aria-label="Service categories"
          onKeyDown={(e) => {
            const keys = {
              ArrowLeft: index - 1,
              ArrowRight: index + 1,
              Home: 0,
              End: groups.length - 1,
            };
            if (Object.hasOwn(keys, e.key)) {
              e.preventDefault();
              change(keys[e.key]);
            }
          }}
        >
          {groups.map(([item], i) => {
            const Symbol = getIcon(item.icon);
            return (
              <button
                key={item.category}
                role="tab"
                aria-controls="service-panel"
                id={"tab-" + i}
                aria-selected={index === i}
                tabIndex={index === i ? 0 : -1}
                onClick={() => change(i)}
              >
                <Symbol size={19} />
                {item.category}
              </button>
            );
          })}
        </div>
        <button aria-label="Next category" onClick={() => change(index + 1)}>
          <ArrowRight />
        </button>
      </div>
      <div
        key={index}
        role="tabpanel"
        id="service-panel"
        aria-labelledby={"tab-" + index}
        className="grid-2 tb-split animate-fade-in"
      >
        <div className="tb-flow">
          <Icon className="text-primary" size={48} />
          <h3>{x.category}</h3>
          <p>
            {x.description} {x.solution}
          </p>
          <Action to={path(x)}>Learn More</Action>
          <ul className="tb-list">
            {group.map((y) => (
              <li key={y.id}>
                <Link to={path(y)}>{y.title} ↗</Link>
              </li>
            ))}
          </ul>
        </div>
        <SmartImage image={x.image} />
      </div>
    </Section>
  );
}
export function Showcase() {
  return (
    <Section title="Discover How We Empower Businesses.">
      {data.items
        .filter((x) => x.showcase)
        .map((x, i) => {
          return (
            <Link
              data-aos="fade-up"
              key={x.id}
              className="tb-editorial"
              to={path(x)}
            >
              <strong>0{i + 1}</strong>
              <SmartImage image={x.image} />
              <div>
                <h3>{x.title}</h3>
                <p>{x.description}</p>
              </div>
              <ArrowUpRight />
            </Link>
          );
        })}
    </Section>
  );
}
export function Technologies() {
  return (
    <Section
      label="Our technologies"
      title="Effortless IT Integration for Modern Business Solutions."
    >
      <p>
        Comprehensive IT management, monitoring, maintenance and technical
        support keep business operations running smoothly.
      </p>
      <div className="grid-3 tb-tech">
        {technologies.map((x) => {
          const Icon = getIcon(x.icon);
          return (
            <article key={x.id} className="tb-box tb-flow" data-aos="fade-up">
              <Icon className="text-primary" />
              <h3>{x.title}</h3>
              <p>{x.description}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
