"use client";

import { useEffect, useMemo, useState } from "react";
import { Users, Calculator, ChevronLeft, ChevronRight, FileDown, Check } from "lucide-react";
import { useStore } from "@/lib/store";
import { addOns, type Room } from "@/data/rooms";
import { SampleTag, ErrorSummary, Success, validate, required, email } from "@/components/ui";

const sizes = [
  ["any", "Any size"],
  ["8", "Up to 8"],
  ["30", "9 to 30"],
  ["60", "31 to 60"],
  ["180", "61 or more"],
] as const;
const uses = ["All", "Meeting", "Training", "Event", "Office"] as const;
const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export function RentExperience() {
  const { rooms, submit, track } = useStore();
  const [size, setSize] = useState<string>("any");
  const [use, setUse] = useState<string>("All");
  const [roomId, setRoomId] = useState<string>("jackson-street-hall");
  const [duration, setDuration] = useState<"hours" | "day">("hours");
  const [hours, setHours] = useState(3);
  const [nonprofit, setNonprofit] = useState(true);
  const [extras, setExtras] = useState<string[]>([]);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("tenant")) setNonprofit(true);
  }, []);

  const list = useMemo(() => {
    const capOf = (r: Room) => Math.max(r.seated, r.standing ?? 0);
    const filtered = rooms.filter((r) => {
      const cap = capOf(r);
      const fitsSize =
        size === "any" ||
        (size === "8" && cap <= 12) ||
        (size === "30" && cap >= 9 && cap <= 35) ||
        (size === "60" && cap >= 31 && cap <= 60) ||
        (size === "180" && cap >= 61);
      return fitsSize && (use === "All" || r.uses.includes(use as Room["uses"][number]));
    });
    if (size === "any") return filtered;
    const target = Number(size);
    return [...filtered].sort((a, b) => Math.abs(capOf(a) - target) - Math.abs(capOf(b) - target));
  }, [rooms, size, use]);

  const isBestFit = (r: Room) => {
    if (size === "any") return false;
    const cap = Math.max(r.seated, r.standing ?? 0);
    if (size === "8") return cap <= 12;
    if (size === "30") return cap >= 9 && cap <= 35;
    if (size === "60") return cap >= 31 && cap <= 80;
    if (size === "180") return cap >= 61;
    return false;
  };

  const room = rooms.find((r) => r.id === roomId) ?? rooms[0];
  const priced = room.hourly != null;
  const base = !priced ? 0 : duration === "day" ? room.daily! * (nonprofit ? 0.8 : 1) : (nonprofit ? room.nonprofitHourly! : room.hourly!) * hours;
  const extraCost = extras.reduce((sum, id) => {
    const a = addOns.find((x) => x.id === id)!;
    return sum + (a.unit === "flat" ? a.price : a.price * (duration === "day" ? 8 : hours));
  }, 0);
  const total = Math.round(base + extraCost);

  const pick = (id: string) => {
    setRoomId(id);
    track("room_selected", { room: id });
    document.getElementById("estimator")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // inquiry form
  const [v, setV] = useState({ name: "", org: "", email: "", phone: "", people: "", date: "", time: "Evening", about: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [ref, setRef] = useState<string | null>(null);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(v, {
      "r-name": () => required("your name")(v.name),
      "r-email": () => email(v.email),
      "r-people": () => (Number(v.people) > 0 ? null : "Enter how many people you expect"),
      "r-date": () => required("a preferred date")(v.date),
    });
    if (!errs["r-people"] && Number(v.people) > Math.max(room.seated, room.standing ?? 0) && room.id !== "office-suite")
      errs["r-people"] = `${room.name} holds up to ${Math.max(room.seated, room.standing ?? 0)}. Choose a larger room or fewer people`;
    setErrors(errs);
    if (Object.keys(errs).length) {
      setTimeout(() => document.getElementById("form-errors")?.focus(), 0);
      return;
    }
    const s = submit({
      kind: "Rental inquiry",
      name: v.name,
      email: v.email,
      summary: `${room.name} · ${v.people} people · ${v.date} ${v.time} · ${priced ? `est. ${money(total)}` : "lease"}${nonprofit ? " · nonprofit" : ""}${v.org ? ` · ${v.org}` : ""}`,
    });
    track("rental_inquiry", { room: room.id, value: total, nonprofit: nonprofit ? 1 : 0 });
    setRef(s.id);
  };

  return (
    <>
      <section id="rooms" className="wrap py-10 md:py-12" aria-labelledby="rooms-title">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-8">
          <div>
            <p className="eyebrow mb-3">Find a room</p>
            <h2 id="rooms-title" className="display-lg">
              Rooms and rates
            </h2>
          </div>
          <SampleTag>Illustrative rooms and rates</SampleTag>
        </div>

        <div className="card p-5 md:p-6 grid md:grid-cols-2 gap-5 mb-8">
          <div>
            <p className="label mb-2" id="size-l">
              Group size
            </p>
            <div role="group" aria-labelledby="size-l" className="seg">
              {sizes.map(([val, label]) => (
                <button key={val} type="button" aria-pressed={size === val} onClick={() => setSize(val)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="label mb-2" id="use-l">
              What it’s for
            </p>
            <div role="group" aria-labelledby="use-l" className="seg">
              {uses.map((u) => (
                <button key={u} type="button" aria-pressed={use === u} onClick={() => setUse(u)}>
                  {u}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p aria-live="polite" className="font-semibold text-[var(--color-ink-2)] mb-5">
          {`${list.length} ${list.length === 1 ? "room fits" : "rooms fit"}`}
        </p>

        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {list.map((r) => (
            <li key={r.id} data-tour={`room-${r.id}`} className={`card overflow-hidden flex flex-col ${r.id === roomId ? "ring-2 ring-[var(--color-green-ink)]" : ""}`}>
              {r.photo ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={r.photo} alt={r.photoAlt ?? r.name} loading="lazy" className="w-full aspect-[16/10] object-cover" />
              ) : (
                <div className="w-full aspect-[16/10] bg-[var(--color-forest)] text-[var(--color-paper)] p-6 flex flex-col justify-between relative overflow-hidden">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] text-[var(--color-gold)]">
                    <span>{r.floor}</span>
                    <span>2120 S Jackson St</span>
                  </div>
                  <div>
                    <p className="font-display text-3xl text-white leading-tight">{r.name}</p>
                    <p className="text-xs text-white/70 mt-1">
                      {r.id === "office-suite"
                        ? "Private suites for 2 to 8 · Room photography added with CDCPDA"
                        : `Capacity: ${r.seated} seated${r.standing ? ` / ${r.standing} standing` : ""} · Room photography added with CDCPDA`}
                    </p>
                  </div>
                </div>
              )}
              <div className="p-6 grid gap-3 flex-1 content-start">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl">{r.name}</h3>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {isBestFit(r) && <span className="chip chip-green">Best fit</span>}
                    <span className="chip">{r.floor}</span>
                  </div>
                </div>
                <p className="text-[var(--color-ink-2)] text-[0.97rem]">{r.blurb}</p>
                <p className="flex items-center gap-2 font-semibold">
                  <Users size={18} aria-hidden="true" className="text-[var(--color-green-ink)]" />
                  {r.id === "office-suite" ? "Suites for 2 to 8 people" : `${r.seated} seated${r.standing ? ` · ${r.standing} standing` : ""}`}
                </p>
                <dl className="grid grid-cols-3 gap-2 rounded-xl bg-[var(--color-paper-2)] p-3 text-center">
                  {r.hourly != null ? (
                    <>
                      <div>
                        <dt className="text-xs text-[var(--color-ink-3)]">Per hour</dt>
                        <dd className="font-bold">{money(r.hourly)}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[var(--color-ink-3)]">Full day</dt>
                        <dd className="font-bold">{money(r.daily!)}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[var(--color-ink-3)]">Nonprofit/hr</dt>
                        <dd className="font-bold text-[var(--color-green-ink)]">{money(r.nonprofitHourly!)}</dd>
                      </div>
                    </>
                  ) : (
                    <div className="col-span-3">
                      <dt className="text-xs text-[var(--color-ink-3)]">Monthly lease</dt>
                      <dd className="font-bold">Priced by suite size, quoted within 3 business days</dd>
                    </div>
                  )}
                </dl>
                <ul className="flex flex-wrap gap-1.5">
                  {r.features.map((f) => (
                    <li key={f} className="chip">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 pt-0">
                <button type="button" onClick={() => pick(r.id)} className="btn btn-primary w-full">
                  {r.id === roomId ? (
                    <>
                      <Check size={18} aria-hidden="true" /> Selected
                    </>
                  ) : (
                    "Estimate and inquire"
                  )}
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="estimator" className="wrap pb-20 scroll-mt-28" aria-labelledby="est-title">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] items-start">
          <div className="lg:sticky lg:top-32 rounded-[24px] bg-[var(--color-forest)] text-[var(--color-paper)] on-dark p-7 md:p-9 grid gap-6">
            <div className="flex items-center gap-3">
              <Calculator className="text-[var(--color-gold)]" aria-hidden="true" />
              <h2 id="est-title" className="display-md">
                Cost estimate
              </h2>
            </div>
            <div className="field">
              <label htmlFor="est-room" className="!text-white">
                Room
              </label>
              <select id="est-room" className="select" value={roomId} onChange={(e) => setRoomId(e.target.value)}>
                {rooms.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
            </div>
            {priced ? (
              <>
                <div role="group" aria-label="Booking length" className="seg">
                  <button type="button" aria-pressed={duration === "hours"} onClick={() => setDuration("hours")} className="!text-white aria-pressed:!bg-[var(--color-gold)] aria-pressed:!text-[var(--color-ink)]">
                    By the hour
                  </button>
                  <button type="button" aria-pressed={duration === "day"} onClick={() => setDuration("day")} className="!text-white aria-pressed:!bg-[var(--color-gold)] aria-pressed:!text-[var(--color-ink)]">
                    Full day
                  </button>
                </div>
                {duration === "hours" && (
                  <div className="field">
                    <label htmlFor="est-hours" className="!text-white">
                      Hours: <strong>{hours}</strong>
                    </label>
                    <input id="est-hours" type="range" min={1} max={8} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="accent-[var(--color-gold)] h-8" />
                  </div>
                )}
                <label className="check text-white/90">
                  <input type="checkbox" checked={nonprofit} onChange={(e) => setNonprofit(e.target.checked)} />
                  We’re a nonprofit or community group
                </label>
                <fieldset className="grid gap-2">
                  <legend className="text-sm font-semibold text-white/85 mb-1">Add-ons</legend>
                  {addOns.map((a) => (
                    <label key={a.id} className="check text-white/90">
                      <input type="checkbox" checked={extras.includes(a.id)} onChange={(e) => setExtras(e.target.checked ? [...extras, a.id] : extras.filter((x) => x !== a.id))} />
                      {`${a.label} · ${money(a.price)} ${a.unit}`}
                    </label>
                  ))}
                </fieldset>
                <div className="border-t border-white/20 pt-5" aria-live="polite">
                  <p className="text-sm text-white/75">Estimated total</p>
                  <p className="font-display text-5xl text-[var(--color-gold)]">{money(total)}</p>
                  <p className="text-sm text-white/70 mt-1">Estimate only, using sample rates. Staff confirm the final quote.</p>
                </div>
              </>
            ) : (
              <p className="text-white/85">Office suites are leased monthly. Send an inquiry and staff will quote suites that fit your team.</p>
            )}
          </div>

          <div id="inquiry" className="scroll-mt-28">
            {ref ? (
              <Success title="Inquiry received" refNo={ref} onReset={() => setRef(null)} resetLabel="Start another inquiry">
                <ol className="grid gap-2 mt-2">
                  <li>
                    <strong>1. Within 2 business days:</strong> staff confirm availability for {room.name}.
                  </li>
                  <li>
                    <strong>2. Then:</strong> you receive a quote and the rental agreement by email.
                  </li>
                  <li>
                    <strong>3. To confirm:</strong> sign the agreement and pay any deposit.
                  </li>
                </ol>
              </Success>
            ) : (
              <form onSubmit={send} noValidate className="card p-6 md:p-8 grid gap-5" aria-labelledby="inq-title">
                <div>
                  <h2 id="inq-title" className="display-md">
                    Send an inquiry
                  </h2>
                  <p className="text-[var(--color-ink-2)] mt-1">
                    {"For "}
                    <strong>{room.name}</strong>
                    {priced && (
                      <>
                        {" · estimate "}
                        <strong>{money(total)}</strong>
                      </>
                    )}
                    {". Required fields are marked."}
                  </p>
                </div>
                <ErrorSummary errors={errors} />
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field id="r-name" label="Your name" req value={v.name} onChange={(x) => setV({ ...v, name: x })} error={errors["r-name"]} auto="name" />
                  <Field id="r-org" label="Organization" value={v.org} onChange={(x) => setV({ ...v, org: x })} auto="organization" />
                  <Field id="r-email" label="Email" req type="email" value={v.email} onChange={(x) => setV({ ...v, email: x })} error={errors["r-email"]} auto="email" />
                  <Field id="r-phone" label="Phone" type="tel" value={v.phone} onChange={(x) => setV({ ...v, phone: x })} auto="tel" />
                  <Field id="r-people" label="Number of people" req type="number" value={v.people} onChange={(x) => setV({ ...v, people: x })} error={errors["r-people"]} />
                  <Field id="r-date" label={room.id === "office-suite" ? "Move-in date" : "Preferred date"} req type="date" value={v.date} onChange={(x) => setV({ ...v, date: x })} error={errors["r-date"]} />
                </div>
                {room.id !== "office-suite" && (
                  <div className="field">
                    <label htmlFor="r-time">Time of day</label>
                    <select id="r-time" className="select" value={v.time} onChange={(e) => setV({ ...v, time: e.target.value })}>
                      {["Morning", "Afternoon", "Evening", "Full day", "Recurring (weekly or monthly)"].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                )}
                <div className="field">
                  <label htmlFor="r-about">
                    Tell us about your event or program <span className="font-normal text-[var(--color-ink-3)]">(optional)</span>
                  </label>
                  <textarea id="r-about" className="textarea" value={v.about} onChange={(e) => setV({ ...v, about: e.target.value })} />
                </div>
                <button className="btn btn-primary justify-self-start">Send inquiry</button>
                <p className="text-sm text-[var(--color-ink-3)]">
                  Prefer paper? <a href="/rent-space/packet/" className="link inline-flex items-center gap-1"><FileDown size={14} aria-hidden="true" /> Download the rental packet</a>.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  req,
  type = "text",
  auto,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  req?: boolean;
  type?: string;
  auto?: string;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>
        {`${label} `}
        {req ? <span className="text-[var(--color-clay)]" aria-hidden="true">*</span> : <span className="font-normal text-[var(--color-ink-3)]">(optional)</span>}
      </label>
      <input
        id={id}
        type={type}
        className="input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-required={req}
        aria-describedby={error ? `${id}-err` : undefined}
        autoComplete={auto}
        min={type === "number" ? 1 : undefined}
      />
      {error && (
        <p id={`${id}-err`} className="error-text">
          {error}
        </p>
      )}
    </div>
  );
}

const stops = [
  { src: "/img/stairwell-group", alt: "Community members on the main staircase", title: "Main stairwell", body: "The heart of the building, and the place for group photos." },
  { src: "/img/classroom-group", alt: "A training classroom with whiteboards", title: "Training classrooms", body: "Bright rooms with whiteboards and flexible seating." },
  { src: "/img/boardroom-elders", alt: "A formal wood-paneled room with chandeliers", title: "Heritage Room", body: "Wood paneling and chandeliers, for formal gatherings." },
  { src: "/img/lounge-group", alt: "A lounge area with community members", title: "Lounges and common areas", body: "Space to gather between sessions." },
  { src: "/img/aerial-close", alt: "Aerial view of the building and neighborhood", title: "From above", body: "Six stories on South Jackson Street, minutes from downtown." },
];

export function VirtualTour() {
  const [i, setI] = useState(0);
  const s = stops[i];
  return (
    <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] items-start">
      <div className="relative rounded-[22px] overflow-hidden bg-[var(--color-forest)]" aria-roledescription="carousel" aria-label="Virtual tour">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={s.src} src={`${s.src}-1600.webp`} alt={s.alt} loading="lazy" decoding="async" className="w-full aspect-[16/10] object-cover reveal" />
        <div className="absolute inset-x-0 bottom-0 p-4 flex justify-between">
          <button type="button" onClick={() => setI((i - 1 + stops.length) % stops.length)} className="w-12 h-12 rounded-full bg-white/90 grid place-items-center hover:bg-white" aria-label="Previous stop">
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" onClick={() => setI((i + 1) % stops.length)} className="w-12 h-12 rounded-full bg-white/90 grid place-items-center hover:bg-white" aria-label="Next stop">
            <ChevronRight aria-hidden="true" />
          </button>
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-[var(--color-ink-3)]" aria-live="polite">
          {`Stop ${i + 1} of ${stops.length}`}
        </p>
        <h3 className="display-md mt-1">{s.title}</h3>
        <p className="text-[var(--color-ink-2)] mt-2">{s.body}</p>
        <ol className="mt-6 grid gap-2">
          {stops.map((st, n) => (
            <li key={st.title}>
              <button
                type="button"
                aria-current={n === i ? "step" : undefined}
                onClick={() => setI(n)}
                className="w-full text-left rounded-xl px-4 py-3 font-semibold border border-[var(--color-rule)] hover:bg-white aria-[current=step]:bg-[var(--color-forest)] aria-[current=step]:text-[var(--color-paper)]"
              >
                {`${n + 1}. ${st.title}`}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
