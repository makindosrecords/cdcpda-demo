import Link from "next/link";
import { ArrowRight } from "lucide-react";

/**
 * Beat 1 — Place: Full-bleed static aerial of The McKinney Center in the Central District trees.
 * Lets the building hold its full scale, with headline, mission, and one primary CTA set low over a scrim.
 */
export function HomeHero() {
  return (
    <section
      aria-labelledby="hero-title"
      data-tour="hero"
      className="on-dark relative w-full h-[min(80vh,720px)] min-h-[500px] overflow-hidden bg-[var(--color-forest)] flex items-end"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/img/aerial-trees-1600.webp"
        srcSet="/img/aerial-trees-800.webp 800w, /img/aerial-trees-1600.webp 1600w"
        sizes="100vw"
        alt="Aerial view of The McKinney Center for Community & Economic Development rising out of mature trees along South Jackson Street in Seattle’s Central District"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-[50%_22%]"
      />

      {/* Low scrim: preserves the full sky and upper facade while guaranteeing crisp AA/AAA text contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#071c13]/95 via-[#071c13]/52 via-45% to-transparent"
      />

      <div className="wrap relative z-10 pb-10 pt-24 md:pb-14">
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
      </div>
    </section>
  );
}
