"use client";

import { useState } from "react";
import { CalendarClock, FileText, MessageCircleQuestion } from "lucide-react";
import { useStore } from "@/lib/store";
import { useNow, toDate, fmtDate, daysUntil } from "@/lib/dates";
import { solicitations } from "@/data/records";
import { ErrorSummary, Success, validate, required, email } from "@/components/ui";

export function Solicitations() {
  const now = useNow();
  const open = solicitations.filter((s) => toDate(s.due).getTime() > now);
  const closed = solicitations.filter((s) => toDate(s.due).getTime() <= now);
  return (
    <div className="grid gap-6">
      {open.map((s) => {
        const d = daysUntil(s.due, now);
        return (
          <article key={s.id} className="card overflow-hidden grid lg:grid-cols-[1fr_300px]">
            <div className="p-7 md:p-9 grid gap-4">
              <div className="flex flex-wrap gap-2">
                <span className="chip chip-green">Open</span>
                <span className="chip chip-gold">
                  <CalendarClock size={14} aria-hidden="true" />
                  <span>{`Closes ${d <= 1 ? "today" : `in ${d} days`}`}</span>
                </span>
              </div>
              <h3 className="display-md">{s.title}</h3>
              <p className="text-[var(--color-ink-2)]">{s.summary}</p>
              <dl className="grid sm:grid-cols-3 gap-4 border-t border-[var(--color-rule)] pt-4 text-[0.95rem]">
                <div>
                  <dt className="text-[var(--color-ink-3)] text-sm">Issued</dt>
                  <dd className="font-semibold">{fmtDate(s.issued)}</dd>
                </div>
                <div>
                  <dt className="text-[var(--color-ink-3)] text-sm">Proposals due</dt>
                  <dd className="font-semibold">{fmtDate(s.due.slice(0, 10))}</dd>
                </div>
                <div>
                  <dt className="text-[var(--color-ink-3)] text-sm">Budget</dt>
                  <dd className="font-semibold">{s.budget}</dd>
                </div>
              </dl>
            </div>
            <div className="bg-[var(--color-paper-2)] p-7 grid gap-3 content-start">
              <a href="/meetings/#doc-rfp-website-2026" className="btn btn-primary btn-sm">
                <FileText size={16} aria-hidden="true" /> Read the RFP
              </a>
              <a href="/contact/?topic=General%20question#form" className="btn btn-ghost btn-sm">
                <MessageCircleQuestion size={16} aria-hidden="true" /> Ask a question
              </a>
              <p className="text-sm text-[var(--color-ink-3)]">{`Contact: ${s.contact}. Submit proposals as a single PDF to info@cdcpda.org.`}</p>
            </div>
          </article>
        );
      })}
      <div>
        <h3 className="text-2xl mb-3">Closed and awarded</h3>
        {closed.length ? (
          <ul className="grid gap-2">
            {closed.map((s) => (
              <li key={s.id} className="card p-5">
                {`${s.title}: closed ${fmtDate(s.due.slice(0, 10))}, evaluation underway`}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[var(--color-ink-2)]">No closed solicitations have been posted yet. Past awards are listed here once announced.</p>
        )}
      </div>
    </div>
  );
}

export function RecordsRequest() {
  const { submit, track } = useStore();
  const [v, setV] = useState({ name: "", email: "", records: "", from: "", to: "", format: "Electronic (email)" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ref, setRef] = useState<string | null>(null);
  const now = useNow();

  const due = (() => {
    const d = new Date(now);
    let added = 0;
    while (added < 5) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) added++;
    }
    return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  })();

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(v, {
      "pr-name": () => required("your name")(v.name),
      "pr-email": () => email(v.email),
      "pr-records": () => (v.records.trim().length > 10 ? null : "Describe the records you’re looking for"),
    });
    setErrors(errs);
    if (Object.keys(errs).length) return void setTimeout(() => document.getElementById("form-errors")?.focus(), 0);
    setRef(submit({ kind: "Records request", name: v.name, email: v.email, summary: `${v.records} · ${v.from || "any"}–${v.to || "any"} · ${v.format}` }).id);
    track("records_request", { format: v.format });
  };

  if (ref)
    return (
      <Success title="Request received" refNo={ref} onReset={() => setRef(null)} resetLabel="Make another request">
        <p>
          You’ll get a response by <strong>{due}</strong>, five business days from today.
        </p>
      </Success>
    );

  return (
    <form onSubmit={send} noValidate className="card p-6 md:p-8 grid gap-5">
      <ErrorSummary errors={errors} />
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="field">
          <label htmlFor="pr-name">Your name</label>
          <input id="pr-name" className="input" autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} aria-invalid={!!errors["pr-name"]} />
          {errors["pr-name"] && <p className="error-text">{errors["pr-name"]}</p>}
        </div>
        <div className="field">
          <label htmlFor="pr-email">Email</label>
          <input id="pr-email" type="email" className="input" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} aria-invalid={!!errors["pr-email"]} />
          {errors["pr-email"] && <p className="error-text">{errors["pr-email"]}</p>}
        </div>
      </div>
      <div className="field">
        <label htmlFor="pr-records">Records you’re requesting</label>
        <textarea id="pr-records" className="textarea" value={v.records} onChange={(e) => setV({ ...v, records: e.target.value })} aria-invalid={!!errors["pr-records"]} aria-describedby="pr-hint" />
        <p id="pr-hint" className="hint">
          Be as specific as you can: subject, people, document type.
        </p>
        {errors["pr-records"] && <p className="error-text">{errors["pr-records"]}</p>}
      </div>
      <fieldset className="grid sm:grid-cols-2 gap-5">
        <legend className="label mb-2">
          Date range <span className="font-normal text-[var(--color-ink-3)]">(optional)</span>
        </legend>
        <div className="field">
          <label htmlFor="pr-from" className="!font-normal">
            From
          </label>
          <input id="pr-from" type="date" className="input" value={v.from} onChange={(e) => setV({ ...v, from: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="pr-to" className="!font-normal">
            To
          </label>
          <input id="pr-to" type="date" className="input" value={v.to} onChange={(e) => setV({ ...v, to: e.target.value })} />
        </div>
      </fieldset>
      <fieldset className="grid gap-2">
        <legend className="label mb-1">Preferred format</legend>
        {["Electronic (email)", "Paper copies", "Inspect in person"].map((f) => (
          <label key={f} className="check">
            <input type="radio" name="pr-format" checked={v.format === f} onChange={() => setV({ ...v, format: f })} />
            {f}
          </label>
        ))}
      </fieldset>
      <button className="btn btn-primary justify-self-start">Submit request</button>
    </form>
  );
}

export function VendorAlerts() {
  const { submit } = useStore();
  const [v, setV] = useState({ biz: "", email: "", cat: "Professional services" });
  const [flags, setFlags] = useState<string[]>([]);
  const [err, setErr] = useState("");
  const [ref, setRef] = useState<string | null>(null);
  if (ref)
    return (
      <Success title="You’re registered for procurement alerts" refNo={ref} onReset={() => setRef(null)}>
        <p>You’ll get an email when a solicitation in your category is posted.</p>
      </Success>
    );
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        const m = email(v.email) || (!v.biz.trim() ? "Enter your business name" : null);
        setErr(m ?? "");
        if (m) return;
        setRef(submit({ kind: "Contact", name: v.biz, email: v.email, summary: `Vendor alerts · ${v.cat} · ${flags.join(", ")}` }).id);
      }}
      className="card p-6 md:p-8 grid gap-5"
      aria-labelledby="va-t"
    >
      <h3 id="va-t" className="display-md">
        Get procurement alerts
      </h3>
      <div className="field">
        <label htmlFor="va-biz">Business name</label>
        <input id="va-biz" className="input" autoComplete="organization" value={v.biz} onChange={(e) => setV({ ...v, biz: e.target.value })} />
      </div>
      <div className="field">
        <label htmlFor="va-email">Email</label>
        <input id="va-email" type="email" className="input" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} aria-invalid={!!err} aria-describedby={err ? "va-err" : undefined} />
      </div>
      {err && (
        <p id="va-err" role="alert" className="error-text">
          {err}
        </p>
      )}
      <div className="field">
        <label htmlFor="va-cat">Category</label>
        <select id="va-cat" className="select" value={v.cat} onChange={(e) => setV({ ...v, cat: e.target.value })}>
          {["Professional services", "Construction and trades", "Facilities and maintenance", "Technology", "Events and catering", "Arts and culture"].map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
      </div>
      <fieldset>
        <legend className="label mb-2">
          Business certifications <span className="font-normal text-[var(--color-ink-3)]">(optional)</span>
        </legend>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {["Black-owned", "Women-owned", "Central District-based", "Small business"].map((f) => (
            <label key={f} className="check">
              <input type="checkbox" checked={flags.includes(f)} onChange={(e) => setFlags(e.target.checked ? [...flags, f] : flags.filter((x) => x !== f))} />
              {f}
            </label>
          ))}
        </div>
      </fieldset>
      <button className="btn btn-primary justify-self-start">Register</button>
    </form>
  );
}
