import useDynamicData from "../../hooks/useDynamicData";
import { useState, useId } from "react";
import { Plus, Minus } from "lucide-react";
import { Section } from "../shared/shared";
import "./faq.css";
export function Accordion({ items = [], controls = false }) {
  const [open, set] = useState([]),
    prefix = useId();
  return (
    <div className="tb-faq">
      {controls && (
        <div className="tb-row">
          <button className="tb-link" onClick={() => set([])}>
            Collapse all
          </button>
        </div>
      )}
      {items.map((x) => {
        const active = open.includes(x.id),
          id = prefix + x.id;
        return (
          <div className="tb-question" key={id}>
            <h3>
              <button
                aria-controls={id}
                aria-expanded={active}
                onClick={() =>
                  set(active ? open.filter((i) => i !== x.id) : [x.id])
                }
              >
                {x.title}
                {active ? <Minus /> : <Plus />}
              </button>
            </h3>
            <div className="tb-answer" id={id} aria-hidden={!active}>
              <div>
                <p>{x.description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
export default function FAQ({ category, children }) {
  const { faqs: data } = useDynamicData();

  return (
    <Section
      label="Read answers"
      title="Quick Answers to Your Most Common Questions."
    >
      <Accordion
        items={
          category
            ? data.items.filter((x) => x.category === category)
            : data.items.slice(0, 8)
        }
      />
      {children}
    </Section>
  );
}
