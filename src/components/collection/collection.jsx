import { useState, useRef, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SmartImage, Section, Social } from "../shared/shared";
import getIcon from "../../utils/iconMapper";
import "./collection.css";
export function Finder({ data, children }) {
  const [query, search] = useState(""),
    [selected, select] = useState("All");
  const items = data.items || [];
  const filter = items.some((x) => x.category === selected) ? selected : "All";
  const results = items.filter(
    (x) =>
      (filter === "All" || x.category === filter) &&
      [x.title, x.category, x.description, x.role, x.venue]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase().trim()),
  );
  return (
    <Section>
      <div className="tb-row tb-between tb-tools">
        <input
          type="search"
          aria-label={"Search " + data.title}
          placeholder="Search…"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <div className="tb-row">
          {[
            "All",
            ...new Set(
              items.map((x) => x.category).filter((x) => x && x !== "All"),
            ),
          ].map((c) => (
            <button
              key={c}
              aria-pressed={filter === c}
              onClick={() => select(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
      <small role="status">{results.length} results</small>
      {results.length ? (
        children(results)
      ) : (
        <div className="tb-empty">
          No matches.{" "}
          <button
            className="tb-link"
            onClick={() => {
              select("All");
              search("");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </Section>
  );
}
export function Schedule({ item }) {
  const date = new Date(item.date);
  return (
    <div>
      <time dateTime={item.date}>
        {isNaN(date)
          ? "Date pending"
          : date.toLocaleString("en-IN", {
              dateStyle: "medium",
              timeStyle: "short",
              timeZone: "Asia/Kolkata",
            }) + " IST"}
      </time>{" "}
      · {item.venue}
    </div>
  );
}
export function Tilt({ children, enabled, className = "tb-record" }) {
  const frame = useRef();
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  function move(e) {
    if (
      !enabled ||
      e.pointerType !== "mouse" ||
      matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches
    )
      return;
    const el = e.currentTarget,
      r = el.parentElement.getBoundingClientRect();
    const angle = (n) => Math.max(-5, Math.min(5, n * 10 - 5)) + "deg";
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      if (el.isConnected) {
        el.style.setProperty("--rx", angle((r.bottom - e.clientY) / r.height));
        el.style.setProperty("--ry", angle((e.clientX - r.left) / r.width));
      }
    });
  }
  return (
    <article
      className={"tb-tilt " + className}
      onPointerMove={move}
      onPointerLeave={(e) => {
        cancelAnimationFrame(frame.current);
        e.currentTarget.style.removeProperty("--rx");
        e.currentTarget.style.removeProperty("--ry");
      }}
    >
      {children}
    </article>
  );
}
export function Cards({ data, items = data.items || [] }) {
  return (
    <div className="grid-3 tb-cards">
      {items.map((x, i) => {
        const Icon = getIcon(x.icon);
        return (
          <div key={x.id} data-aos="fade-up" data-aos-delay={(i % 3) * 100}>
            <Tilt enabled={!!x.icon}>
              <SmartImage image={x.image} ratio={x.role ? "1" : "16/10"} />
              <div className="tb-info tb-flow">
                <div className="tb-row text-primary">
                  {x.icon && <Icon />}
                  {x.role || x.category}
                </div>
                <h3>{x.title}</h3>
                {x.isDemo && <small>Sample event · Schedule pending</small>}
                {x.date && <Schedule item={x} />}
                <p>{x.description}</p>
                {x.socialLinks && <Social links={x.socialLinks} />}
                <Link
                  className="tb-link tb-cover"
                  to={x.href ?? data.seo.canonicalPath + "/" + x.slug}
                  aria-label={data.action + " · " + x.title}
                >
                  {data.action} <ArrowRight size={17} />
                </Link>
              </div>
            </Tilt>
          </div>
        );
      })}
    </div>
  );
}
