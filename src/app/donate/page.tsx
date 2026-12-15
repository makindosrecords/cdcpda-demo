import type { Metadata } from "next";
import Link from "next/link";
import { Building, Briefcase, ChevronRight, HandCoins, Megaphone } from "lucide-react";
import { Photo, SectionHead } from "@/components/ui";
import { GiveBuilder } from "./client";

export const metadata: Metadata = { title: "Donate" };

const partners = [
  "MOHAI",
  "The Seattle Public Library",
  "Mount Zion Baptist Church",
  "Town Hall Seattle",
  "Seattle Parks Foundation",
  "Converge Media",
];

export default function Donate() {
  return (
    <>
      {/* Above-the-fold Donate hero + giving form */}
      <section className="grain border-b border-[var(--color-rule)] py-8 md:py-12" aria-label="Make a gift">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-[var(--color-ink-3)]">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-1">
                <ChevronRight size={14} aria-hidden="true" />
                <Link href="/stay-involved/" className="hover:underline">
                  Get Involved
                </Link>
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl mb-8">
            <p className="eyebrow mb-2">Get Involved · Donate</p>
            <h1 className="display-lg">Give to the Central District’s own building.</h1>
            <p className="lede mt-3">
              Gifts to the Central District Community Preservation & Development Authority (CDCPDA) keep The McKinney Center for Community &
              Economic Development open, preserved and in community hands. Choose an amount and a cause below—we show you exactly where
              you’ll complete your gift before you leave our site.
            </p>
          </div>

          <GiveBuilder />
        </div>
      </section>

      <section className="bg-[var(--color-paper-2)] py-20" aria-labelledby="impact">
        <div className="wrap">
          <SectionHead id="impact" eyebrow="Your support at work" title="What gifts make possible" />
          <div className="grid lg:grid-cols-3 gap-5">
            {[
              [
                "/img/classroom-group",
                "Young adults in a McKinney Center classroom",
                "A cohort ready for work",
                "Training rooms where residents earn certifications and find their next job, continuing the purpose this building was built for in 1966.",
              ],
              [
                "/img/blh-group",
                "Members of a resident organization gathered on the stairs",
                "Homes that stay in the family",
                "Rent-stable space for resident organizations like Black Legacy Homeowners, helping families protect and pass down generational equity.",
              ],
              [
                "/img/interview",
                "An oral history recording in progress",
                "Stories that are not lost",
                "Recording SOIC and SVI alumni and Central District elders for the McKinney Centennial archive, complete with accessible transcripts.",
              ],
            ].map(([src, alt, t, b]) => (
              <article key={t} className="card overflow-hidden">
                <Photo src={src} alt={alt} sizes="(min-width:1024px) 33vw, 100vw" className="w-full aspect-[16/10] object-cover" />
                <div className="p-6 grid gap-2">
                  <h3 className="text-2xl">{t}</h3>
                  <p className="text-[var(--color-ink-2)]">{b}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-20" aria-labelledby="more">
        <SectionHead id="more" eyebrow="More ways to give" title="Beyond a gift online" />
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            [Briefcase, "Employer matching", "Many employers match gifts. Ask your HR team, then tell us so we can confirm."],
            [HandCoins, "In honor or memory", "Dedicate a gift to someone who learned, taught or worshipped in the Central District."],
            [Building, "Name a space", "Naming opportunities for rooms in The McKinney Center. Ask our development team."],
            [Megaphone, "Sponsor an event", "Centennial programs, the MLK Opportunity Fair and more."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof Briefcase;
            return (
              <li key={t as string} className="card p-6 grid gap-3 content-start">
                <I className="text-[var(--color-green-ink)]" aria-hidden="true" />
                <h3 className="text-xl">{t as string}</h3>
                <p className="text-[var(--color-ink-2)] text-[0.97rem]">{d as string}</p>
              </li>
            );
          })}
        </ul>
        <p className="mt-6">
          <Link href="/contact/?topic=Giving#form" className="link">
            Talk with our development team
          </Link>
        </p>
      </section>

      <section id="sponsors" className="on-dark bg-[var(--color-forest)] text-[var(--color-paper)] py-20 scroll-mt-24" aria-labelledby="sp">
        <div className="wrap">
          <SectionHead
            id="sp"
            eyebrow="Sponsor recognition"
            title="Partners in the work"
            lede="Community institutions, civic partners and generous sponsors who help sustain The McKinney Center for Community & Economic Development."
          />
          <h3 className="font-sans text-sm font-bold uppercase tracking-wider text-[var(--color-gold)] mb-4">
            McKinney Centennial program partners and venues
          </h3>
          <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {partners.map((p) => (
              <li
                key={p}
                className="rounded-xl bg-white/8 border border-white/15 h-24 grid place-items-center text-center px-3 font-display text-lg"
              >
                {p}
              </li>
            ))}
          </ul>
          <Link href="/contact/?topic=Giving#form" className="btn btn-gold mt-8">
            Become a sponsor
          </Link>
        </div>
      </section>
    </>
  );
}
