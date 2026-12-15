"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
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
 * Full-bleed static/crossfading hero: Place → People → Purpose at full architectural scale,
 * with quiet Ken Burns motion and accessible Pause/Play controls (WCAG 2.1 AA 2.2.2).
 */
export function HomeHero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
      return;
    }
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % FRAMES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section
      aria-labelledby="hero-title"
      data-tour="hero"
      className="on-dark relative w-full h-[min(82vh,740px)] min-h-[500px] overflow-hidden bg-[var(--color-forest)] flex items-end"
    >
      {/* Crossfading full-bleed frames with subtle Ken Burns motion */}
      {FRAMES.map((frame, i) => {
        const active = i === index;
        return (
          <div
            key={frame.src}
            aria-hidden={!active}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
              active ? "opacity-100 z-0" : "opacity-0 z-0 pointer-events-none"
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
              className={`w-full h-full object-cover ${frame.pos} ${
                active && !paused ? "hero-kb" : ""
              }`}
            />
          </div>
        );
      })}

      {/* Low scrim: preserves the upper sky and architecture while keeping text AAA legible */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-gradient-to-t from-[#071c13]/95 via-[#071c13]/52 via-48% to-[#071c13]/15"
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
          <span className="hidden sm:inline font-medium">{FRAMES[index].caption}</span>
          <div className="flex items-center gap-1.5" role="group" aria-label="Hero photograph switcher">
            {FRAMES.map((f, i) => (
              <button
                key={f.src}
                type="button"
                aria-label={`Show photo ${i + 1}: ${f.caption}`}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all cursor-pointer ${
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
