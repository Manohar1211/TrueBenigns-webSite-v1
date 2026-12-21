import { useRef, useState } from "react";
import { Search as Magnifier, X } from "lucide-react";
import { Link } from "react-router-dom";
import nav from "../../data/navigation.json";
import events from "../../data/events.json";
import blog from "../../data/blog.json";
import services from "../../data/services.json";
import footer from "../../data/footer.json";
import story from "../../data/ourstory.json";
import product from "../../data/products.json";
const links = [
  ...nav.links.flatMap((x) => [x, ...(x.children || [])]),
  ...footer.legal,
  ...story.chapters.slice(1).map((x) => ({ label: x.title, path: x.path })),
  { label: product.detail.title, path: product.link },
  ...[services, events, blog].flatMap((d) =>
    d.items.map((x) => ({
      path: d.seo.canonicalPath + "/" + x.slug,
      label: x.title,
      text: x.description + " " + x.category,
    })),
  ),
];
export default function Search() {
  const ref = useRef(null),
    [query, set] = useState("");
  const matches = links.filter((x) =>
    [x.label, x.text]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <button
        className="tb-search"
        aria-label="Search site"
        onClick={() => {
          ref.current.showModal();
          ref.current.querySelector("input").focus();
        }}
      >
        <Magnifier size={21} />
      </button>
      <dialog
        className="tb-box tb-modal tb-flow"
        ref={ref}
        aria-label="Site search"
        onClose={() => set("")}
      >
        <div className="tb-row tb-between">
          <h2>Search</h2>
          <button aria-label="Close search" onClick={() => ref.current.close()}>
            <X />
          </button>
        </div>
        <div className="tb-tools">
          <input
            type="search"
            aria-label="Search pages and services"
            value={query}
            onChange={(e) => set(e.target.value)}
            placeholder="Services, articles, events…"
          />
        </div>
        <ul className="tb-list">
          {matches.map((x) => (
            <li key={x.path}>
              <Link onClick={() => ref.current.close()} to={x.path}>
                {x.label}
              </Link>
            </li>
          ))}
        </ul>
        {!matches.length && (
          <p role="status">No matches. Try a different keyword.</p>
        )}
      </dialog>
    </>
  );
}
