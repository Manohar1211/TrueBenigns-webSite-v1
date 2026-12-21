import AOS from "aos";
import "aos/dist/aos.css";
let initialized = false;
const options = {
  duration: 750,
  easing: "ease-out-cubic",
  offset: 45,
  once: false,
  mirror: true,
  anchorPlacement: "top-bottom",
  debounceDelay: 50,
  throttleDelay: 99,
  disableMutationObserver: true,
};
export default function initializeAOS() {
  const root = document.documentElement;
  if (!window.IntersectionObserver || !window.ResizeObserver) return;
  let frame;
  const observed = new Set();
  // AOS 2 resets below the viewport only. Reset above it after a full exit too.
  const mirror = new IntersectionObserver(
    (entries) => {
      for (const entry of entries)
        entry.target.classList.toggle(
          "tb-above",
          !entry.isIntersecting && entry.boundingClientRect.bottom < 0,
        );
    },
    { rootMargin: "40px 0px" },
  );
  function refresh() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      try {
        AOS.refreshHard();
        for (const el of observed)
          if (!el.isConnected) {
            mirror.unobserve(el);
            observed.delete(el);
          }
        document.querySelectorAll("[data-aos]").forEach((el) => {
          if (!observed.has(el)) {
            observed.add(el);
            mirror.observe(el);
          }
        });
        root.classList.add("tb-motion");
      } catch {
        root.classList.remove("tb-motion");
      }
    });
  }
  try {
    if (!initialized) {
      AOS.init(options);
      initialized = true;
    }
  } catch {
    return;
  }
  const changes = new MutationObserver((records) => {
    if (
      records.some((r) =>
        [...r.addedNodes, ...r.removedNodes].some((n) => n.nodeType === 1),
      )
    )
      refresh();
  });
  changes.observe(document.querySelector("main"), {
    childList: true,
    subtree: true,
  });
  const sizes = new ResizeObserver(refresh);
  sizes.observe(document.body);
  refresh();
  return () => {
    cancelAnimationFrame(frame);
    mirror.disconnect();
    changes.disconnect();
    sizes.disconnect();
  };
}
