import { useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { WebsiteDataContext } from "../hooks/useDynamicData";
import { API_CONFIG } from "../config/api.config";
import { buildWebsite } from "../utils/dataFallback";
import company from "../api/company.api";
import home from "../api/home.api";
import about from "../api/about.api";
import services from "../api/services.api";
import pricing from "../api/pricing.api";
import events from "../api/events.api";
import team from "../api/team.api";
import faqs from "../api/faqs.api";
import story from "../api/ourstory.api";

const loaders = {
  company,
  home,
  about,
  services,
  pricing,
  events,
  team,
  faqs,
  story,
};
export default function WebsiteDataProvider({ children }) {
  const [pages, update] = useState({});
  const refresh = useRef(null);
  const { key, pathname } = useLocation();
  useEffect(() => {
    if (!API_CONFIG.baseURL) return;
    const controller = new AbortController();
    const pending = new Set();
    function load() {
      for (const [page, fetchData] of Object.entries(loaders)) {
        if (pending.has(page)) continue;
        pending.add(page);
        fetchData(controller.signal)
          .then((sections) => {
            if (controller.signal.aborted) return;
            update((old) => {
              // Omitted sections retain their previous snapshot. [] explicitly clears one.
              const next = { ...old[page], ...sections };
              return JSON.stringify(old[page]) === JSON.stringify(next)
                ? old
                : { ...old, [page]: next };
            });
          })
          .catch(() => {
            /* Retain last good data on transport or validation errors. */
          })
          .finally(() => pending.delete(page));
      }
    }
    refresh.current = load;
    const timer = setInterval(load, API_CONFIG.interval);
    window.addEventListener("focus", load);
    return () => {
      controller.abort();
      refresh.current = null;
      clearInterval(timer);
      window.removeEventListener("focus", load);
    };
  }, []);
  useEffect(() => {
    const timer = setTimeout(() => refresh.current?.(), 0);
    return () => clearTimeout(timer);
  }, [key]);
  const data = useMemo(() => buildWebsite(pages, pathname), [pages, pathname]);
  const favicon = data.company.favicon;
  useEffect(() => {
    const link = document.querySelector('link[rel="icon"]');
    if (!favicon || !link) return;
    const original = link.href;
    const probe = new Image();
    probe.onload = () => {
      link.href = favicon;
    };
    probe.src = favicon;
    return () => {
      probe.onload = null;
      link.href = original;
    };
  }, [favicon]);
  return (
    <WebsiteDataContext.Provider value={data}>
      {children}
    </WebsiteDataContext.Provider>
  );
}
