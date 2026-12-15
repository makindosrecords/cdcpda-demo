"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";

const topics = ["Events & programs", "Space openings", "Board agendas", "Centennial & alumni"];

export function NewsletterForm({ tone = "light", source }: { tone?: "light" | "dark"; source: string }) {
  const { submit, track } = useStore();
  const [emailV, setEmail] = useState("");
  const [first, setFirst] = useState("");
  const [picked, setPicked] = useState<string[]>(["Events & programs"]);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const id = `nl-${source}`;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailV.trim())) {
      setErr("Enter a valid email address, like name@example.com");
      document.getElementById(`${id}-email`)?.focus();
      return;
    }
    setErr("");
    submit({ kind: "Newsletter", name: first || "(not given)", email: emailV, summary: `Lists: ${picked.join(", ")} · from ${source}` });
    track("newsletter_signup", { source });
    setDone(true);
  };

  const dark = tone === "dark";
  if (done)
    return (
      <div role="status" className={`rounded-2xl p-6 ${dark ? "bg-white/10" : "bg-[var(--color-green-wash)]"}`}>
        <p className="font-display text-2xl">You’re on the list.</p>
        <p className={`mt-1 ${dark ? "text-white/80" : "text-[var(--color-ink-2)]"}`}>
          Constant Contact would now send a confirmation email to <strong>{emailV}</strong>. (Concept: nothing is sent.)
        </p>
      </div>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4" aria-label="Newsletter signup">
      <div className="grid sm:grid-cols-[1fr_1.4fr] gap-3">
        <div className="field">
          <label htmlFor={`${id}-first`} className={dark ? "!text-white" : ""}>
            First name <span className="font-normal opacity-70">(optional)</span>
          </label>
          <input id={`${id}-first`} className="input" autoComplete="given-name" value={first} onChange={(e) => setFirst(e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor={`${id}-email`} className={dark ? "!text-white" : ""}>
            Email
          </label>
          <input
            id={`${id}-email`}
            type="email"
            className="input"
            autoComplete="email"
            value={emailV}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={!!err}
            aria-describedby={err ? `${id}-err` : undefined}
          />
        </div>
      </div>
      {err && (
        <p id={`${id}-err`} className={dark ? "text-[var(--color-gold)] font-semibold text-sm" : "error-text"}>
          {err}
        </p>
      )}
      <fieldset>
        <legend className={`text-sm font-semibold mb-2 ${dark ? "text-white/85" : ""}`}>I’d like to hear about</legend>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {topics.map((t) => (
            <label key={t} className={`check text-sm ${dark ? "text-white/90" : ""}`}>
              <input
                type="checkbox"
                checked={picked.includes(t)}
                onChange={(e) => setPicked(e.target.checked ? [...picked, t] : picked.filter((p) => p !== t))}
              />
              {t}
            </label>
          ))}
        </div>
      </fieldset>
      <button className={`btn ${dark ? "btn-gold" : "btn-primary"} justify-self-start`}>Sign me up</button>
    </form>
  );
}
