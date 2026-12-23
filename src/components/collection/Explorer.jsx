import useDynamicData from "../../hooks/useDynamicData";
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
import getIcon from "../../utils/iconMapper";
import "./Explorer.css";
const path = (x) => x.href ?? "/services/" + x.slug;
export function Featured() {
  const { home } = useDynamicData();

  return (
    <>
      <div className="container grid-2 tb-feature">
        {home.features.map((x, i) => {
          const Icon = x.icon ? getIcon(x.icon) : i ? MonitorCog : CloudUpload;
          return (
            <div key={x.id ?? x.title}>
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
        title={
          home.partnersTitle ?? "Built for Businesses. Designed for Growth."
        }
        label={home.partnersLabel}
      >
        <div className="tb-belt">
          {[0, 1].map((i) => (
            <div key={i} aria-hidden={!!i}>
              {home.partners.map((x) => (
                <strong key={x.id ?? x} className="tb-mark">
                  {x.image ? (
                    <span style={{ display: "inline-block", width: 120 }}>
                      <SmartImage image={x.image} ratio="3/1" />
                    </span>
                  ) : (
                    (x.title ?? x)
                  )}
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
  const { services: data, home } = useDynamicData();

  const groups = data.categories
    .map((c) =>
      data.items
        .filter((x) => x.category === c)
        .sort((a, b) => Number(!!b.primary) - Number(!!a.primary)),
    )
    .filter((g) => g.length);
  const icons = groups.map(([item]) => getIcon(item.icon));
  const [position, set] = useState(0),
    ref = useRef();
  if (!groups.length) return null;
  const index = position < groups.length ? position : 0;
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
      title={
        home.explorerTitle ??
        "Reliable IT Solutions for a Better and Smarter Business."
      }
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
  const { home } = useDynamicData();

  return (
    <Section
      title={home.showcaseTitle ?? "Discover How We Empower Businesses."}
    >
      {home.detailed.map((x, i) => {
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
  const { technologies, home } = useDynamicData();

  return (
    <Section
      label="Our technologies"
      title={
        home.technologyTitle ??
        "Effortless IT Integration for Modern Business Solutions."
      }
    >
      <p>
        {home.technologyDescription ??
          "Comprehensive IT management, monitoring, maintenance and technical support keep business operations running smoothly."}
      </p>
      <div className="grid-3 tb-tech">
        {technologies.map((x) => {
          const Icon = getIcon(x.icon);
          return (
            <article key={x.id} className="tb-box tb-flow" data-aos="fade-up">
              {x.image ? (
                <SmartImage image={x.image} />
              ) : (
                <Icon className="text-primary" />
              )}
              <h3>{x.title}</h3>
              <p>{x.description}</p>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
