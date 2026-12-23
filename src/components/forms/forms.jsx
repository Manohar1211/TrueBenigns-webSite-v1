import useDynamicData from "../../hooks/useDynamicData";
import { submitDemo } from "../../utils/formService";
import { useEffect, useRef, useState, useId } from "react";
import { X } from "lucide-react";
import contact from "../../data/contact.json";
import "./forms.css";
const fields = {
  name: ["Full name", "text", 2, 80],
  email: ["Email", "email", 5, 150],
  phone: ["Phone number", "tel", 7, 22],
  company: ["Company name (optional)", "text", 2, 100],
  subject: ["Subject", "text", 3, 100],
  service: ["Service of interest", "select"],
  message: ["Message", "textarea", 12, 1500],
  consent: ["I understand this is a demonstration.", "checkbox"],
};
function validate(key, value) {
  const [label, type, min, max] = fields[key];
  if (!value && key === "company") return;
  if (!value)
    return type === "checkbox"
      ? "Confirm the demonstration notice."
      : label + " is required.";
  if (value.length < min || value.length > max)
    return "Enter " + min + " to " + max + " characters.";
  if (type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
    return "Use an email such as name@example.com.";
  if (
    type === "tel" &&
    (!/^\+?[\d ()-]+$/.test(value) ||
      !/^\d{7,15}$/.test(value.replace(/\D/g, "")))
  )
    return "Enter 7 to 15 phone digits.";
}
export function Form({ mode = "contact", selection }) {
  const { footer, services } = useDynamicData();

  const small = mode === "newsletter";
  const keys = small
    ? ["email"]
    : mode === "contact"
      ? Object.keys(fields)
      : mode === "career"
        ? ["name", "email", "phone", "subject", "message", "consent"]
        : ["name", "email", "phone", "company", "message", "consent"];
  const id = useId(),
    timer = useRef();
  const [errors, setErrors] = useState({}),
    [status, set] = useState("");
  useEffect(() => () => timer.current?.(), []);
  function submit(e) {
    e.preventDefault();
    if (status === "busy") return;
    const form = e.currentTarget,
      values = new FormData(form),
      issues = {};
    for (const key of keys) {
      const error = validate(key, values.get(key)?.trim());
      if (error) issues[key] = error;
    }
    setErrors(issues);
    if (Object.keys(issues).length) {
      set("");
      form.elements.namedItem(Object.keys(issues)[0]).focus();
      return;
    }
    set("busy");
    timer.current = submitDemo(
      () => {
        form.reset();
        set("done");
      },
      () => set("error"),
    );
  }
  return (
    <form className="tb-form tb-flow" noValidate onSubmit={submit}>
      <small>{footer.demo}</small>
      {selection && (
        <label>
          Selected enquiry
          <input readOnly name="selection" value={selection} />
        </label>
      )}
      {keys.map((key) => {
        const [label, type, min, max] = fields[key],
          props = {
            name: key,
            id: id + key,
            required: key !== "company",
            "aria-invalid": !!errors[key],
            "aria-describedby": errors[key] ? id + key + "err" : undefined,
            minLength: min,
            maxLength: max,
          };
        return (
          <div key={key}>
            <label htmlFor={id + key}>
              {type === "checkbox" && <input type="checkbox" {...props} />}
              {label}
            </label>
            {type === "select" ? (
              <select {...props}>
                <option value="">Choose a service</option>
                {services.items.map((x) => (
                  <option key={x.id}>{x.title}</option>
                ))}
                <option>General enquiry</option>
              </select>
            ) : type === "textarea" ? (
              <textarea {...props} rows="5" />
            ) : type !== "checkbox" ? (
              <input type={type} {...props} />
            ) : null}
            {errors[key] && (
              <small role="alert" id={id + key + "err"}>
                {errors[key]}
              </small>
            )}
          </div>
        );
      })}
      <button className="btn btn-primary" disabled={status === "busy"}>
        {status === "busy"
          ? "Checking…"
          : small
            ? footer.submit
            : mode === "contact"
              ? contact.submit
              : contact.enquire}
      </button>
      <p role="status">
        {status === "error"
          ? "Unable to complete this preview. Please retry."
          : status === "done" && footer.success}
      </p>
    </form>
  );
}
export function Enquire({ title, label }) {
  const ref = useRef(null),
    id = useId(),
    [open, set] = useState(false);
  return (
    <>
      <button
        className="btn btn-primary"
        onClick={() => {
          set(true);
          ref.current.showModal();
        }}
      >
        {label}
      </button>
      <dialog
        ref={ref}
        aria-labelledby={id}
        className="tb-modal tb-box"
        onClose={() => set(false)}
      >
        <div className="tb-row tb-between">
          <h2 id={id}>{title}</h2>
          <button
            aria-label="Close enquiry"
            className="tb-circle"
            onClick={() => ref.current.close()}
          >
            <X />
          </button>
        </div>
        {open && <Form selection={title} mode="enquiry" />}
      </dialog>
    </>
  );
}
