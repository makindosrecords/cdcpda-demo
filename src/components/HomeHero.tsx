"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";

const FRAMES = [
  {
    src: "/img/aerial-trees-1600.webp",
    srcSet: "/img/aerial-trees-800.webp 800w, /img/aerial-trees-1600.webp 1600w",
    pos: "object-[50%_22%]",
    caption: "2120 S Jackson St in the trees",
    alt: "Aerial view of The McKinney Center for Community & Economic Development rising out of mature trees along South Jackson Street in Seattle’s Central District",
  },
  {
    src: "/img/stairwell-group-1600.webp",
    srcSet: "/img/stairwell-group-800.webp 800w, /img/stairwell-group-1600.webp 1600w",
    pos: "object-[50%_35%]",
    caption: "Community gathered on the main stairs",
    alt: "Central District community members and resident partners gathered together on the main stairs inside The McKinney Center for Community & Economic Development",
  },
  {
    src: "/img/classroom-group-1600.webp",
    srcSet: "/img/classroom-group-800.webp 800w, /img/classroom-group-1600.webp 1600w",
    pos: "object-[50%_30%]",
    caption: "Workforce training & classrooms inside",
    alt: "Young adults participating in a training workshop inside a bright classroom at The McKinney Center",
  },
];

/**
 * Full-bleed crossfading hero: Place → People → Purpose at full architectural scale.
 * Outgoing slides hold their zoomed scale while dissolving out (2.2s ease-in-out) so there is zero snap.
 */
export function HomeHero() {
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(false);
  const clearPrevTimer = useRef<number | null>(null);

  useEffect(() => {
    // Trigger initial slow Ken Burns drift on next paint
    const raf = requestAnimationFrame(() => setMounted(true));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }
    return () => cancelAnimationFrame(raf);
  }, []);

  const goTo = (next: number) => {
    if (next === index) return;
    setPrevIndex(index);
    setIndex(next);
    if (clearPrevTimer.current) window.clearTimeout(clearPrevTimer.current);
    // Only reset the outgoing frame's scale after its 2.2s fade-out has completely finished
    clearPrevTimer.current = window.setTimeout(() => {
      setPrevIndex(null);
    }, 2300);
  };

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((curr) => {
        const next = (curr + 1) % FRAMES.length;
        setPrevIndex(curr);
        if (clearPrevTimer.current) window.clearTimeout(clearPrevTimer.current);
        clearPrevTimer.current = window.setTimeout(() => setPrevIndex(null), 2300);
        return next;
      });
    }, 7000);
    return () => window.clearInterval(id);
  }, [paused]);

  useEffect(() => {
    return () => {
      if (clearPrevTimer.current) window.clearTimeout(clearPrevTimer.current);
    };
  }, []);

  return (
    <section
      aria-labelledby="hero-title"
      data-tour="hero"
      className="on-dark relative w-full h-[min(82vh,740px)] min-h-[500px] overflow-hidden bg-[var(--color-forest)] flex items-end"
    >
      {/* Seamless layered crossfade: incoming sits above outgoing and dissolves in over 2.2s */}
      {FRAMES.map((frame, i) => {
        const isActive = i === index;
        const isOutgoing = i === prevIndex;
        const keepZoomed = (isActive && mounted && !paused) || isOutgoing;

        return (
          <div
            key={frame.src}
            aria-hidden={!isActive}
            className={`absolute inset-0 will-change-[opacity] transition-opacity duration-[2200ms] ease-in-out ${
              isActive
                ? "opacity-100 z-[2]"
                : isOutgoing
                  ? "opacity-0 z-[1] pointer-events-none"
                  : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={frame.src}
              srcSet={frame.srcSet}
              sizes="100vw"
              alt={frame.alt}
              fetchPriority={i === 0 ? "high" : "auto"}
              decoding="async"
              className={`w-full h-full object-cover will-change-transform ${frame.pos} ${
                keepZoomed
                  ? "scale-[1.06] transition-transform duration-[9500ms] ease-out"
                  : "scale-100 transition-none"
              }`}
            />
          </div>
        );
      })}

      {/* Low scrim: preserves the upper sky and architecture while keeping text AAA legible */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[3] bg-gradient-to-t from-[#071c13]/95 via-[#071c13]/52 via-48% to-[#071c13]/15"
      />

      <div className="wrap relative z-10 pb-9 pt-24 md:pb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl">
          <p className="font-sans text-[0.78rem] font-bold tracking-[0.18em] uppercase text-[var(--color-gold)]">
            2120 S Jackson St · Seattle’s Central District
          </p>
          <h1
            id="hero-title"
            className="mt-3 text-[clamp(2.25rem,5vw,4.15rem)] leading-[1.03] text-white"
          >
            Six stories on Jackson Street,{" "}
            <span className="italic text-[var(--color-gold)]">owned by the Central District.</span>
          </h1>
          <p className="mt-4 text-[1.05rem] md:text-[1.16rem] leading-relaxed text-white/90 max-w-[60ch]">
            The Central District Community Preservation & Development Authority (CDCPDA) owns and stewards The McKinney Center for Community &
            Economic Development.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link href="/rent-space/" className="btn btn-gold">
              Rent space in the building <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/donate/" className="link inline-flex items-center gap-1.5 text-[0.98rem]">
              Give monthly <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Quiet frame switcher + WCAG 2.2.2 Pause/Play control */}
        <div className="flex items-center gap-3 self-start lg:self-end bg-[#071c13]/75 backdrop-blur-sm border border-white/15 rounded-full px-3.5 py-2 text-xs text-white/85">
          <span className="hidden sm:inline font-medium min-w-[14rem] text-right transition-opacity duration-500">
            {FRAMES[index].caption}
          </span>
          <div className="flex items-center gap-1.5" role="group" aria-label="Hero photograph switcher">
            {FRAMES.map((f, i) => (
              <button
                key={f.src}
                type="button"
                aria-label={`Show photo ${i + 1}: ${f.caption}`}
                aria-pressed={i === index}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${
                  i === index ? "w-6 bg-[var(--color-gold)]" : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume hero photo rotation" : "Pause hero photo rotation"}
            className="w-6 h-6 rounded-full grid place-items-center hover:bg-white/15 cursor-pointer"
          >
            {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </section>
  );
}
