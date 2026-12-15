"use client";

import { useEffect, useRef, useState } from "react";
import { timeline, type TimelineEntry } from "@/data/timeline";
import { useStore } from "@/lib/store";
import { EventRow, useEventSplit } from "@/components/EventBits";

const threads: ("All" | TimelineEntry["thread"])[] = ["All", "McKinney", "SOIC & SVI", "Central District", "CDCPDA"];
const color: Record<TimelineEntry["thread"], string> = {
  McKinney: "chip chip-gold",
  "SOIC & SVI": "chip chip-green",
  "Central District": "chip chip-clay",
  CDCPDA: "chip chip-dark",
};

export function Timeline() {
  const [t, setT] = useState<(typeof threads)[number]>("All");
  const { stories } = useStore();
  const alumni = stories.filter((s) => s.status === "published" && !s.sample);
  const list = timeline.filter((e) => t === "All" || e.thread === t);

  // Quiet scroll-linked progress line drawing itself downward
  const railRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1);
      return;
    }
    const update = () => {
      const el = railRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const raw = (viewH * 0.65 - rect.top) / Math.max(1, rect.height);
      setProgress(Math.max(0.06, Math.min(1, raw)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [list.length]);

  return (
    <>
      <div role="group" aria-label="Filter timeline" className="seg mb-10">
        {threads.map((x) => (
          <button key={x} type="button" aria-pressed={t === x} onClick={() => setT(x)}>
            {x === "All" ? "Everything" : x}
          </button>
        ))}
      </div>
      <ol ref={railRef} className="relative grid gap-0" aria-live="polite">
        {/* Track */}
        <span aria-hidden="true" className="absolute left-[88px] md:left-[140px] top-2 bottom-2 w-px bg-[var(--color-ink)]/15" />
        {/* Self-drawing gold/emerald progress line */}
        <span
          aria-hidden="true"
          className="absolute left-[87.5px] md:left-[139.5px] top-2 bottom-2 w-[2px] bg-[var(--color-green-ink)] origin-top transition-transform duration-150 ease-out"
          style={{ transform: `scaleY(${progress})` }}
        />

        {list.map((e) => (
          <li key={e.year + e.title} className="relative grid grid-cols-[88px_1fr] md:grid-cols-[140px_1fr] gap-6 md:gap-10 pb-12">
            <span className="font-display text-3xl md:text-5xl text-[var(--color-green-ink)] leading-none pt-1">{e.year}</span>
            <span aria-hidden="true" className="absolute left-[83px] md:left-[135px] top-3 w-[11px] h-[11px] rounded-full bg-[var(--color-gold)] ring-4 ring-[var(--color-paper-2)]" />
            <div className="pl-4 md:pl-2 max-w-2xl">
              <div className="flex flex-wrap gap-2 mb-2">
                <span className={color[e.thread]}>{e.thread}</span>
                {e.verify && <span className="sample-tag">Detail being verified</span>}
              </div>
              <h3 className="text-2xl md:text-[1.7rem]">{e.title}</h3>
              <p className="mt-2 text-[var(--color-ink-2)]">{e.body}</p>
              <p className="mt-2 text-sm text-[var(--color-ink-3)]">
                <span className="font-semibold">Source:</span> {e.source}
              </p>
            </div>
          </li>
        ))}
        {(t === "All" || t === "SOIC & SVI") &&
          alumni.map((s) => (
            <li key={s.id} className="relative grid grid-cols-[88px_1fr] md:grid-cols-[140px_1fr] gap-6 md:gap-10 pb-12">
              <span className="font-display text-3xl md:text-5xl text-[var(--color-green-ink)] leading-none pt-1">{s.decade}</span>
              <span aria-hidden="true" className="absolute left-[83px] md:left-[135px] top-3 w-[11px] h-[11px] rounded-full bg-[var(--color-green)] ring-4 ring-[var(--color-paper-2)]" />
              <div className="pl-4 md:pl-2 max-w-2xl">
                <span className="chip chip-green mb-2">Alumni voice · {s.program}</span>
                <blockquote className="font-display text-xl mt-2">“{s.text}”</blockquote>
                <p className="mt-2 text-sm text-[var(--color-ink-3)]">
                  {s.name}, {s.role}
                  {s.trade ? `, ${s.trade}` : ""}
                </p>
              </div>
            </li>
          ))}
      </ol>
    </>
  );
}

export function CentennialEvents() {
  const { upcoming, past } = useEventSplit();
  const list = [...upcoming, ...past].filter((e) => e.category === "Centennial");
  const upIds = new Set(upcoming.map((e) => e.id));
  return (
    <div className="border-t border-[var(--color-rule)]">
      {list.map((e) => (
        <EventRow key={e.id} e={e} past={!upIds.has(e.id)} />
      ))}
    </div>
  );
}
