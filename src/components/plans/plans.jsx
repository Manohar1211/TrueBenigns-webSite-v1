import useDynamicData from "../../hooks/useDynamicData";
import { useState } from "react";
import { Action, Section } from "../shared/shared";
import { Enquire } from "../forms/forms";
import "./plans.css";
function price(plan, period, data) {
  const amount =
    period === "monthly"
      ? plan.monthly
      : (plan.yearly ??
        plan.monthly * 12 * (1 - (plan.discount ?? data.discount) / 100));
  if (!Number.isFinite(amount)) return "—";
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: data.currency,
    minimumFractionDigits: period === "monthly" ? 0 : 2,
    maximumFractionDigits: 2,
  });
}
export default function Plans({ preview = false }) {
  const { pricing: data, home } = useDynamicData();

  const [period, set] = useState("monthly");
  return (
    <Section
      title={data.comparison}
      label={data.managed ? data.title : "Sample pricing"}
    >
      {data.managed ? (
        <p>{data.description}</p>
      ) : (
        <p>
          Flexible technology support packages for different business needs. All
          commitments are illustrative.
        </p>
      )}
      {
        <div className="tb-tools tb-row">
          {["monthly", "yearly"].map((x) => (
            <button key={x} aria-pressed={x === period} onClick={() => set(x)}>
              {x === "monthly"
                ? "Monthly"
                : data.discount
                  ? "Yearly · Save " + data.discount + "%"
                  : "Yearly"}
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
                <strong>{price(x, period, data)}</strong> /{" "}
                {period === "monthly" ? "month" : "year"}
              </p>
              <ul className="tb-list">
                {x.features.map((f, i) => (
                  <li key={f + i}>{f}</li>
                ))}
              </ul>
              {x.buttonUrl ? (
                <Action to={x.buttonUrl}>{x.buttonText ?? data.action}</Action>
              ) : (
                <Enquire
                  title={x.title + " · " + period}
                  label={x.buttonText ?? data.action}
                />
              )}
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
                  <tr key={f + i}>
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
