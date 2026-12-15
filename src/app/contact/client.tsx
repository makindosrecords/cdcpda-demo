"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { ErrorSummary, Success, validate, required, email } from "@/components/ui";

const topics: [string, string][] = [
  ["General question", "Office administration"],
  ["Renting space", "Facilities and rentals"],
  ["Facilities", "Facility supervisor"],
  ["Tenant listing update", "Facilities and rentals"],
  ["Giving", "Community & development"],
  ["Events and programs", "Programs & events"],
  ["Public records", "Records officer"],
  ["Media", "Marketing & communications"],
  ["Website", "Digital infrastructure"],
];

export function ContactForm() {
  const { submit, track } = useStore();
  const [topic, setTopic] = useState(topics[0][0]);
  const [v, setV] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ref, setRef] = useState<string | null>(null);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("topic");
    if (t && topics.some(([k]) => k === t)) setTopic(t);
  }, []);

  const routed = topics.find(([k]) => k === topic)![1];

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(v, {
      "c-name": () => required("your name")(v.name),
      "c-email": () => email(v.email),
      "c-message": () => required("a message")(v.message),
    });
    setErrors(errs);
    if (Object.keys(errs).length) return void setTimeout(() => document.getElementById("form-errors")?.focus(), 0);
    const kind = topic === "Tenant listing update" ? "Tenant listing update" : "Contact";
    setRef(submit({ kind, name: v.name, email: v.email, summary: `${topic} → ${routed}: ${v.message.slice(0, 120)}` }).id);
    track("contact_submit", { topic });
  };

  if (ref)
    return (
      <Success title="Message sent" refNo={ref} onReset={() => setRef(null)}>
        <p>
          Routed to <strong>{routed}</strong>. You’ll hear back within two business days.
        </p>
      </Success>
    );

  return (
    <form onSubmit={send} noValidate className="card p-6 md:p-8 grid gap-5" aria-labelledby="cf-title">
      <h2 id="cf-title" className="display-md">
        Send a message
      </h2>
      <ErrorSummary errors={errors} />
      <div className="field">
        <label htmlFor="c-topic">Topic</label>
        <select id="c-topic" className="select" value={topic} onChange={(e) => setTopic(e.target.value)} aria-describedby="c-route">
          {topics.map(([k]) => (
            <option key={k}>{k}</option>
          ))}
        </select>
        <p id="c-route" className="hint">
          Goes to: {routed}
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="field">
          <label htmlFor="c-name">Your name</label>
          <input id="c-name" className="input" autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} aria-invalid={!!errors["c-name"]} />
          {errors["c-name"] && <p className="error-text">{errors["c-name"]}</p>}
        </div>
        <div className="field">
          <label htmlFor="c-email">Email</label>
          <input id="c-email" type="email" className="input" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} aria-invalid={!!errors["c-email"]} />
          {errors["c-email"] && <p className="error-text">{errors["c-email"]}</p>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="c-message">Message</label>
        <textarea id="c-message" className="textarea" value={v.message} onChange={(e) => setV({ ...v, message: e.target.value })} aria-invalid={!!errors["c-message"]} />
        {errors["c-message"] && <p className="error-text">{errors["c-message"]}</p>}
      </div>
      <button className="btn btn-primary justify-self-start">Send message</button>
    </form>
  );
}
