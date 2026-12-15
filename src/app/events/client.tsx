"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { EventRow, useEventSplit } from "@/components/EventBits";
import { ErrorSummary, Success, validate, required, email } from "@/components/ui";
import { fmtDay } from "@/lib/dates";

const cats = ["All", "Community", "Centennial", "Public Board Meeting"] as const;

export function EventsBrowser() {
  const { upcoming, past } = useEventSplit();
  const { submit, track, events } = useStore();
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const [rsvpId, setRsvpId] = useState<string>("");
  const [v, setV] = useState({ name: "", email: "", guests: "1", access: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ref, setRef] = useState<string | null>(null);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("rsvp");
    if (id) setRsvpId(id);
  }, []);

  const rsvpable = upcoming.filter((e) => e.category !== "Public Board Meeting");
  const chosen = events.find((e) => e.id === rsvpId) ?? rsvpable[0];
  const shown = upcoming.filter((e) => cat === "All" || e.category === cat);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(v, { "rs-name": () => required("your name")(v.name), "rs-email": () => email(v.email) });
    if (!chosen) errs["rs-event"] = "Choose an event";
    setErrors(errs);
    if (Object.keys(errs).length) {
      setTimeout(() => document.getElementById("form-errors")?.focus(), 0);
      return;
    }
    const s = submit({ kind: "Event RSVP", name: v.name, email: v.email, summary: `${chosen!.title} · ${v.guests} guest(s)${v.access ? ` · access: ${v.access}` : ""}` });
    track("event_registration", { event_id: chosen!.id, guests: Number(v.guests) });
    setRef(s.id);
  };

  return (
    <>
      <section className="wrap py-16" aria-labelledby="up">
        <div className="flex flex-wrap items-end justify-between gap-5 mb-6">
          <h2 id="up" className="display-lg">
            Upcoming
          </h2>
          <div role="group" aria-label="Filter events" className="seg">
            {cats.map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
                {c === "Public Board Meeting" ? "Board meetings" : c}
              </button>
            ))}
          </div>
        </div>
        <div className="border-t border-[var(--color-rule)]" aria-live="polite">
          {shown.length ? shown.map((e) => <EventRow key={e.id} e={e} />) : <p className="py-8">Nothing scheduled in this category yet.</p>}
        </div>
      </section>

      <section id="rsvp" className="bg-[var(--color-paper-2)] py-16 scroll-mt-28" aria-labelledby="rsvp-title">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow mb-3">RSVP</p>
            <h2 id="rsvp-title" className="display-lg">
              Save your seat
            </h2>
            <p className="lede mt-4">One form for every program. You get a confirmation and a calendar invite. Ticketed events hand off to Eventbrite.</p>
          </div>
          {ref ? (
            <Success title="You’re registered" refNo={ref} onReset={() => setRef(null)} resetLabel="Register for another event">
              <p>
                {`${chosen?.title ?? ""}, ${chosen ? fmtDay(chosen.start) : ""}. A confirmation email with a calendar invite would be sent now.`}
              </p>
            </Success>
          ) : (
            <form onSubmit={send} noValidate className="card p-6 md:p-8 grid gap-5">
              <ErrorSummary errors={errors} />
              <div className="field">
                <label htmlFor="rs-event">Event</label>
                <select id="rs-event" className="select" value={chosen?.id ?? ""} onChange={(e) => setRsvpId(e.target.value)}>
                  {rsvpable.map((e) => (
                    <option key={e.id} value={e.id}>
                      {`${e.title}: ${fmtDay(e.start)}`}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="field">
                  <label htmlFor="rs-name">Your name</label>
                  <input id="rs-name" className="input" autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} aria-invalid={!!errors["rs-name"]} />
                  {errors["rs-name"] && <p className="error-text">{errors["rs-name"]}</p>}
                </div>
                <div className="field">
                  <label htmlFor="rs-email">Email</label>
                  <input id="rs-email" type="email" className="input" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} aria-invalid={!!errors["rs-email"]} />
                  {errors["rs-email"] && <p className="error-text">{errors["rs-email"]}</p>}
                </div>
              </div>
              <div className="grid sm:grid-cols-[160px_1fr] gap-5">
                <div className="field">
                  <label htmlFor="rs-guests">Number attending</label>
                  <select id="rs-guests" className="select" value={v.guests} onChange={(e) => setV({ ...v, guests: e.target.value })}>
                    {["1", "2", "3", "4", "5", "6"].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="rs-access">
                    Access needs <span className="font-normal text-[var(--color-ink-3)]">(optional)</span>
                  </label>
                  <input id="rs-access" className="input" value={v.access} onChange={(e) => setV({ ...v, access: e.target.value })} placeholder="e.g. ASL interpreter, wheelchair seating" />
                </div>
              </div>
              <button className="btn btn-primary justify-self-start">RSVP</button>
            </form>
          )}
        </div>
      </section>

      <section className="wrap py-16" aria-labelledby="past">
        <h2 id="past" className="display-md mb-2">
          Past events
        </h2>
        <p className="text-[var(--color-ink-2)] mb-6">Including the fall 2026 McKinney Centennial series.</p>
        <div className="border-t border-[var(--color-rule)]">
          {past.map((e) => (
            <EventRow key={e.id} e={e} past />
          ))}
        </div>
      </section>
    </>
  );
}
