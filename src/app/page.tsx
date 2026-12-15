import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Photo, SectionHead } from "@/components/ui";
import { HomeHero } from "@/components/HomeHero";
import { NextMeeting } from "@/components/EventBits";
import { CountUp } from "@/components/MotionAndGrid";
import { SafeMap } from "@/components/SafeMap";
import { HomeEvents, OpenRfp, TenantCount } from "./home-client";
import { site } from "@/data/site";
import { mckinneyQuotes, LW } from "@/data/timeline";

const doors = [
  {
    photo: "/img/gala",
    alt: "Community members celebrating at a CDCPDA gathering",
    tag: "Giving",
    title: "Give",
    body: "Start a monthly gift or give once. We explain every step before you leave our site.",
    cta: "Ways to give",
    href: "/donate/",
  },
  {
    photo: "/img/boardroom-elders",
    alt: "Community elders gathered in a wood-paneled room at The McKinney Center",
    tag: "Spaces",
    title: "Rent space",
    body: "Rooms for 8 to 220 people, with capacities and rates listed and an inquiry form that takes two minutes.",
    cta: "Find a room",
    href: "/rent-space/",
  },
  {
    photo: "/img/aerial-green",
    alt: "The McKinney Center for Community & Economic Development in the Central District",
    tag: "Public Authority",
    title: "Find public records",
    body: "Submit a public records request under RCW 42.56, browse open RFPs, or search board agendas and minutes.",
    cta: "Public records & RFPs",
    href: "/doing-business/#records",
  },
  {
    photo: "/img/interview",
    alt: "An oral history conversation recorded in front of historic photographs",
    tag: "Centennial Archive",
    title: "Share an SOIC / SVI story",
    body: "Trained here, taught here, or grew up nearby? Add your story to the centennial archive.",
    cta: "Share your story",
    href: "/alumni/",
  },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      {/* BEAT 2 — PEOPLE */}
      <section aria-labelledby="people-title" className="wrap pt-14 pb-10 md:pt-20 md:pb-12">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div className="overflow-hidden rounded-[22px] shadow-[var(--shadow-card)]">
            <Photo
              src="/img/community-outdoor"
              alt="CDCPDA staff and Central District partners smiling together at a neighborhood community event"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
          <div>
            <p className="eyebrow mb-3">A community-owned civic anchor</p>
            <h2 id="people-title" className="display-md" aria-label="Built for training, local leadership and belonging.">
              {"Built for training, local leadership "}
              <span className="italic text-[var(--color-gold-ink)]">and belonging.</span>
            </h2>
            <p className="lede mt-4">
              Since 1974, generations of Central District residents have walked these stairs for vocational training, small-business support
              and neighborhood gatherings. Today, eight resident organizations call the building home.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              <Link href="/about/staff-board/" className="link inline-flex items-center gap-1.5">
                Meet our staff &amp; board <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/tenants/" className="link inline-flex items-center gap-1.5">
                Resident organizations <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BEAT 3 — ACTION DOORS */}
      <section aria-labelledby="doors-title" data-tour="doors" className="relative mt-4 md:mt-6">
        <div className="wrap">
          <h2 id="doors-title" className="sr-only">
            What brings you here
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {doors.map((d) => (
              <li key={d.title}>
                <Link
                  href={d.href}
                  className="group card overflow-hidden h-full flex flex-col transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-22px_rgba(20,32,26,0.55)]"
                >
                  <span className="block overflow-hidden aspect-[16/10] bg-[var(--color-forest)]">
                    <Photo
                      src={d.photo}
                      alt={d.alt}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </span>
                  <div className="p-5 flex-1 flex flex-col gap-2">
                    <span className="font-sans text-[0.7rem] font-bold uppercase tracking-[0.16em] text-[var(--color-green-ink)]">
                      {d.tag}
                    </span>
                    <h3 className="text-2xl">{d.title}</h3>
                    <p className="text-[var(--color-ink-2)] text-[0.95rem] flex-1">{d.body}</p>
                    <span className="mt-2 font-bold text-[var(--color-green-ink)] inline-flex items-center gap-1.5">
                      {d.cta} <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CIVIC STRIP */}
      <section aria-label="This week at the CDCPDA" className="wrap mt-12 mb-16">
        <div className="grid md:grid-cols-3 gap-px bg-[var(--color-rule)] rounded-2xl overflow-hidden border border-[var(--color-rule)]">
          <div className="bg-[var(--color-paper)] p-6">
            <NextMeeting />
          </div>
          <div className="bg-[var(--color-paper)] p-6">
            <OpenRfp />
          </div>
          <div className="bg-[var(--color-paper)] p-6 grid gap-1 content-start">
            <p className="text-sm font-bold uppercase tracking-wider text-[var(--color-green-ink)]">Public records</p>
            <p className="font-display text-2xl leading-tight">Ask for any record.</p>
            <p className="text-[var(--color-ink-2)]">
              Under the Public Records Act (RCW 42.56) we respond within five business days. Your request gets a tracking number.
            </p>
            <Link href="/doing-business/#records" className="link text-sm mt-1">
              Request records
            </Link>
          </div>
        </div>
      </section>

      {/* RHYTHM BREAK #1 — FULL-BLEED DISPLAY QUOTE INTERLUDE */}
      <section
        aria-label="Rev. Dr. Samuel Berry McKinney on 23rd and Jackson"
        className="on-dark relative overflow-hidden bg-[var(--color-forest)] text-[var(--color-paper)] py-20 md:py-28"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/img/aerial-close-1600.webp"
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[var(--color-forest-deep)]/92 via-[var(--color-forest)]/84 to-[var(--color-forest-deep)]/88"
        />
        <div className="wrap relative z-10 max-w-4xl">
          <p className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-[var(--color-gold)] mb-5">
            23rd &amp; Jackson · Founded 1966
          </p>
          <blockquote className="font-display text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.12] text-white">
            {"“We were able to, for 20 years, train people, and build a facility at "}
            <span className="italic text-[var(--color-gold)]">23rd and Jackson.</span>”
          </blockquote>
          <p className="mt-6 text-sm md:text-base text-white/75">
            {`— Rev. Dr. Samuel Berry McKinney, co-founder of Seattle OIC, quoted in ${LW}`}
          </p>
        </div>
      </section>

      {/* BUILDING + OVERSIZED COUNT-UP NUMERALS */}
      <section aria-labelledby="bldg-title" className="wrap py-20 md:py-24">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="grid grid-cols-6 grid-rows-6 gap-3 h-[440px] md:h-[520px]">
            <Photo
              src="/img/building-facade"
              alt="The green and silver facade of The McKinney Center for Community & Economic Development on South Jackson Street"
              className="col-span-4 row-span-4 w-full h-full object-cover rounded-2xl"
            />
            <Photo
              src="/img/aerial-skyline"
              alt="Aerial view of the Central District and The McKinney Center looking toward downtown Seattle"
              className="col-span-2 row-span-3 w-full h-full object-cover rounded-2xl"
            />
            <Photo
              src="/img/stair-team"
              alt="CDCPDA leaders and partners standing together on the staircase at The McKinney Center"
              className="col-span-2 row-span-3 w-full h-full object-cover rounded-2xl"
            />
            <div className="col-span-4 row-span-2 rounded-2xl bg-[var(--color-gold-wash)] p-5 flex items-center gap-4 border border-[var(--color-gold)]/40">
              {/* Bespoke 6-story McKinney Center architectural elevation mark */}
              <svg aria-hidden="true" viewBox="0 0 36 44" fill="none" className="w-9 h-11 shrink-0 text-[var(--color-gold-ink)]">
                <rect x="4" y="4" width="28" height="36" rx="2" stroke="currentColor" strokeWidth="1.5" />
                <line x1="8" y1="10" x2="28" y2="10" stroke="currentColor" strokeWidth="1.2" />
                <line x1="8" y1="15" x2="28" y2="15" stroke="currentColor" strokeWidth="1.2" />
                <line x1="8" y1="20" x2="28" y2="20" stroke="currentColor" strokeWidth="1.2" />
                <line x1="8" y1="25" x2="28" y2="25" stroke="currentColor" strokeWidth="1.2" />
                <line x1="8" y1="30" x2="28" y2="30" stroke="currentColor" strokeWidth="1.2" />
                <line x1="2" y1="40" x2="34" y2="40" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              <p className="text-[var(--color-ink)] font-semibold leading-snug">
                The CDCPDA owns the building outright—a permanent home for Central District organizations.
              </p>
            </div>
          </div>
          <div>
            <p className="eyebrow mb-4">The McKinney Center for Community & Economic Development</p>
            <h2 id="bldg-title" className="display-lg" aria-label="Six stories of classrooms, offices and gathering space.">
              {"Six stories of classrooms, offices "}
              <span className="italic text-[var(--color-gold-ink)]">and gathering space.</span>
            </h2>
            <p className="lede mt-5">
              {`Used for vocational training since ${site.facts.trainingSince}, the building now houses training, business incubation, community programs and resident nonprofits, with rooms anyone can book.`}
            </p>
            <dl className="mt-10 grid grid-cols-[1.5fr_0.65fr_0.85fr] gap-4 sm:gap-6 border-t border-[var(--color-rule)] pt-8">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-3)]">Square feet</dt>
                <dd className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none whitespace-nowrap text-[var(--color-green-ink)] mt-2">
                  <CountUp to={111000} />
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-3)]">Stories</dt>
                <dd className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none whitespace-nowrap text-[var(--color-green-ink)] mt-2">
                  <CountUp to={6} duration={700} />
                </dd>
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink-3)]">Resident orgs</dt>
                <dd className="font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-none whitespace-nowrap text-[var(--color-green-ink)] mt-2">
                  <TenantCount />
                </dd>
              </div>
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/tenants/" className="btn btn-primary">
                Tenant directory <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/mckinney-center/" className="btn btn-ghost">
                About the building
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CENTENNIAL */}
      <section aria-labelledby="cent-title" className="on-dark bg-[var(--color-forest)] text-[var(--color-paper)] overflow-hidden">
        <div className="wrap py-20 md:py-28 grid gap-14 lg:grid-cols-[0.9fr_1.1fr] items-center">
          <figure className="max-w-md">
            <div className="relative">
              <div className="absolute inset-0 border border-[var(--color-gold)]/50 rounded-[24px] translate-x-3 translate-y-3" aria-hidden="true" />
              <Photo
                src="/img/rev-mckinney"
                alt="Archival portrait of the Rev. Dr. Samuel Berry McKinney in a suit and glasses"
                archival
                className="relative w-full aspect-square object-cover rounded-[22px]"
              />
            </div>
            <figcaption className="mt-7 text-sm text-white/75 leading-relaxed">
              The Rev. Dr. Samuel Berry McKinney, pastor of Mount Zion Baptist Church from 1958.
            </figcaption>
          </figure>
          <div>
            <p className="eyebrow mb-4">The McKinney Centennial · 1926 to 2026</p>
            <h2 id="cent-title" className="display-lg" aria-label="A hundred years since the man who turned a church basement into a training center.">
              {"A hundred years since the man who turned a church basement "}
              <span className="italic text-[var(--color-gold)]">into a training center.</span>
            </h2>
            <blockquote className="mt-8 border-l-4 border-[var(--color-gold)] pl-6">
              <p className="font-display text-2xl md:text-3xl leading-snug italic">{`“${mckinneyQuotes[1].text}”`}</p>
              <footer className="mt-3 text-sm text-white/70">
                {`Rev. Dr. Samuel B. McKinney${
                  mckinneyQuotes[1].context
                    ? `, ${mckinneyQuotes[1].context.charAt(0).toLowerCase() + mckinneyQuotes[1].context.slice(1)}`
                    : ""
                }, quoted in ${LW}`}
              </footer>
            </blockquote>
            <ol className="mt-10 grid grid-cols-3 gap-px bg-white/15 rounded-xl overflow-hidden text-center" aria-label="Key years">
              {[
                ["1958", "Mount Zion"],
                ["1966", "SOIC founded"],
                ["2019", "CDCPDA chartered"],
              ].map(([y, t]) => (
                <li key={y} className="bg-[var(--color-forest)] py-5">
                  <span className="block font-display text-4xl md:text-5xl text-[var(--color-gold)]">{y}</span>
                  <span className="block text-sm text-white/80 mt-1">{t}</span>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/centennial/" className="btn btn-gold">
                Explore the Centennial Exhibit <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link href="/alumni/" className="btn btn-ghost">
                Share an SOIC / SVI story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section aria-labelledby="ev-title" className="bg-[var(--color-paper-2)] py-20 md:py-24">
        <div className="wrap">
          <SectionHead
            id="ev-title"
            eyebrow="Coming up"
            title={
              <>
                {"Events and "}
                <span className="italic text-[var(--color-gold-ink)]">public meetings</span>
              </>
            }
            lede="Centennial gatherings, community programs and monthly public board meetings at The McKinney Center."
            action={{ label: "Full calendar", href: "/events/" }}
          />
          <HomeEvents />
        </div>
      </section>

      {/* RHYTHM BREAK #2 — EDGE-TO-EDGE MONTHLY GIVING BAND */}
      <section aria-labelledby="give-title" className="on-dark bg-[var(--color-forest)] text-[var(--color-paper)]">
        <div className="grid lg:grid-cols-2">
          <div className="px-6 py-16 sm:px-10 md:px-16 lg:py-20 lg:pl-[max(2.5rem,calc((100vw-1240px)/2+1.25rem))] lg:pr-14 flex flex-col justify-center">
            <p className="eyebrow mb-4">Monthly giving</p>
            <h2 id="give-title" className="display-lg" aria-label="It started in a church basement in 1966. Help fund the next hundred years.">
              {"It started in a church basement in 1966. "}
              <span className="italic text-[var(--color-gold)]">Help fund the next hundred years.</span>
            </h2>
            <p className="lede mt-5 max-w-xl">
              Neighbors have carried the work at 23rd and Jackson for sixty years. A monthly gift is the steadiest way to keep it
              going: programs, preservation and the centennial archive.
            </p>
            <ul className="mt-8 grid gap-3 max-w-xl">
              {[
                ["$20 a month", "opens a room, free, for a neighborhood group’s meeting"],
                ["$45 a month", "keeps a learner at a workstation in the Digital Skills Lab"],
                ["$120 a month", "records and transcribes an elder’s story for the centennial archive"],
              ].map(([a, b]) => (
                <li key={a} className="flex gap-3 items-baseline border-b border-white/15 pb-3">
                  <span className="font-display text-2xl text-[var(--color-gold)] w-36 shrink-0">{a}</span>
                  <span className="text-white/85">{b}</span>
                </li>
              ))}
            </ul>
            <div>
              <Link href="/donate/" className="btn btn-gold mt-8">
                Become a monthly donor <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="relative min-h-[360px] lg:min-h-[560px]">
            <Photo
              src="/img/community-portrait"
              alt="Smiling Central District neighbors and community members gathered inside The McKinney Center"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="absolute inset-0 w-full h-full object-cover object-[50%_20%]"
            />
          </div>
        </div>
      </section>

      {/* REAL SEATTLE GEOGRAPHY — 2120 S JACKSON ST MAP */}
      <section aria-labelledby="map-title" className="wrap py-16">
        <div className="card overflow-hidden grid lg:grid-cols-[0.85fr_1.15fr] items-stretch">
          <div className="p-7 md:p-10 flex flex-col justify-between gap-6 bg-[var(--color-paper)]">
            <div>
              <p className="eyebrow mb-3">Visit the Central District</p>
              <h2 id="map-title" className="display-md" aria-label="Right at 22nd and South Jackson.">
                {"Right at 22nd & "}
                <span className="italic text-[var(--color-gold-ink)]">South Jackson.</span>
              </h2>
              <p className="mt-3 text-[var(--color-ink-2)]">
                Main entrance at <strong>2120 S Jackson St</strong>. Parking is at <strong>2100 S Main St</strong>, one block
                north. Anyone can request a tour of the building.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                Directions in Google Maps <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link href="/mckinney-center/#tour" className="link inline-flex items-center gap-1">
                Book a building tour <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <SafeMap className="w-full min-h-[280px] h-full" />
        </div>
      </section>

      {/* SOCIAL */}
      <section aria-labelledby="soc-title" className="wrap pt-10 pb-24">
        <SectionHead
          id="soc-title"
          eyebrow="From our channels"
          title={
            <>
              {"Life at "}
              <span className="italic text-[var(--color-gold-ink)]">The McKinney Center</span>
            </>
          }
          action={{ label: "Media & gallery", href: "/media/" }}
        />
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            ["/img/selfie-team", "Staff and partners smiling together at a McKinney Center event", "Instagram", site.social[1].url],
            ["/img/team-selfie2", "CDCPDA staff and community members smiling together at The McKinney Center", "Facebook", site.social[0].url],
            ["/img/lounge-group", "Community members in conversation inside a McKinney Center lounge", "YouTube", site.social[3].url],
            ["/img/outreach-table", "CDCPDA team members welcoming neighbors at a community resource table", "LinkedIn", site.social[2].url],
          ].map(([src, alt, net, url]) => (
            <li key={src}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="group block">
                <span className="block overflow-hidden rounded-2xl">
                  <Photo
                    src={src}
                    alt={alt}
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </span>
                <span className="mt-3 flex items-center gap-2 text-sm font-semibold">
                  <ArrowUpRight size={15} aria-hidden="true" className="text-[var(--color-green-ink)]" /> {net}
                  <span className="sr-only">{`(opens CDCPDA on ${net})`}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
