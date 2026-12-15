"use client";

import Link from "next/link";
import { useStore } from "@/lib/store";
import { useNow, toDate, fmtDate, daysUntil } from "@/lib/dates";
import { solicitations } from "@/data/records";
import { EventRow, useEventSplit } from "@/components/EventBits";

export function HomeEvents() {
  const { upcoming } = useEventSplit();
  const next = upcoming.slice(0, 4);
  if (!next.length) return <p>No upcoming events are scheduled. Check back soon.</p>;
  return (
    <div className="grid lg:grid-cols-2 gap-x-12 border-t border-[var(--color-rule)]">
      {next.map((e) => (
        <EventRow key={e.id} e={e} />
      ))}
    </div>
  );
}

export function OpenRfp() {
  const now = useNow();
  const open = solicitations.filter((s) => s.status === "open" && toDate(s.due).getTime() > now);
  if (!open.length)
    return (
      <div className="grid gap-1">
        <p className="text-sm font-bold uppercase tracking-wider text-[var(--color-green-ink)]">Procurement</p>
        <p className="font-display text-2xl leading-tight">No open solicitations right now.</p>
        <Link href="/doing-business/#vendors" className="link text-sm mt-1">
          Get procurement alerts
        </Link>
      </div>
    );
  const s = open[0];
  const d = daysUntil(s.due, now);
  return (
    <div className="grid gap-1">
      <p className="text-sm font-bold uppercase tracking-wider text-[var(--color-green-ink)]">
        {`Open RFP · closes ${d <= 0 ? "today" : d === 1 ? "tomorrow" : `in ${d} days`}`}
      </p>
      <p className="font-display text-2xl leading-tight">{s.title}</p>
      <p className="text-[var(--color-ink-2)]">{`Proposals due ${fmtDate(s.due.slice(0, 10))}.`}</p>
      <Link href="/doing-business/#rfps" className="link text-sm mt-1">
        View solicitation
      </Link>
    </div>
  );
}

export function TenantCount() {
  const { tenants } = useStore();
  return <>{tenants.length}</>;
}
