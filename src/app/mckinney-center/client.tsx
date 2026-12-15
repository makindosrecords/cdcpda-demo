"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { ErrorSummary, Success, validate, required, email } from "@/components/ui";

const floors = [
  { id: "Roof", label: "Roof", use: "Telecommunications equipment", rooms: [] as string[] },
  { id: "6", label: "Floor 6", use: "Planned expansion & restoration space", rooms: [] },
  { id: "5", label: "Floor 5", use: "Planned expansion & restoration space", rooms: [] },
  { id: "4", label: "Floor 4", use: "Planned expansion & restoration space", rooms: [] },
  { id: "3", label: "Floor 3", use: "Resident organizations, conference room", rooms: ["Conference Room", "Office Suites"] },
  { id: "2", label: "Floor 2", use: "Workforce classroom and digital skills lab", rooms: ["Workforce Classroom", "Digital Skills Lab"] },
  { id: "1", label: "Floor 1", use: "Main entrance, Jackson Street Hall, resident organizations", rooms: ["Jackson Street Hall", "Heritage Room", "Office Suites"] },
];

export function FloorGuide() {
  const { tenants } = useStore();
  const [sel, setSel] = useState("1");
  const f = floors.find((x) => x.id === sel)!;
  const here = tenants.filter((t) => t.floor === sel);
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,340px)_1fr]">
      <div role="group" aria-label="Choose a floor" className="grid gap-2">
        {floors.map((fl) => {
          const count = tenants.filter((t) => t.floor === fl.id).length;
          return (
            <button
              key={fl.id}
              type="button"
              aria-pressed={sel === fl.id}
              onClick={() => setSel(fl.id)}
              className="flex items-center justify-between gap-3 rounded-xl px-5 py-3.5 text-left font-semibold border-2 border-[var(--color-rule)] transition-colors hover:border-[var(--color-ink-3)] aria-pressed:bg-[var(--color-forest)] aria-pressed:text-[var(--color-paper)] aria-pressed:border-[var(--color-forest)]"
            >
              <span className="font-display text-xl">{fl.label}</span>
              <span className="text-sm opacity-80">{count ? `${count} org${count > 1 ? "s" : ""}` : fl.rooms.length ? "Rooms" : ""}</span>
            </button>
          );
        })}
      </div>
      <div className="card p-8 md:p-10" aria-live="polite">
        <p className="eyebrow mb-2">{f.label}</p>
        <h3 className="display-md">{f.use}</h3>
        {f.id >= "4" && f.id <= "6" && (
          <p className="mt-3 text-[var(--color-ink-3)] text-sm">
            Upper-floor capital improvements are part of the multi-phase restoration of The McKinney Center. Contact our team for
            upcoming space availability.
          </p>
        )}
        {here.length > 0 && (
          <div className="mt-8">
            <h4 className="font-sans font-bold text-sm uppercase tracking-wider text-[var(--color-ink-3)] mb-3">Resident organizations</h4>
            <ul className="grid sm:grid-cols-2 gap-3">
              {here.map((t) => (
                <li key={t.id} className="rounded-xl bg-[var(--color-paper-2)] p-4">
                  <span className="block font-bold">{t.name}</span>
                  <span className="block text-sm text-[var(--color-ink-2)]">{t.suite}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {f.rooms.length > 0 && (
          <div className="mt-8">
            <h4 className="font-sans font-bold text-sm uppercase tracking-wider text-[var(--color-ink-3)] mb-3">Rooms you can book</h4>
            <ul className="flex flex-wrap gap-2">
              {f.rooms.map((r) => (
                <li key={r} className="chip chip-green">
                  {r}
                </li>
              ))}
            </ul>
            <Link href="/rent-space/" className="link inline-block mt-5">
              See capacities and rates
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export function TourRequest() {
  const { submit, track } = useStore();
  const [v, setV] = useState({ name: "", email: "", who: "Prospective tenant", date: "", notes: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ref, setRef] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(v, { "tour-name": () => required("your name")(v.name), "tour-email": () => email(v.email) });
    setErrors(errs);
    if (Object.keys(errs).length) {
      setTimeout(() => document.getElementById("form-errors")?.focus(), 0);
      return;
    }
    const s = submit({ kind: "Tour request", name: v.name, email: v.email, summary: `${v.who} · preferred ${v.date || "any date"} · ${v.notes}` });
    track("tour_request", { visitor_type: v.who });
    setRef(s.id);
  };

  if (ref)
    return (
      <Success title="Tour request received" refNo={ref} onReset={() => setRef(null)}>
        <p>Our facilities team will email you to confirm a time.</p>
      </Success>
    );

  return (
    <form onSubmit={onSubmit} noValidate className="card p-6 md:p-8 grid gap-5">
      <ErrorSummary errors={errors} />
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="field">
          <label htmlFor="tour-name">Your name</label>
          <input id="tour-name" className="input" autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} aria-invalid={!!errors["tour-name"]} />
          {errors["tour-name"] && <p className="error-text">{errors["tour-name"]}</p>}
        </div>
        <div className="field">
          <label htmlFor="tour-email">Email</label>
          <input id="tour-email" type="email" className="input" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} aria-invalid={!!errors["tour-email"]} />
          {errors["tour-email"] && <p className="error-text">{errors["tour-email"]}</p>}
        </div>
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="field">
          <label htmlFor="tour-who">I am a</label>
          <select id="tour-who" className="select" value={v.who} onChange={(e) => setV({ ...v, who: e.target.value })}>
            {["Prospective tenant", "Event host", "Partner or funder", "SOIC / SVI alum", "Neighbor", "Other"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="tour-date">Preferred date</label>
          <input id="tour-date" type="date" className="input" value={v.date} onChange={(e) => setV({ ...v, date: e.target.value })} />
        </div>
      </div>
      <div className="field">
        <label htmlFor="tour-notes">
          Anything we should know? <span className="font-normal text-[var(--color-ink-3)]">(optional)</span>
        </label>
        <textarea id="tour-notes" className="textarea !min-h-[96px]" value={v.notes} onChange={(e) => setV({ ...v, notes: e.target.value })} />
      </div>
      <button className="btn btn-primary justify-self-start">Request a tour</button>
    </form>
  );
}
