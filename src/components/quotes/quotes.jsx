import useDynamicData from "../../hooks/useDynamicData";
import { useState, useRef } from "react";
import { Quote, ArrowLeft, ArrowRight } from "lucide-react";
import { Section, SmartImage } from "../shared/shared";
import "./quotes.css";
export default function Quotes() {
  const {
    home: { quotes, quotesLabel },
  } = useDynamicData();

  const [position, set] = useState(0),
    touch = useRef(0);
  const index = position < quotes.length ? position : 0;
  const move = (n) => set((index + n + quotes.length) % quotes.length);
  const x = quotes[index];
  if (!x) return null;
  return (
    <Section label={quotesLabel}>
      <div className="grid-2 tb-split">
        <SmartImage image={x.image} ratio="6/5" />
        <div
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") move(-1);
            if (e.key === "ArrowRight") move(1);
          }}
          data-aos="fade-up"
          className="tb-quotes tb-flow"
          aria-label="Testimonials"
          role="region"
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const d = touch.current - e.changedTouches[0].clientX;
            if (Math.abs(d) > 60) move(Math.sign(d));
          }}
        >
          <div aria-live="polite" className="tb-flow">
            <blockquote>“{x.description}”</blockquote>
            <div className="tb-row">
              <Quote className="text-primary" />
              <strong>{x.title}</strong>
              {x.role}
            </div>
          </div>
          <div className="tb-row">
            <button
              className="tb-circle"
              aria-label="Previous testimonial"
              onClick={() => move(-1)}
            >
              <ArrowLeft />
            </button>
            {quotes.map((q, i) => (
              <button
                className="tb-dot"
                key={q.id}
                onClick={() => set(i)}
                aria-label={"Testimonial " + (i + 1)}
                aria-pressed={i === index}
              />
            ))}
            <button
              className="tb-circle"
              aria-label="Next testimonial"
              onClick={() => move(1)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
