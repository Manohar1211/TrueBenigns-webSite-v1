import { useRef, useState } from "react";
import { Expand, X, ArrowLeft, ArrowRight } from "lucide-react";
import { Section, SmartImage } from "../shared/shared";
export default function Gallery({ items, title }) {
  const dialog = useRef(),
    [index, set] = useState(0);
  function move(d) {
    set((i) => (i + d + items.length) % items.length);
  }
  if (!items.length) return null;
  return (
    <Section title={title} label="Illustrative photography">
      <div className="grid-4">
        {items.map((x, i) => (
          <button
            className="tb-gallery"
            data-aos="zoom-in"
            data-aos-delay={(i % 4) * 100}
            key={x.id}
            onClick={() => {
              set(i);
              dialog.current.showModal();
            }}
          >
            <SmartImage image={x.image} ratio="5/6" />
            <Expand />
            <strong>{x.title}</strong>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={title}
        className="tb-box tb-modal tb-lightbox"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <div className="tb-row tb-between">
          <button aria-label="Previous image" onClick={() => move(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label="Next image" onClick={() => move(1)}>
            <ArrowRight />
          </button>
          <button
            aria-label="Close gallery"
            onClick={() => dialog.current.close()}
          >
            <X />
          </button>
        </div>
        <SmartImage image={(items[index] ?? items[0]).image} />
        <p aria-live="polite">{(items[index] ?? items[0]).title}</p>
      </dialog>
    </Section>
  );
}
