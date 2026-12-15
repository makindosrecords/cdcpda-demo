"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Inbox,
  CalendarDays,
  Building2,
  DoorOpen,
  FileText,
  MessageSquareQuote,
  Megaphone,
  BarChart3,
  RotateCcw,
  ExternalLink,
  Plus,
  Trash2,
  Check,
  X,
} from "lucide-react";
import { useStore, type Submission } from "@/lib/store";
import type { EventItem } from "@/data/events";
import type { RecordDoc } from "@/data/records";
import { fmtDate, fmtDay } from "@/lib/dates";

const tabs = [
  { id: "inbox", label: "Inbox", icon: Inbox },
  { id: "events", label: "Events", icon: CalendarDays },
  { id: "tenants", label: "Tenants", icon: Building2 },
  { id: "rooms", label: "Rooms & rates", icon: DoorOpen },
  { id: "records", label: "Records", icon: FileText },
  { id: "stories", label: "Alumni stories", icon: MessageSquareQuote },
  { id: "notice", label: "Site notice", icon: Megaphone },
  { id: "analytics", label: "Conversions", icon: BarChart3 },
] as const;
type Tab = (typeof tabs)[number]["id"];

export function Admin() {
  const store = useStore();
  const [tab, setTab] = useState<Tab>("inbox");
  const [saved, setSaved] = useState("");

  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.slice(1) as Tab;
      if (tabs.some((t) => t.id === h)) setTab(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const flash = (msg: string) => {
    setSaved(msg);
    setTimeout(() => setSaved(""), 2600);
  };
  const pending = store.stories.filter((s) => s.status === "pending").length;
  const newSubs = store.submissions.filter((s) => s.status === "New").length;

  return (
    <div className="bg-[#f3f1ec] min-h-[80vh]">
      <div className="wrap py-8">
        <div className="rounded-2xl bg-[var(--color-gold-wash)] border border-[var(--color-gold)]/50 p-4 mb-6 text-[0.95rem] flex flex-wrap gap-x-6 gap-y-2 items-center justify-between">
          <p>
            <strong>Staff CMS preview.</strong> In the proposal this is Payload, the CMS CDCPDA would own. Changes here save in your browser and
            show on the public pages straight away. Try editing an event, then open the{" "}
            <Link href="/events/" className="link">
              Events page
            </Link>
            .
          </p>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              store.reset();
              flash("Demo reset to original content");
            }}
          >
            <RotateCcw size={15} aria-hidden="true" /> Reset demo
          </button>
        </div>

        <div className="grid lg:grid-cols-[240px_1fr] gap-6 items-start">
          <nav aria-label="CMS collections" className="rounded-2xl bg-[var(--color-ink)] text-white p-3 lg:sticky lg:top-28">
            <p className="px-3 pt-2 pb-3 text-xs font-bold uppercase tracking-widest text-white/50">CDCPDA · Admin</p>
            <ul className="grid gap-1">
              {tabs.map(({ id, label, icon: Icon }) => (
                <li key={id}>
                  <button
                    type="button"
                    aria-current={tab === id ? "page" : undefined}
                    onClick={() => {
                      setTab(id);
                      history.replaceState(null, "", `#${id}`);
                    }}
                    className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-left font-semibold text-white/80 hover:bg-white/10 aria-[current=page]:bg-[var(--color-green)] aria-[current=page]:text-[var(--color-ink)]"
                  >
                    <Icon size={18} aria-hidden="true" />
                    <span className="flex-1">{label}</span>
                    {id === "stories" && pending > 0 && <span className="text-xs bg-[var(--color-gold)] text-[var(--color-ink)] rounded-full px-2 py-0.5">{pending}</span>}
                    {id === "inbox" && newSubs > 0 && <span className="text-xs bg-[var(--color-gold)] text-[var(--color-ink)] rounded-full px-2 py-0.5">{newSubs}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div data-tour="cms" className="rounded-2xl bg-white border border-[#e2ddd2] p-6 md:p-8 min-h-[520px]">
            <div aria-live="polite" className="h-0">
              {saved && (
                <p className="fixed bottom-6 right-6 z-50 rounded-xl bg-[var(--color-ink)] text-white px-5 py-3 font-semibold shadow-xl flex items-center gap-2">
                  <Check size={18} className="text-[var(--color-green)]" aria-hidden="true" /> {saved}
                </p>
              )}
            </div>
            {tab === "inbox" && <InboxPanel />}
            {tab === "events" && <EventsPanel flash={flash} />}
            {tab === "tenants" && <TenantsPanel flash={flash} />}
            {tab === "rooms" && <RoomsPanel flash={flash} />}
            {tab === "records" && <RecordsPanel flash={flash} />}
            {tab === "stories" && <StoriesPanel flash={flash} />}
            {tab === "notice" && <NoticePanel flash={flash} />}
            {tab === "analytics" && <AnalyticsPanel />}
          </div>
        </div>
      </div>
    </div>
  );
}

function Head({ title, desc, view }: { title: string; desc: string; view?: string }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4 mb-6 pb-5 border-b border-[#ece7dc]">
      <div>
        <h1 className="text-3xl">{title}</h1>
        <p className="text-[var(--color-ink-2)] mt-1">{desc}</p>
      </div>
      {view && (
        <Link href={view} className="btn btn-ghost btn-sm">
          View on site <ExternalLink size={15} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

function InboxPanel() {
  const { submissions, set } = useStore();
  const setStatus = (id: string, status: Submission["status"]) => set("submissions", submissions.map((s) => (s.id === id ? { ...s, status } : s)));
  return (
    <>
      <Head title="Inbox" desc="Every form on the site lands here with its reference number, routed by type. In production staff also get an email." />
      {submissions.length === 0 ? (
        <div className="rounded-xl bg-[#f7f5f0] p-8 text-center">
          <p className="font-display text-2xl">Nothing yet.</p>
          <p className="text-[var(--color-ink-2)] mt-1">
            Send a <Link href="/rent-space/#inquiry" className="link">rental inquiry</Link> or a{" "}
            <Link href="/doing-business/#records" className="link">records request</Link>, then come back.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[0.95rem]">
            <thead>
              <tr className="border-b border-[#ece7dc] text-sm text-[var(--color-ink-3)]">
                <th scope="col" className="py-2 pr-3">Reference</th>
                <th scope="col" className="py-2 pr-3">Type</th>
                <th scope="col" className="py-2 pr-3">From</th>
                <th scope="col" className="py-2 pr-3">Details</th>
                <th scope="col" className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((s) => (
                <tr key={s.id} className="border-b border-[#f0ece3] align-top">
                  <td className="py-3 pr-3 font-mono text-sm whitespace-nowrap">{s.id}</td>
                  <td className="py-3 pr-3 whitespace-nowrap">{s.kind}</td>
                  <td className="py-3 pr-3">
                    {s.name}
                    <span className="block text-sm text-[var(--color-ink-3)]">{s.email}</span>
                  </td>
                  <td className="py-3 pr-3 max-w-sm">{s.summary}</td>
                  <td className="py-3">
                    <label className="sr-only" htmlFor={`st-${s.id}`}>
                      Status for {s.id}
                    </label>
                    <select id={`st-${s.id}`} className="select !min-h-9 !py-1 !w-auto text-sm" value={s.status} onChange={(e) => setStatus(s.id, e.target.value as Submission["status"])}>
                      {["New", "In progress", "Closed"].map((o) => (
                        <option key={o}>{o}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

const blankEvent: EventItem = { id: "", title: "", start: "2027-02-06T13:00", end: "2027-02-06T15:00", venue: "The McKinney Center for Community & Economic Development", category: "Community", summary: "", registration: "rsvp" };

function EventsPanel({ flash }: { flash: (m: string) => void }) {
  const { events, set } = useStore();
  const [edit, setEdit] = useState<EventItem | null>(null);
  const [err, setErr] = useState("");
  const sorted = [...events].sort((a, b) => b.start.localeCompare(a.start));

  const save = () => {
    if (!edit) return;
    if (!edit.title.trim()) return setErr("Title is required.");
    if (edit.end && edit.end < edit.start) return setErr("The end time is before the start time. (The current site has this error on two board meetings; the CMS blocks it.)");
    setErr("");
    if (edit.id) set("events", events.map((e) => (e.id === edit.id ? edit : e)));
    else set("events", [...events, { ...edit, id: `ev-${Date.now()}` }]);
    setEdit(null);
    flash("Event saved and published");
  };

  if (edit)
    return (
      <>
        <Head title={edit.id ? "Edit event" : "New event"} desc="Structured fields keep dates valid and the calendar sorted." />
        <div className="grid gap-5 max-w-2xl">
          {err && <p role="alert" className="rounded-lg bg-[var(--color-clay-wash)] text-[var(--color-clay)] font-semibold p-3">{err}</p>}
          <div className="field">
            <label htmlFor="e-title">Title</label>
            <input id="e-title" className="input" value={edit.title} onChange={(e) => setEdit({ ...edit, title: e.target.value })} />
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="field">
              <label htmlFor="e-start">Starts</label>
              <input id="e-start" type="datetime-local" className="input" value={edit.start} onChange={(e) => setEdit({ ...edit, start: e.target.value })} />
            </div>
            <div className="field">
              <label htmlFor="e-end">Ends</label>
              <input id="e-end" type="datetime-local" className="input" value={edit.end ?? ""} onChange={(e) => setEdit({ ...edit, end: e.target.value || undefined })} />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            <div className="field">
              <label htmlFor="e-cat">Category</label>
              <select id="e-cat" className="select" value={edit.category} onChange={(e) => setEdit({ ...edit, category: e.target.value as EventItem["category"] })}>
                {["Community", "Centennial", "Public Board Meeting"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="e-venue">Venue</label>
              <input id="e-venue" className="input" value={edit.venue} onChange={(e) => setEdit({ ...edit, venue: e.target.value })} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="e-sum">Summary</label>
            <textarea id="e-sum" className="textarea !min-h-[100px]" value={edit.summary} onChange={(e) => setEdit({ ...edit, summary: e.target.value })} />
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={save} className="btn btn-green">
              Save & publish
            </button>
            <button type="button" onClick={() => setEdit(null)} className="btn btn-ghost">
              Cancel
            </button>
          </div>
        </div>
      </>
    );

  return (
    <>
      <Head title="Events" desc={`${events.length} events. Past events move to the archive on their own.`} view="/events/" />
      <button type="button" onClick={() => setEdit({ ...blankEvent })} className="btn btn-green btn-sm mb-5">
        <Plus size={16} aria-hidden="true" /> New event
      </button>
      <ul className="divide-y divide-[#f0ece3]">
        {sorted.map((e) => (
          <li key={e.id} className="py-3 flex items-center gap-4">
            <span className="flex-1">
              <span className="block font-semibold">{e.title}</span>
              <span className="block text-sm text-[var(--color-ink-3)]">
                {fmtDay(e.start)} · {e.category}
              </span>
            </span>
            <button type="button" onClick={() => setEdit(e)} className="btn btn-ghost btn-sm">
              Edit
            </button>
            <button
              type="button"
              onClick={() => {
                set("events", events.filter((x) => x.id !== e.id));
                flash("Event deleted");
              }}
              className="w-10 h-10 rounded-full hover:bg-[var(--color-clay-wash)] text-[var(--color-clay)] grid place-items-center"
              aria-label={`Delete ${e.title}`}
            >
              <Trash2 size={17} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function TenantsPanel({ flash }: { flash: (m: string) => void }) {
  const { tenants, set } = useStore();
  const [sel, setSel] = useState(tenants[0]?.id);
  const t = tenants.find((x) => x.id === sel) ?? tenants[0];
  const [draft, setDraft] = useState(t);
  useEffect(() => setDraft(t), [t]);
  if (!t) return null;
  return (
    <>
      <Head title="Tenants" desc="Tenant listings for the directory. Tenants send updates by form, and staff approve them here." view="/tenants/" />
      <div className="grid md:grid-cols-[260px_1fr] gap-6">
        <ul className="grid gap-1 content-start">
          {tenants.map((x) => (
            <li key={x.id}>
              <button type="button" aria-current={x.id === sel ? "true" : undefined} onClick={() => setSel(x.id)} className="w-full text-left rounded-lg px-3 py-2 hover:bg-[#f7f5f0] aria-[current=true]:bg-[var(--color-green-wash)] font-semibold text-[0.95rem]">
                {x.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="grid gap-4">
          <div className="field">
            <label htmlFor="tn-name">Name</label>
            <input id="tn-name" className="input" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="tn-suite">Suite</label>
            <input id="tn-suite" className="input" value={draft.suite} onChange={(e) => setDraft({ ...draft, suite: e.target.value })} />
          </div>
          <div className="field">
            <label htmlFor="tn-desc">Description</label>
            <textarea id="tn-desc" className="textarea" value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              className="btn btn-green"
              onClick={() => {
                set("tenants", tenants.map((x) => (x.id === draft.id ? draft : x)));
                flash("Tenant listing updated");
              }}
            >
              Save & publish
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                const n = { ...draft, id: `tn-${Date.now()}`, name: "New tenant", suite: "Suite", description: "Description" };
                set("tenants", [...tenants, n]);
                setSel(n.id);
              }}
            >
              <Plus size={16} aria-hidden="true" /> Add tenant
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function RoomsPanel({ flash }: { flash: (m: string) => void }) {
  const { rooms, set } = useStore();
  const [draft, setDraft] = useState(rooms);
  useEffect(() => setDraft(rooms), [rooms]);
  const upd = (id: string, k: "seated" | "hourly" | "daily" | "nonprofitHourly", val: string) =>
    setDraft(draft.map((r) => (r.id === id ? { ...r, [k]: val === "" ? null : Number(val) } : r)));
  return (
    <>
      <Head title="Rooms & rates" desc="Change a rate here and the Rent Space page, the cost estimator and the rental packet all update together." view="/rent-space/" />
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-sm text-[var(--color-ink-3)] border-b border-[#ece7dc]">
              <th scope="col" className="py-2 pr-3">Room</th>
              <th scope="col" className="py-2 pr-3">Seated</th>
              <th scope="col" className="py-2 pr-3">Hourly $</th>
              <th scope="col" className="py-2 pr-3">Day $</th>
              <th scope="col" className="py-2">Nonprofit $/hr</th>
            </tr>
          </thead>
          <tbody>
            {draft.map((r) => (
              <tr key={r.id} className="border-b border-[#f0ece3]">
                <th scope="row" className="py-2 pr-3 font-semibold">{r.name}</th>
                {(["seated", "hourly", "daily", "nonprofitHourly"] as const).map((k) => (
                  <td key={k} className="py-2 pr-3">
                    <input aria-label={`${r.name} ${k}`} inputMode="numeric" className="input !min-h-10 !py-1 w-24" value={r[k] ?? ""} onChange={(e) => upd(r.id, k, e.target.value.replace(/[^\d]/g, ""))} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button
        type="button"
        className="btn btn-green mt-6"
        onClick={() => {
          set("rooms", draft);
          flash("Rates published");
        }}
      >
        Save & publish
      </button>
    </>
  );
}

function RecordsPanel({ flash }: { flash: (m: string) => void }) {
  const { records, set } = useStore();
  const [d, setD] = useState<Omit<RecordDoc, "id">>({ title: "", type: "Agenda", date: "2027-01-20", summary: "", sample: false });
  const [fileName, setFileName] = useState("");
  return (
    <>
      <Head title="Records" desc="Upload agendas, minutes, policies and solicitations. They’re searchable on the site straight away." view="/meetings/#archive" />
      <form
        className="grid gap-4 max-w-2xl rounded-xl bg-[#f7f5f0] p-5 mb-8"
        onSubmit={(e) => {
          e.preventDefault();
          if (!d.title.trim()) return;
          set("records", [{ ...d, id: `doc-${Date.now()}`, summary: d.summary || (fileName ? `File: ${fileName}` : "") }, ...records]);
          setD({ ...d, title: "", summary: "" });
          setFileName("");
          flash("Document published to the archive");
        }}
      >
        <h2 className="text-xl">Add a document</h2>
        <div className="grid sm:grid-cols-[1fr_160px_170px] gap-4">
          <div className="field">
            <label htmlFor="d-title">Title</label>
            <input id="d-title" className="input" value={d.title} onChange={(e) => setD({ ...d, title: e.target.value })} placeholder="Agenda: January 2027 Public Board Meeting" />
          </div>
          <div className="field">
            <label htmlFor="d-type">Type</label>
            <select id="d-type" className="select" value={d.type} onChange={(e) => setD({ ...d, type: e.target.value as RecordDoc["type"] })}>
              {["Agenda", "Minutes", "Bylaws", "Policy", "Report", "RFP"].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="d-date">Date</label>
            <input id="d-date" type="date" className="input" value={d.date} onChange={(e) => setD({ ...d, date: e.target.value })} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="d-sum">Summary</label>
          <input id="d-sum" className="input" value={d.summary} onChange={(e) => setD({ ...d, summary: e.target.value })} />
        </div>
        <div className="field">
          <label htmlFor="d-file">File (PDF)</label>
          <input id="d-file" type="file" accept="application/pdf" className="input" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")} />
        </div>
        <button className="btn btn-green justify-self-start">
          <Plus size={16} aria-hidden="true" /> Publish document
        </button>
      </form>
      <ul className="divide-y divide-[#f0ece3]">
        {[...records].sort((a, b) => b.date.localeCompare(a.date)).map((r) => (
          <li key={r.id} className="py-3 flex items-center gap-4">
            <span className="flex-1">
              <span className="block font-semibold">{r.title}</span>
              <span className="block text-sm text-[var(--color-ink-3)]">
                {r.type} · {fmtDate(r.date)}
              </span>
            </span>
            <button
              type="button"
              onClick={() => set("records", records.filter((x) => x.id !== r.id))}
              className="w-10 h-10 rounded-full hover:bg-[var(--color-clay-wash)] text-[var(--color-clay)] grid place-items-center"
              aria-label={`Delete ${r.title}`}
            >
              <Trash2 size={17} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}

function StoriesPanel({ flash }: { flash: (m: string) => void }) {
  const { stories, set } = useStore();
  const pending = stories.filter((s) => s.status === "pending");
  const decide = (id: string, status: "published" | "declined") => {
    set("stories", stories.map((s) => (s.id === id ? { ...s, status } : s)));
    flash(status === "published" ? "Story approved and published" : "Story declined, and the submitter will be notified");
  };
  return (
    <>
      <Head title="Alumni stories" desc="Nothing publishes until a staff member approves it." view="/alumni/#wall" />
      <h2 className="text-xl mb-3">Waiting for review ({pending.length})</h2>
      {pending.length === 0 ? (
        <p className="rounded-xl bg-[#f7f5f0] p-6 text-[var(--color-ink-2)]">
          Queue is clear. <Link href="/alumni/#share" className="link">Submit a story</Link> to see the review flow.
        </p>
      ) : (
        <ul className="grid gap-4">
          {pending.map((s) => (
            <li key={s.id} className="rounded-xl border border-[#ece7dc] p-5 grid gap-3">
              <div className="flex flex-wrap gap-2 text-sm">
                <span className="chip chip-green">{s.program}</span>
                <span className="chip">{s.decade}</span>
                <span className="chip">{s.role}</span>
                <span className="chip chip-gold">Credit: {s.credit}</span>
              </div>
              <p className="font-display text-xl">“{s.text}”</p>
              <p className="text-sm text-[var(--color-ink-3)]">Shown as: {s.name}</p>
              <div className="flex gap-3">
                <button type="button" onClick={() => decide(s.id, "published")} className="btn btn-green btn-sm">
                  <Check size={16} aria-hidden="true" /> Approve & publish
                </button>
                <button type="button" onClick={() => decide(s.id, "declined")} className="btn btn-ghost btn-sm">
                  <X size={16} aria-hidden="true" /> Decline
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <h2 className="text-xl mt-10 mb-3">Published</h2>
      <ul className="divide-y divide-[#f0ece3]">
        {stories
          .filter((s) => s.status === "published")
          .map((s) => (
            <li key={s.id} className="py-3 text-[0.95rem]">
              <strong>{s.name}</strong> · {s.program} {s.decade} {s.sample && <span className="sample-tag ml-2">Sample</span>}
            </li>
          ))}
      </ul>
    </>
  );
}

function NoticePanel({ flash }: { flash: (m: string) => void }) {
  const { notice, set } = useStore();
  const [d, setD] = useState(notice);
  useEffect(() => setD(notice), [notice]);
  return (
    <>
      <Head title="Site notice" desc="A banner across the top of every page for closures, weather and urgent news." />
      <div className="grid gap-4 max-w-2xl">
        <label className="check">
          <input type="checkbox" checked={d.on} onChange={(e) => setD({ ...d, on: e.target.checked })} />
          Show the notice on every page
        </label>
        <div className="field">
          <label htmlFor="n-text">Notice text</label>
          <textarea id="n-text" className="textarea !min-h-[90px]" value={d.text} onChange={(e) => setD({ ...d, text: e.target.value })} />
        </div>
        <button
          type="button"
          className="btn btn-green justify-self-start"
          onClick={() => {
            set("notice", d);
            flash(d.on ? "Notice is live on every page" : "Notice hidden");
          }}
        >
          Save & publish
        </button>
      </div>
    </>
  );
}

const goals = [
  ["donate_start", "Donation started"],
  ["donate_handoff", "Sent to Classy / SPF"],
  ["rental_inquiry", "Rental inquiries"],
  ["packet_download", "Rental packet downloads"],
  ["newsletter_signup", "Newsletter signups"],
  ["event_registration", "Event registrations"],
  ["story_submit", "Alumni stories"],
  ["records_request", "Records requests"],
];

function AnalyticsPanel() {
  const { analytics } = useStore();
  const count = (n: string) => analytics.filter((a) => a.name === n).length;
  return (
    <>
      <Head title="Conversions" desc="The key actions the RFP asks to track. In production these go to Google Analytics 4 as conversion events; here they’re counted in your browser." />
      <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {goals.map(([k, l]) => (
          <li key={k} className="rounded-xl bg-[#f7f5f0] p-4">
            <p className="text-sm text-[var(--color-ink-3)]">{l}</p>
            <p className="font-display text-4xl mt-1">{count(k)}</p>
            <p className="font-mono text-xs text-[var(--color-ink-3)] mt-1">{k}</p>
          </li>
        ))}
      </ul>
      <h2 className="text-xl mb-3">Event log</h2>
      {analytics.length === 0 ? (
        <p className="text-[var(--color-ink-2)]">No events yet. Use the site, then return here.</p>
      ) : (
        <ol className="font-mono text-sm divide-y divide-[#f0ece3]">
          {analytics.slice(0, 40).map((a, i) => (
            <li key={i} className="py-2 flex gap-4">
              <span className="text-[var(--color-ink-3)] shrink-0">{new Date(a.at).toLocaleTimeString()}</span>
              <span className="font-bold">{a.name}</span>
              <span className="text-[var(--color-ink-2)] truncate">{a.params ? JSON.stringify(a.params) : ""}</span>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
