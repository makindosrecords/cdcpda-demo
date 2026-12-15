"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, FileText, X, Printer } from "lucide-react";
import { useStore } from "@/lib/store";
import { useNow, toDate, fmtDate, fmtDay, agendaPostDate } from "@/lib/dates";
import type { RecordDoc } from "@/data/records";
import { SampleTag } from "@/components/ui";

function openRecordDoc(id: string) {
  if (typeof window === "undefined") return;
  window.history.replaceState(null, "", `#doc-${id}`);
  window.dispatchEvent(new CustomEvent("cdcpda:open-doc", { detail: id }));
}

export function MeetingSchedule() {
  const { events, records } = useStore();
  const now = useNow();
  const meetings = events
    .filter((e) => e.category === "Public Board Meeting")
    .sort((a, b) => toDate(a.start).getTime() - toDate(b.start).getTime());
  return (
    <ol className="border-t border-[var(--color-rule)]">
      {meetings.map((m) => {
        const t = toDate(m.start).getTime();
        const past = t + 2 * 3600_000 < now;
        const agenda = records.find((r) => r.type === "Agenda" && r.date === m.start.slice(0, 10));
        return (
          <li id={m.id} key={m.id} className="scroll-mt-32 py-4 border-b border-[var(--color-rule)] grid sm:grid-cols-[1fr_auto] gap-2 items-center target:bg-[var(--color-gold-wash)] target:px-3 rounded">
            <div>
              <p className="font-semibold">{fmtDay(m.start)}</p>
              <p className="text-sm text-[var(--color-ink-3)]">6:00 to 8:00 PM · The McKinney Center</p>
            </div>
            <p className="text-sm">
              {agenda ? (
                <a
                  href={`#doc-${agenda.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    openRecordDoc(agenda.id);
                  }}
                  className="link"
                >
                  Agenda posted
                </a>
              ) : past ? (
                <span className="chip">Minutes pending approval</span>
              ) : (
                <span className="chip">{`Agenda posts ${agendaPostDate(m.start)}`}</span>
              )}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

const types = ["All", "Agenda", "Minutes", "Bylaws", "Policy", "RFP"] as const;

export function RecordsArchive() {
  const { records, track } = useStore();
  const [q, setQ] = useState("");
  const [type, setType] = useState<(typeof types)[number]>("All");
  const [year, setYear] = useState("All");
  const [doc, setDoc] = useState<RecordDoc | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("q");
    if (p) setQ(p);
    const openById = (id: string) => {
      const d = records.find((r) => r.id === id);
      if (d) setDoc(d);
    };
    const openFromHash = () => {
      const h = window.location.hash;
      if (h.startsWith("#doc-")) openById(h.slice(5));
    };
    const onCustom = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (id) openById(id);
    };
    const onDocLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const a = target?.closest<HTMLAnchorElement>('a[href*="#doc-"]');
      if (!a) return;
      try {
        const url = new URL(a.href, window.location.href);
        if (url.pathname.replace(/\/$/, "") === window.location.pathname.replace(/\/$/, "") && url.hash.startsWith("#doc-")) {
          e.preventDefault();
          openRecordDoc(url.hash.slice(5));
        }
      } catch {}
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    window.addEventListener("cdcpda:open-doc", onCustom);
    document.addEventListener("click", onDocLinkClick);
    return () => {
      window.removeEventListener("hashchange", openFromHash);
      window.removeEventListener("cdcpda:open-doc", onCustom);
      document.removeEventListener("click", onDocLinkClick);
    };
  }, [records]);

  useEffect(() => {
    if (doc) {
      dlg.current?.showModal();
      track("record_view", { record_id: doc.id });
    } else dlg.current?.close();
  }, [doc, track]);

  const years = ["All", ...Array.from(new Set(records.map((r) => r.date.slice(0, 4)))).sort().reverse()];
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return [...records]
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter(
        (r) =>
          (type === "All" || r.type === type) &&
          (year === "All" || r.date.startsWith(year)) &&
          (!s || `${r.title} ${r.summary} ${(r.body ?? []).join(" ")}`.toLowerCase().includes(s)),
      );
  }, [records, q, type, year]);

  return (
    <div className="grid gap-6">
      <div className="card p-5 md:p-6 grid gap-5">
        <div className="field">
          <label htmlFor="rec-q">Search titles and full text</label>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-ink-3)]" size={20} aria-hidden="true" />
            <input id="rec-q" type="search" className="input !pl-11" placeholder="Try “RFP”, “centennial” or “bylaws”" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <div className="flex flex-wrap gap-5 justify-between">
          <div role="group" aria-label="Document type" className="seg">
            {types.map((t) => (
              <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)}>
                {t}
              </button>
            ))}
          </div>
          <div className="field !flex items-center gap-3">
            <label htmlFor="rec-year" className="!text-sm">
              Year
            </label>
            <select id="rec-year" className="select !min-h-10 !py-1.5 !w-auto" value={year} onChange={(e) => setYear(e.target.value)}>
              {years.map((y) => (
                <option key={y}>{y}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <p aria-live="polite" className="font-semibold text-[var(--color-ink-2)]">
        {`${list.length} ${list.length === 1 ? "document" : "documents"}`}
      </p>
      <ul className="grid gap-3">
        {list.map((r) => (
          <li key={r.id}>
            <button type="button" onClick={() => openRecordDoc(r.id)} className="card w-full text-left p-5 md:p-6 grid sm:grid-cols-[auto_1fr_auto] gap-4 items-start hover:bg-white">
              <FileText className="text-[var(--color-green-ink)] mt-1" aria-hidden="true" />
              <span className="grid gap-1">
                <span className="font-display text-xl">{r.title}</span>
                <span className="text-[var(--color-ink-2)] text-[0.97rem]">{r.summary}</span>
              </span>
              <span className="flex sm:flex-col items-start sm:items-end gap-2">
                <span className="chip chip-green">{r.type}</span>
                <span className="text-sm text-[var(--color-ink-3)]">{r.type === "Bylaws" ? "2024" : fmtDate(r.date)}</span>
                {r.sample && <SampleTag>Sample text</SampleTag>}
              </span>
            </button>
          </li>
        ))}
        {!list.length && <li className="card p-8 text-center">No documents match. Try another word, or request the record below.</li>}
      </ul>

      <dialog
        ref={dlg}
        onClose={() => {
          setDoc(null);
          if (window.location.hash.startsWith("#doc-")) history.replaceState(null, "", window.location.pathname + window.location.search);
        }}
        className="m-auto w-[min(760px,94vw)] rounded-2xl p-0 backdrop:bg-black/60 bg-white"
        aria-labelledby="doc-title"
      >
        {doc && (
          <article className="p-7 md:p-10 grid gap-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow mb-2">
                  {doc.type} · {doc.type === "Bylaws" ? "2024" : fmtDate(doc.date)}
                </p>
                <h2 id="doc-title" className="display-md">
                  {doc.title}
                </h2>
              </div>
              <button type="button" onClick={() => setDoc(null)} className="w-11 h-11 rounded-full bg-[var(--color-paper-2)] grid place-items-center shrink-0" aria-label="Close document">
                <X aria-hidden="true" />
              </button>
            </div>
            {doc.sample && <SampleTag>Sample document</SampleTag>}
            {doc.body ? (
              <div className="grid gap-2 border-t border-[var(--color-rule)] pt-5">
                {doc.body.map((l) => (
                  <p key={l}>{l}</p>
                ))}
              </div>
            ) : (
              <p className="text-[var(--color-ink-2)] border-t border-[var(--color-rule)] pt-5">{doc.summary}</p>
            )}
            <div className="flex gap-3">
              <button type="button" onClick={() => window.print()} className="btn btn-ghost btn-sm">
                <Printer size={16} aria-hidden="true" /> Print
              </button>
            </div>
          </article>
        )}
      </dialog>
    </div>
  );
}
