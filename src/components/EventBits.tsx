"use client";

import Link from "next/link";
import { CalendarPlus, MapPin, Clock } from "lucide-react";
import { useStore } from "@/lib/store";
import { useNow, toDate, fmtMonth, fmtDayNum, fmtWeekday, fmtRange, fmtDay, relDays, icsFor } from "@/lib/dates";
import type { EventItem } from "@/data/events";

export function useEventSplit() {
  const { events } = useStore();
  const now = useNow();
  const sorted = [...events].sort((a, b) => toDate(a.start).getTime() - toDate(b.start).getTime());
  const endOf = (e: EventItem) => toDate(e.end ?? e.start).getTime() + (e.end ? 0 : 2 * 3600_000);
  const upcoming = sorted.filter((e) => endOf(e) >= now);
  const past = sorted.filter((e) => endOf(e) < now).reverse();
  return { upcoming, past, now };
}

const catChip: Record<EventItem["category"], string> = {
  Centennial: "chip chip-gold",
  "Public Board Meeting": "chip chip-dark",
  Community: "chip chip-green",
};

export function DateBlock({ iso, dark = false }: { iso: string; dark?: boolean }) {
  return (
    <div
      className={`shrink-0 w-[72px] rounded-xl text-center py-2 ${dark ? "bg-white/10 text-white" : "bg-[var(--color-paper-2)] text-[var(--color-ink)]"}`}
      aria-hidden="true"
    >
      <div className="text-xs font-bold uppercase tracking-wider opacity-80">{fmtMonth(iso)}</div>
      <div className="font-display text-3xl leading-none my-0.5">{fmtDayNum(iso)}</div>
      <div className="text-xs font-semibold opacity-80">{fmtWeekday(iso)}</div>
    </div>
  );
}

export function EventRow({ e, past = false }: { e: EventItem; past?: boolean }) {
  const { track } = useStore();
  return (
    <article className="flex gap-5 py-6 border-b border-[var(--color-rule)]">
      <DateBlock iso={e.start} />
      <div className="grid gap-2 min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className={catChip[e.category]}>{e.category}</span>
          {past && <span className="chip">Took place</span>}
        </div>
        <h3 className="text-xl md:text-2xl">{e.title}</h3>
        <p className="sr-only">{fmtDay(e.start)}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[0.95rem] text-[var(--color-ink-2)]">
          <li className="flex items-center gap-1.5">
            <Clock size={16} aria-hidden="true" /> {fmtRange(e.start, e.end)}
          </li>
          <li className="flex items-center gap-1.5">
            <MapPin size={16} aria-hidden="true" /> {e.venue}
          </li>
        </ul>
        <p className="text-[var(--color-ink-2)]">{e.summary}</p>
        {!past && (
          <div className="flex flex-wrap gap-3 mt-1">
            {e.category === "Public Board Meeting" ? (
              <Link href={`/meetings/#${e.id}`} className="btn btn-ghost btn-sm">
                Agenda & details
              </Link>
            ) : (
              <Link href={`/events/?rsvp=${e.id}#rsvp`} className="btn btn-primary btn-sm">
                RSVP
              </Link>
            )}
            <a
              href={icsFor(e)}
              download={`${e.id}.ics`}
              onClick={() => track("add_to_calendar", { event_id: e.id })}
              className="btn btn-ghost btn-sm"
            >
              <CalendarPlus size={16} aria-hidden="true" /> Add to calendar
            </a>
          </div>
        )}
      </div>
    </article>
  );
}

export function NextMeeting({ dark = false }: { dark?: boolean }) {
  const { records } = useStore();
  const { upcoming, now } = useEventSplit();
  const m = upcoming.find((e) => e.category === "Public Board Meeting");
  if (!m) return null;
  const agendaDoc = records.find((r) => r.type === "Agenda" && r.date === m.start.slice(0, 10));
  const agendaPosted = Boolean(agendaDoc);
  return (
    <div className="grid gap-1">
      <p className={`text-sm font-bold uppercase tracking-wider ${dark ? "text-[var(--color-gold)]" : "text-[var(--color-green-ink)]"}`}>
        Next public board meeting
      </p>
      <p className="font-display text-2xl leading-tight">
        {fmtDay(m.start)}
      </p>
      <p className={dark ? "text-white/80" : "text-[var(--color-ink-2)]"}>
        6:00 to 8:00 PM at The McKinney Center · <span className="font-semibold">{relDays(m.start, now)}</span>
      </p>
      <p className={`text-sm ${dark ? "text-white/70" : "text-[var(--color-ink-3)]"}`}>
        {agendaPosted ? "Agenda posted. " : "Agenda posts 48 hours before. "}
        <Link href={agendaDoc ? `/meetings/#doc-${agendaDoc.id}` : `/meetings/#${m.id}`} className="link">
          {agendaPosted ? "Read the agenda" : "Meeting details"}
        </Link>
      </p>
    </div>
  );
}
