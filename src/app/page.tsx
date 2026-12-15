import Link from "next/link";
import { ArrowRight, Heart, DoorOpen, FileSearch, MessageSquareQuote, Building2, Users, Landmark, ArrowUpRight } from "lucide-react";
import { Photo, SectionHead, SampleTag } from "@/components/ui";
import { HomeHero } from "@/components/HomeHero";
import { NextMeeting } from "@/components/EventBits";
import { HomeEvents, OpenRfp, TenantCount } from "./home-client";
import { site } from "@/data/site";
import { mckinneyQuotes, LW } from "@/data/timeline";

const doors = [
  {
    icon: Heart,
    title: "Give",
    body: "Start a monthly gift or give once. We explain every step before you leave our site.",
    cta: "Ways to give",
    href: "/donate/",
  },
  {
    icon: DoorOpen,
    title: "Rent space",
    body: "Rooms for 8 to 180 people, with capacities and rates listed and an inquiry form that takes two minutes.",
    cta: "Find a room",
    href: "/rent-space/",
  },
  {
    icon: FileSearch,
    title: "Find public records",
    body: "Agendas, minutes, bylaws and open RFPs in one searchable place, plus public records requests.",
    cta: "Search the record",
    href: "/meetings/",
  },
  {
    icon: MessageSquareQuote,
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
      <section aria-labelledby="people-title" className="wrap pt-16 pb-10 md:pt-20 md:pb-12">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div className="overflow-hidden rounded-[22px] shadow-[var(--shadow-card)]">
            <Photo
              src="/img/stairwell-group"
              alt="Central District community members and resident partners gathered on the main stairs inside The McKinney Center for Community & Economic Development"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
          <div>
            <p className="eyebrow mb-3">A community-owned civic anchor</p>
            <h2 id="people-title" className="display-md">
              Built for training, local leadership and belonging.
            </h2>
            <p className="lede mt-4">
              Since 1974, generations of Central District residents have walked these stairs for vocational training, small-business support
              and neighborhood gatherings. Today, eight resident organizations call the building home.
            </p>
            <figure className="mt-6 flex gap-4 items-center border-t border-[var(--color-rule)] pt-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/rev-mckinney-800.webp"
                alt=""
                width={52}
                height={52}
                className="archival w-13 h-13 rounded-full object-cover shrink-0 ring-2 ring-[var(--color-gold)]/60"
              />
              <div>
                <blockquote className="font-display italic text-[1.15rem] md:text-[1.25rem] leading-snug text-[var(--color-ink)]">
                  “{mckinneyQuotes[0].text}”
                </blockquote>
                <figcaption className="mt-1 text-xs text-[var(--color-ink-3)]">
                  Rev. Dr. Samuel Berry McKinney, co-founder of SOIC (1966)
                </figcaption>
              </div>
            </figure>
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
      <section aria-labelledby="doors-title" data-tour="doors" className="relative mt-6 md:mt-8">
        <div className="wrap">
          <h2 id="doors-title" className="sr-only">
            What brings you here
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {doors.map(({ icon: Icon, ...d }) => (
              <li key={d.title}>
                <Link
                  href={d.href}
                  className="group card h-full p-6 flex flex-col gap-3 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_-22px_rgba(20,32,26,0.55)]"
                >
                  <span className="w-11 h-11 rounded-full bg-[var(--color-green-wash)] text-[var(--color-green-ink)] grid place-items-center">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="text-2xl">{d.title}</h3>
                  <p className="text-[var(--color-ink-2)] text-[0.98rem] flex-1">{d.body}</p>
                  <span className="font-bold text-[var(--color-green-ink)] inline-flex items-center gap-1.5">
                    {d.cta} <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CIVIC STRIP */}
      <section aria-label="This week at the CDCPDA" className="wrap mt-14">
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

      {/* CENTENNIAL */}
      <section aria-labelledby="cent-title" className="on-dark bg-[var(--color-forest)] text-[var(--color-paper)] mt-24 overflow-hidden">
        <div className="wrap py-20 md:py-28 grid gap-14 lg:grid-cols-[0.9fr_1.1fr] items-center">
          <figure className="relative max-w-md">
            <div className="absolute -inset-3 border border-[var(--color-gold)]/50 rounded-[26px] translate-x-4 translate-y-4" aria-hidden="true" />
            <Photo
              src="/img/rev-mckinney"
              alt="Archival portrait of the Rev. Dr. Samuel Berry McKinney in a suit and glasses"
              archival
              className="relative w-full aspect-square object-cover rounded-[22px]"
            />
            <figcaption className="mt-6 text-sm text-white/70">The Rev. Dr. Samuel Berry McKinney, pastor of Mount Zion Baptist Church from 1958.</figcaption>
          </figure>
          <div>
            <p className="eyebrow mb-4">The McKinney Centennial · 1926 to 2026</p>
            <h2 id="cent-title" className="display-lg">
              A hundred years since the man who turned a church basement into a training center.
            </h2>
            <blockquote className="mt-8 border-l-4 border-[var(--color-gold)] pl-6">
              <p className="font-display text-2xl md:text-3xl leading-snug italic">“{mckinneyQuotes[1].text}”</p>
              <footer className="mt-3 text-sm text-white/70">
                Rev. Dr. Samuel B. McKinney
                {mckinneyQuotes[1].context
                  ? `, ${mckinneyQuotes[1].context.charAt(0).toLowerCase() + mckinneyQuotes[1].context.slice(1)}`
                  : ""}
                , quoted in {LW}
              </footer>
            </blockquote>
            <ol className="mt-10 grid grid-cols-3 gap-px bg-white/15 rounded-xl overflow-hidden text-center" aria-label="Key years">
              {[
                ["1958", "Mount Zion"],
                ["1966", "SOIC founded"],
                ["2019", "CDCPDA chartered"],
              ].map(([y, t]) => (
                <li key={y} className="bg-[var(--color-forest)] py-5">
                  <span className="block font-display text-4xl text-[var(--color-gold)]">{y}</span>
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

      {/* BUILDING */}
      <section aria-labelledby="bldg-title" className="wrap py-24">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="grid grid-cols-6 grid-rows-6 gap-3 h-[460px] md:h-[540px]">
            <Photo
              src="/img/building-facade"
              alt="The green and silver facade of The McKinney Center for Community & Economic Development on South Jackson Street"
              className="col-span-4 row-span-4 w-full h-full object-cover rounded-2xl"
            />
            <Photo
              src="/img/aerial-close"
              alt="Aerial view of the McKinney Center and the Central District"
              className="col-span-2 row-span-3 w-full h-full object-cover rounded-2xl"
            />
            <Photo
              src="/img/classroom-group"
              alt="Young adults in a classroom at the McKinney Center"
              className="col-span-2 row-span-3 w-full h-full object-cover rounded-2xl"
            />
            <div className="col-span-4 row-span-2 rounded-2xl bg-[var(--color-gold-wash)] p-5 flex items-center gap-4">
              <Building2 aria-hidden="true" className="text-[var(--color-gold-ink)] shrink-0" size={34} />
              <p className="text-[var(--color-ink)] font-semibold leading-snug">
                The CDCPDA owns the building outright, a permanent home for Central District organizations.
              </p>
            </div>
          </div>
          <div>
            <p className="eyebrow mb-4">The McKinney Center for Community & Economic Development</p>
            <h2 id="bldg-title" className="display-lg">
              Six stories of classrooms, offices and gathering space.
            </h2>
            <p className="lede mt-5">
              Used for vocational training since {site.facts.trainingSince}, the building now houses training, business incubation,
              community programs and resident nonprofits, with rooms anyone can book.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-[var(--color-rule)] pt-8">
              <div>
                <dt className="text-sm text-[var(--color-ink-3)]">Square feet</dt>
                <dd className="font-display text-4xl mt-1">111,000</dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--color-ink-3)]">Stories</dt>
                <dd className="font-display text-4xl mt-1">6</dd>
              </div>
              <div>
                <dt className="text-sm text-[var(--color-ink-3)]">Resident organizations</dt>
                <dd className="font-display text-4xl mt-1">
                  <TenantCount />
                </dd>
              </div>
            </dl>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/tenants/" className="btn btn-primary">
                <Users size={18} aria-hidden="true" /> Tenant directory
              </Link>
              <Link href="/mckinney-center/" className="btn btn-ghost">
                <Landmark size={18} aria-hidden="true" /> About the building
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* EVENTS */}
      <section aria-labelledby="ev-title" className="bg-[var(--color-paper-2)] py-24">
        <div className="wrap">
          <SectionHead
            id="ev-title"
            eyebrow="Coming up"
            title="Events and public meetings"
            lede="Centennial gatherings, community programs and monthly public board meetings at The McKinney Center."
            action={{ label: "Full calendar", href: "/events/" }}
          />
          <HomeEvents />
        </div>
      </section>

      {/* GIVE */}
      <section aria-labelledby="give-title" className="wrap py-24">
        <div className="rounded-[28px] overflow-hidden grid lg:grid-cols-2 bg-[var(--color-forest)] on-dark text-[var(--color-paper)]">
          <div className="p-8 md:p-14">
            <p className="eyebrow mb-4">Monthly giving</p>
            <h2 id="give-title" className="display-lg">
              Keep The McKinney Center in community hands.
            </h2>
            <p className="lede mt-5">
              Monthly gifts are the steadiest support a public authority can have. They fund programs, preservation and the
              centennial archive.
            </p>
            <ul className="mt-8 grid gap-3">
              {[
                ["$25 a month", "helps open the building for a community event"],
                ["$50 a month", "supports a seat in a workforce training cohort"],
                ["$100 a month", "helps preserve a historic room"],
              ].map(([a, b]) => (
                <li key={a} className="flex gap-3 items-baseline border-b border-white/15 pb-3">
                  <span className="font-display text-2xl text-[var(--color-gold)] w-36 shrink-0">{a}</span>
                  <span className="text-white/85">{b}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3">
              <SampleTag>Sample impact figures, confirmed with CDCPDA</SampleTag>
            </p>
            <Link href="/donate/" className="btn btn-gold mt-8">
              <Heart size={18} aria-hidden="true" /> Become a monthly donor
            </Link>
          </div>
          <Photo
            src="/img/blh-group"
            alt="A large, smiling group of community members gathered on the McKinney Center stairs"
            className="w-full h-full min-h-[320px] object-cover"
          />
        </div>
      </section>

      {/* SOCIAL */}
      <section aria-labelledby="soc-title" className="wrap pb-24">
        <SectionHead
          id="soc-title"
          eyebrow="From our channels"
          title="Life at The McKinney Center"
          action={{ label: "Media & gallery", href: "/media/" }}
        />
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            ["/img/selfie-team", "Staff and partners smiling together at a McKinney Center event", "Instagram", site.social[1].url],
            ["/img/gala", "Guests gathered at a CDCPDA community gala", "Facebook", site.social[0].url],
            ["/img/interview", "A recorded conversation in front of a wall of historic photographs", "YouTube", site.social[3].url],
            ["/img/community-outdoor", "CDCPDA team members at an outdoor community fair", "LinkedIn", site.social[2].url],
          ].map(([src, alt, net, url]) => (
            <li key={src}>
              <a href={url} target="_blank" rel="noopener noreferrer" className="group block">
                <span className="block overflow-hidden rounded-2xl">
                  <Photo src={src} alt={alt} sizes="(min-width: 768px) 25vw, 50vw" className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                </span>
                <span className="mt-3 flex items-center gap-2 text-sm font-semibold">
                  <ArrowUpRight size={15} aria-hidden="true" className="text-[var(--color-green-ink)]" /> {net}
                  <span className="sr-only">(opens CDCPDA on {net})</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
