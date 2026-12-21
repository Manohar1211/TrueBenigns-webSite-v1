import { useState } from "react";
import data from "../../data/pricing.json";
import home from "../../data/home.json";
import { Action, Section } from "../shared/shared";
import { Enquire } from "../forms/forms";
import "./plans.css";
export default function Plans({ preview = false }) {
  const [period, set] = useState("monthly");
  return (
    <Section title={data.comparison} label="Sample pricing">
      <p>
        Flexible technology support packages for different business needs. All
        commitments are illustrative.
      </p>
      {
        <div className="tb-tools tb-row">
          {["monthly", "yearly"].map((x) => (
            <button key={x} aria-pressed={x === period} onClick={() => set(x)}>
              {x === "monthly"
                ? "Monthly"
                : "Yearly · Save " + data.discount + "%"}
            </button>
          ))}
        </div>
      }
      <div className="grid-3">
        {data.plans.map((x, i) => (
          <div data-aos="zoom-in-up" data-aos-delay={i * 100} key={x.id}>
            <article
              className={
                "tb-plan tb-box tb-flow " + (x.recommended ? "best" : "")
              }
            >
              <h3>{x.title}</h3>
              {x.recommended && (
                <small className="text-primary">{data.recommended}</small>
              )}
              <p>{x.description}</p>
              <p aria-live="polite">
                <strong>
                  {(period === "monthly"
                    ? x.monthly
                    : x.monthly * 12 * (1 - data.discount / 100)
                  ).toLocaleString("en-US", {
                    style: "currency",
                    currency: data.currency,
                    minimumFractionDigits: period === "monthly" ? 0 : 2,
                    maximumFractionDigits: 2,
                  })}
                </strong>{" "}
                / {period === "monthly" ? "month" : "year"}
              </p>
              <ul className="tb-list">
                {x.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Enquire title={x.title + " · " + period} label={data.action} />
            </article>
          </div>
        ))}
      </div>
      {preview ? (
        <Action to="/pricing">{home.actions.pricing}</Action>
      ) : (
        <>
          <div
            className="tb-table"
            role="region"
            aria-label="Comparison"
            tabIndex={0}
          >
            <table>
              <thead>
                <tr>
                  <th>Features</th>
                  {data.plans.map((x) => (
                    <th key={x.id}>{x.title}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.features.map((f, i) => (
                  <tr key={f}>
                    <th scope="row">{f}</th>
                    {data.plans.map((x) => (
                      <td key={x.id}>{x.features[i]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="tb-panel tb-flow">
            <h3>{data.custom}</h3>
            <p>{data.customText}</p>
            <Enquire title={data.custom} label={data.action} />
          </div>
        </>
      )}
    </Section>
  );
}
