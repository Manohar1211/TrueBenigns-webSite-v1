import useDynamicData from "../../hooks/useDynamicData";
import { useRef, useState } from "react";
import { Search as Magnifier, X } from "lucide-react";
import { Link } from "react-router-dom";
export default function Search() {
  const {
    navigation: nav,
    events,
    blog,
    services,
    footer,
    story,
    product,
    team,
  } = useDynamicData();

  const links = [
    ...nav.links.flatMap((x) => [x, ...(x.children || [])]),
    ...(footer.links ?? []),
    ...footer.legal,
    ...story.chapters
      .filter(Boolean)
      .map((x) => ({ label: x.title, path: x.path })),
    { label: product.detail.title, path: product.link },
    ...[services, events, blog, team].flatMap((d) =>
      d.items.map((x) => ({
        path: x.href ?? d.seo.canonicalPath + "/" + x.slug,
        label: x.title,
        text: x.description + " " + x.category,
      })),
    ),
  ];
  const ref = useRef(null),
    [query, set] = useState("");
  const unique = new Map(links.map((x) => [x.path, x]));
  const matches = [...unique.values()].filter((x) =>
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
