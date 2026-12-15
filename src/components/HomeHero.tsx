import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { mckinneyQuotes } from "@/data/timeline";

/**
 * First-screen hero: Central District people, landmark building, full organization naming,
 * headline, and primary CTAs all visible above the fold on first paint.
 */
export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="grain border-b border-[var(--color-rule)] bg-[var(--color-paper)]">
      <div className="wrap py-8 md:py-12 grid gap-8 lg:grid-cols-[1.08fr_0.92fr] items-center">
        {/* Exhibit wall-label placard (immediate paint, no opacity fade-in) */}
        <div data-tour="hero" className="relative bg-[#fbf8f1] p-6 sm:p-8 md:p-10 border border-[var(--color-rule)] shadow-[0_24px_50px_-28px_rgba(12,51,36,0.45)] before:content-[''] before:absolute before:inset-2.5 before:pointer-events-none before:border before:border-[var(--color-rule)] after:content-[''] after:absolute after:left-0 after:top-0 after:bottom-0 after:w-1.5 after:bg-[var(--color-green)]">
          <p className="font-sans text-[0.76rem] font-bold tracking-[0.18em] uppercase text-[var(--color-ink-3)] flex flex-wrap gap-x-3 gap-y-1">
            <span>2120 S Jackson St</span>
            <span aria-hidden="true" className="hidden sm:inline text-[var(--color-gold-ink)]">◆</span>
            <span>Seattle’s Central District</span>
          </p>
          <h1 id="hero-title" className="mt-3 text-[clamp(2.1rem,4.1vw,3.55rem)] leading-[1.04]">
            Six stories on Jackson Street, <span className="italic text-[var(--color-green-ink)]">owned by the Central District.</span>
          </h1>
          <p className="mt-4 text-[1.03rem] md:text-[1.08rem] leading-relaxed text-[var(--color-ink-2)] max-w-[58ch]">
            The Central District Community Preservation & Development Authority (CDCPDA) owns and stewards The McKinney Center for Community &
            Economic Development—a permanent home for job training, local organizations and community gatherings since 1974.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/rent-space/" className="btn btn-primary">
              Rent space in the building <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/donate/" className="btn btn-gold">
              Give monthly
            </Link>
            <Link href="/mckinney-center/#tour" className="link inline-flex items-center gap-1.5 text-[0.95rem]">
              Book a tour <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <figure className="mt-6 flex gap-3.5 items-center border-t border-[var(--color-rule)] pt-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/rev-mckinney-800.webp"
              alt=""
              width={48}
              height={48}
              className="archival w-12 h-12 rounded-full object-cover shrink-0 ring-2 ring-[var(--color-gold)]/60"
            />
            <div>
              <blockquote className="font-display italic text-[1.05rem] md:text-[1.15rem] leading-snug text-[var(--color-ink)]">
                “{mckinneyQuotes[0].text}”
              </blockquote>
              <figcaption className="mt-0.5 text-xs text-[var(--color-ink-3)]">
                Rev. Dr. Samuel Berry McKinney, who co-founded SOIC in 1966
              </figcaption>
            </div>
          </figure>
        </div>

        {/* Right visual stack: People first + landmark building + Centennial seal */}
        <div className="relative">
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-12 relative overflow-hidden rounded-[22px] bg-[var(--color-forest)] aspect-[16/10] shadow-[var(--shadow-card)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/stairwell-group-1600.webp"
                srcSet="/img/stairwell-group-800.webp 800w, /img/stairwell-group-1600.webp 1600w"
                sizes="(min-width: 1024px) 45vw, 100vw"
                alt="Central District community members and resident partners gathered together on the main stairs inside The McKinney Center for Community & Economic Development"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="col-span-7 relative overflow-hidden rounded-[18px] bg-[var(--color-forest)] aspect-[16/10] shadow-[var(--shadow-card)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/building-facade-800.webp"
                alt="The six-story facade of The McKinney Center for Community & Economic Development on South Jackson Street"
                decoding="async"
                className="w-full h-full object-cover object-[50%_20%]"
              />
            </div>

            <div className="col-span-5 rounded-[18px] bg-[var(--color-forest)] text-[var(--color-paper)] p-4 flex flex-col justify-between">
              <span className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.14em] text-[var(--color-gold)]">
                Community-owned
              </span>
              <div>
                <p className="font-display text-2xl sm:text-3xl leading-none text-white">111,000</p>
                <p className="text-xs text-white/80 mt-1">sq ft · 6 floors at 2120 S Jackson St</p>
              </div>
            </div>
          </div>

          {/* Centennial seal */}
          <Link
            href="/centennial/"
            className="group absolute -right-2 -top-4 sm:right-3 sm:-top-5 w-[96px] h-[96px] md:w-[118px] md:h-[118px]"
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
      </div>
    </section>
  );
}
