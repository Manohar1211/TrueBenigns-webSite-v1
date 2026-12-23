import useDynamicData from "../../hooks/useDynamicData";
import SocialMark from "../shared/SocialMark";
import { useState, useEffect, useRef } from "react";
import { Play, Pause, ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Action, SmartImage } from "../shared/shared";
import "./hero.css";
export default function Hero() {
  const { home, company } = useDynamicData();

  const [position, set] = useState(0);
  const slides = home.slides,
    index = position < slides.length ? position : 0,
    slide = slides[index];
  const move = (n) => set((index + n + slides.length) % slides.length);
  const [paused, pause] = useState(false),
    [hover, setHover] = useState(false),
    [focus, setFocus] = useState(false),
    touch = useRef(0);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    function schedule() {
      clearInterval(timer);
      if (
        slides.length > 1 &&
        !motion.matches &&
        !document.hidden &&
        !paused &&
        !focus &&
        !hover
      )
        timer = setInterval(() => set((i) => (i + 1) % slides.length), 7000);
    }
    schedule();
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, [paused, hover, focus, slides.length]);
  if (!slide) return null;
  return (
    <section
      className="tb-hero"
      aria-label="Introduction"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(e) => setFocus(e.currentTarget.contains(e.relatedTarget))}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = touch.current - e.changedTouches[0].clientX;
        if (Math.abs(d) > 60) move(Math.sign(d));
      }}
    >
      {slides.map((x, i) => (
        <div
          key={x.id ?? x.title}
          className="tb-scene"
          aria-hidden={index !== i}
        >
          <SmartImage
            image={x.image}
            loading={i ? "lazy" : "eager"}
            fetchPriority={i ? "low" : "high"}
            width={1600}
            height={900}
          />
        </div>
      ))}
      <aside className="tb-social">
        {company.socialLinks.map((x) => (
          <a key={x.id ?? x.label} href={x.href} aria-label={x.label}>
            <SocialMark label={x.label} />
          </a>
        ))}
      </aside>
      <div className="container tb-stage">
        <div className="tb-copy">
          <div className="tb-label">{slide.label ?? home.label}</div>
          <div key={index} aria-live="polite">
            <h1>
              {slide.title}
              <br />
              {slide.accent.split(" ").slice(0, -1).join(" ")}{" "}
              <span>{slide.accent.split(" ").at(-1)}</span>
            </h1>
            <p>{slide.description}</p>
          </div>
          <div className="tb-actions">
            <Action to={slide.buttonUrl ?? "/services"}>
              {slide.buttonText ?? home.actions.services}
            </Action>
            <Action secondary to={slide.secondaryButtonUrl ?? "/contact"}>
              {slide.secondaryButtonText ?? home.actions.contact}
            </Action>
          </div>
        </div>
        <div className="tb-row tb-between tb-rail">
          <a href="#introduction" className="tb-row" aria-label="Scroll down">
            <ArrowDown size={19} />
            <span>{home.scroll}</span>
          </a>
          <div className="tb-row">
            <button
              className="tb-pause"
              aria-label={paused ? "Resume slideshow" : "Pause slideshow"}
              onClick={() => pause(!paused)}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
            <span aria-live="polite">0{index + 1}</span>
            <i>
              <b style={{ width: ((index + 1) * 100) / slides.length + "%" }} />
            </i>
            <span>0{slides.length}</span>
            <button
              className="tb-circle"
              aria-label="Previous slide"
              onClick={() => move(-1)}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              className="tb-circle"
              aria-label="Next slide"
              onClick={() => move(1)}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
