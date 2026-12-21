import { Suspense, useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/navbar/navbar";
import Footer from "../components/footer/footer";
import { ArrowUp } from "lucide-react";
import "./MainLayout.css";
export default function MainLayout() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.getElementById("main-content").focus({ preventScroll: true });
    let frame;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        document.querySelector(".tb-progress").style.transform =
          "scaleX(" +
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight) +
          ")";
        document.querySelector(".tb-top").hidden = scrollY < 550;
        document
          .querySelector(".tb-hero")
          ?.style.setProperty("--depth", Math.min(scrollY, 1050) * 0.14 + "px");
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="tb-progress" />
      <Navbar key={pathname} />
      <main id="main-content" tabIndex={-1}>
        <Suspense
          fallback={
            <p className="container section" role="status">
              Loading…
            </p>
          }
        >
          <div key={pathname} className="tb-route">
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
      <button
        hidden
        className="tb-top btn-primary"
        aria-label="Back to top"
        onClick={() => {
          window.scrollTo({ top: 0 });
          document
            .getElementById("main-content")
            .focus({ preventScroll: true });
        }}
      >
        <ArrowUp />
      </button>
    </>
  );
}
