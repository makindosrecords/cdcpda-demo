"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { StreetGridWatermark } from "./MotionAndGrid";

const FRAMES = [
  {
    src: "/img/blh-group-1600.webp",
    srcSet: "/img/blh-group-800.webp 800w, /img/blh-group-1600.webp 1600w",
    pos: "object-[50%_22%]",
    caption: "Neighbors and partners on the main stairs",
    alt: "Central District community members and partners gathered smiling on the main stairs inside The McKinney Center for Community & Economic Development",
  },
  {
    src: "/img/aerial-trees-1600.webp",
    srcSet: "/img/aerial-trees-800.webp 800w, /img/aerial-trees-1600.webp 1600w",
    pos: "object-[50%_30%]",
    caption: "2120 S Jackson St in the Central District trees",
    alt: "Aerial view of The McKinney Center for Community & Economic Development rising out of mature trees along South Jackson Street in Seattle’s Central District",
  },
  {
    src: "/img/classroom-group-1600.webp",
    srcSet: "/img/classroom-group-800.webp 800w, /img/classroom-group-1600.webp 1600w",
    pos: "object-[50%_20%]",
    caption: "Workforce training & classrooms inside",
    alt: "Young adults participating in a training workshop inside a bright classroom at The McKinney Center",
  },
];

/**
 * Edge-to-edge editorial split hero:
 * Left: deep forest typography & CTAs (zero text ever covers a face).
 * Right: full-height, unobstructed photography with smooth 2.2s crossfade & Ken Burns drift.
 */
export function HomeHero() {
  const [index, setIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(false);
  const clearPrevTimer = useRef<number | null>(null);

  useEffect(() => {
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
      className="on-dark relative bg-[var(--color-forest)] text-[var(--color-paper)] overflow-hidden"
    >
      <div className="grid lg:grid-cols-[0.95fr_1.05fr] min-h-[540px] lg:min-h-[600px] lg:max-h-[720px]">
        {/* Left: Clean editorial copy column (zero text over faces) */}
        <div className="relative flex items-center px-6 py-12 sm:px-10 md:py-16 lg:pl-[max(2.5rem,calc((100vw-1240px)/2+1.25rem))] lg:pr-12">
          <StreetGridWatermark dark align="left" />
          <div className="relative z-10 max-w-xl">
            <p className="font-sans text-[0.76rem] font-bold tracking-[0.18em] uppercase text-[var(--color-gold)]">
              2120 S Jackson St · Seattle’s Central District
            </p>
            <h1
              id="hero-title"
              aria-label="Six stories on Jackson Street, open to the Central District."
              className="mt-3 text-[clamp(2.2rem,4.1vw,3.65rem)] leading-[1.04] text-white"
            >
              {"Six stories on Jackson Street, "}
              <span className="italic text-[var(--color-gold)]">open to the Central District.</span>
            </h1>
            <p className="mt-5 text-[1.04rem] md:text-[1.12rem] leading-relaxed text-white/88 max-w-[52ch]">
              The Central District Community Preservation & Development Authority (CDCPDA) owns and stewards The McKinney Center for Community &
              Economic Development.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link href="/mckinney-center/#tour" className="btn btn-gold">
                Book a building tour <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/rent-space/" className="link inline-flex items-center gap-1.5 text-[0.98rem]">
                Find a room to rent <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Right: Unobstructed edge-to-edge photo stage */}
        <div className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-full overflow-hidden bg-[var(--color-forest-2)]">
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
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  alt={frame.alt}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  decoding="async"
                  className={`w-full h-full object-cover will-change-transform ${frame.pos} ${
                    keepZoomed
                      ? "scale-[1.05] transition-transform duration-[9500ms] ease-out"
                      : "scale-100 transition-none"
                  }`}
                />
              </div>
            );
          })}

          {/* Subtle bottom-right caption + WCAG 2.2.2 Pause/Play control */}
          <div className="absolute bottom-4 right-4 z-[4] flex items-center gap-3 bg-[var(--color-forest-deep)]/85 backdrop-blur-sm border border-white/15 rounded-full px-3.5 py-2 text-xs text-white/90">
            <span className="hidden sm:inline font-medium">{FRAMES[index].caption}</span>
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
      </div>
    </section>
  );
}
