"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { board } from "@/data/people";
import { ErrorSummary, Success, validate, required, email } from "@/components/ui";

const interests = ["Events", "Centennial archive", "Mentoring", "Building days", "Outreach"];

export function VolunteerForm() {
  const { submit, track } = useStore();
  const [v, setV] = useState({ name: "", email: "" });
  const [picked, setPicked] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ref, setRef] = useState<string | null>(null);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(v, { "v-name": () => required("your name")(v.name), "v-email": () => email(v.email) });
    setErrors(errs);
    if (Object.keys(errs).length) return void setTimeout(() => document.getElementById("form-errors")?.focus(), 0);
    setRef(submit({ kind: "Volunteer", name: v.name, email: v.email, summary: picked.join(", ") || "Any" }).id);
    track("volunteer_signup", {});
  };

  if (ref) return <Success title="Thank you for volunteering" refNo={ref} onReset={() => setRef(null)}><p>Our programs team will be in touch about upcoming opportunities.</p></Success>;
  return (
    <form onSubmit={send} noValidate className="card p-6 md:p-8 grid gap-5">
      <ErrorSummary errors={errors} />
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="field">
          <label htmlFor="v-name">Your name</label>
          <input id="v-name" className="input" autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} aria-invalid={!!errors["v-name"]} />
          {errors["v-name"] && <p className="error-text">{errors["v-name"]}</p>}
        </div>
        <div className="field">
          <label htmlFor="v-email">Email</label>
          <input id="v-email" type="email" className="input" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} aria-invalid={!!errors["v-email"]} />
          {errors["v-email"] && <p className="error-text">{errors["v-email"]}</p>}
        </div>
      </div>
      <fieldset>
        <legend className="label mb-2">I’m interested in</legend>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {interests.map((i) => (
            <label key={i} className="check">
              <input type="checkbox" checked={picked.includes(i)} onChange={(e) => setPicked(e.target.checked ? [...picked, i] : picked.filter((p) => p !== i))} />
              {i}
            </label>
          ))}
        </div>
      </fieldset>
      <button className="btn btn-primary justify-self-start">Sign up to volunteer</button>
    </form>
  );
}

export function SeatForm() {
  const { submit } = useStore();
  const open = board.filter((s) => !s.name);
  const [seat, setSeat] = useState(String(open[0].position));
  const [v, setV] = useState({ name: "", email: "", why: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ref, setRef] = useState<string | null>(null);

  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get("seat");
    if (s && open.some((o) => String(o.position) === s)) setSeat(s);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(v, { "s-name": () => required("your name")(v.name), "s-email": () => email(v.email) });
    setErrors(errs);
    if (Object.keys(errs).length) return void setTimeout(() => document.getElementById("form-errors")?.focus(), 0);
    const s = open.find((o) => String(o.position) === seat)!;
    setRef(submit({ kind: "Board seat interest", name: v.name, email: v.email, summary: `Position ${s.position} (${s.category}) · ${v.why}` }).id);
  };

  if (ref)
    return (
      <div className="text-[var(--color-ink)]">
        <Success title="Interest received" refNo={ref} onReset={() => setRef(null)}>
          <p>Staff will follow up about the seat and the appointment process.</p>
        </Success>
      </div>
    );
  return (
    <form onSubmit={send} noValidate className="rounded-2xl bg-[var(--color-paper)] text-[var(--color-ink)] p-6 md:p-8 grid gap-5 on-paper">
      <ErrorSummary errors={errors} />
      <div className="field">
        <label htmlFor="s-seat">Seat</label>
        <select id="s-seat" className="select" value={seat} onChange={(e) => setSeat(e.target.value)}>
          {open.map((s) => (
            <option key={s.position} value={s.position}>
              {`Position ${s.position}: ${s.category}`}
            </option>
          ))}
        </select>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="field">
          <label htmlFor="s-name">Your name</label>
          <input id="s-name" className="input" autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} aria-invalid={!!errors["s-name"]} />
          {errors["s-name"] && <p className="error-text">{errors["s-name"]}</p>}
        </div>
        <div className="field">
          <label htmlFor="s-email">Email</label>
          <input id="s-email" type="email" className="input" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} aria-invalid={!!errors["s-email"]} />
          {errors["s-email"] && <p className="error-text">{errors["s-email"]}</p>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="s-why">
          Your connection to the Central District <span className="font-normal text-[var(--color-ink-3)]">(optional)</span>
        </label>
        <textarea id="s-why" className="textarea !min-h-[100px]" value={v.why} onChange={(e) => setV({ ...v, why: e.target.value })} />
      </div>
      <button className="btn btn-primary justify-self-start">Express interest</button>
    </form>
  );
}
