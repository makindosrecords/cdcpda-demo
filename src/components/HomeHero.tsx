import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { mckinneyQuotes } from "@/data/timeline";

/**
 * The building is the hero, shown the way CDCPDA shows it: undimmed, full width.
 * The words sit on a paper "wall label" that overlaps the photo, like an exhibit placard.
 */
export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="relative h-[52vh] min-h-[340px] md:h-[64vh] md:min-h-[520px] md:max-h-[760px] overflow-hidden bg-[var(--color-forest)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/building-facade-1600.webp"
          srcSet="/img/building-facade-800.webp 800w, /img/building-facade-1600.webp 1600w"
          sizes="100vw"
          alt="The McKinney Center for Community & Economic Development: a six-story building with a green and silver facade, rising out of mature trees on South Jackson Street"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-[50%_18%] hero-zoom"
        />

        {/* Centennial seal */}
        <Link
          href="/centennial/"
          className="group absolute right-4 top-4 md:right-[max(2rem,calc((100vw-1240px)/2))] md:top-10 w-[108px] h-[108px] md:w-[148px] md:h-[148px]"
        >
        <span className="sr-only">McKinney Centennial 1926 to 2026, visit the exhibit</span>
          <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)]" aria-hidden="true">
            <defs>
              <path id="seal-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
            </defs>
            <circle cx="100" cy="100" r="98" fill="var(--color-forest)" />
            <circle cx="100" cy="100" r="90" fill="none" stroke="var(--color-gold)" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="56" fill="none" stroke="var(--color-gold)" strokeWidth="1" opacity="0.6" />
            <g className="seal-spin">
              <text fill="var(--color-gold)" fontSize="14" fontWeight="700" style={{ fontFamily: "var(--font-sans)" }}>
                <textPath href="#seal-ring" textLength="452" lengthAdjust="spacing">
                  McKINNEY CENTENNIAL · VISIT THE EXHIBIT ·
                </textPath>
              </text>
            </g>
            <text x="100" y="96" textAnchor="middle" fill="var(--color-paper)" fontSize="30" style={{ fontFamily: "var(--font-display)" }}>
              1926
            </text>
            <line x1="82" y1="106" x2="118" y2="106" stroke="var(--color-gold)" strokeWidth="1.5" />
            <text x="100" y="134" textAnchor="middle" fill="var(--color-paper)" fontSize="30" style={{ fontFamily: "var(--font-display)" }}>
              2026
            </text>
          </svg>
        </Link>
      </div>

      {/* Wall label */}
      <div className="wrap relative z-10 -mt-14 md:-mt-48">
        <div className="grid lg:grid-cols-[minmax(0,740px)_1fr] gap-8 items-end">
          <div data-tour="hero" className="hero-label relative bg-[#fbf8f1] p-7 md:p-12 shadow-[0_30px_60px_-30px_rgba(12,51,36,0.55)]">
            <p className="font-sans text-[0.78rem] font-bold tracking-[0.18em] uppercase text-[var(--color-ink-3)] flex flex-wrap gap-x-3 gap-y-1">
              <span>2120 S Jackson St</span>
              <span aria-hidden="true" className="hidden sm:inline text-[var(--color-gold-ink)]">◆</span>
              <span>Seattle’s Central District</span>
            </p>
            <h1 id="hero-title" className="mt-4 text-[clamp(2.3rem,5.2vw,4.4rem)] leading-[1.02]">
              Six stories on Jackson Street, <span className="italic text-[var(--color-green-ink)]">owned by the Central District.</span>
            </h1>
            <p className="mt-5 text-[1.08rem] md:text-[1.15rem] leading-relaxed text-[var(--color-ink-2)] max-w-[60ch]">
              The Central District Community Preservation & Development Authority (CDCPDA) owns and stewards The McKinney Center for Community &
              Economic Development: a home for training, local organizations and community gatherings since 1974.
            </p>

            <figure className="mt-7 flex gap-4 items-start border-t border-[var(--color-rule)] pt-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/rev-mckinney-800.webp"
                alt=""
                width={56}
                height={56}
                className="archival w-14 h-14 rounded-full object-cover shrink-0 ring-2 ring-[var(--color-gold)]/60"
              />
              <div>
                <blockquote className="font-display italic text-[1.15rem] md:text-[1.3rem] leading-snug text-[var(--color-ink)]">
                  “{mckinneyQuotes[0].text}”
                </blockquote>
                <figcaption className="mt-1.5 text-sm text-[var(--color-ink-3)]">
                  Rev. Dr. Samuel Berry McKinney, who co-founded SOIC in 1966
                </figcaption>
              </div>
            </figure>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link href="/rent-space/" className="btn btn-primary">
                Rent space in the building <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/donate/" className="link inline-flex items-center gap-1.5">
                Give monthly <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/mckinney-center/#tour" className="link inline-flex items-center gap-1.5">
                Book a building tour <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <p className="hidden lg:block text-sm text-[var(--color-ink-3)] max-w-[30ch] pb-2 border-l-2 border-[var(--color-gold)] pl-4">
            The McKinney Center for Community & Economic Development on South Jackson Street: six stories and 111,000 square feet, owned outright by the CDCPDA.
          </p>
        </div>
      </div>
    </section>
  );
}
