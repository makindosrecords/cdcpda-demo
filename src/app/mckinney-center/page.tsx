import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, KeyRound, Wrench, CalendarCheck, Car, MapPin, Accessibility } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Photo, SectionHead } from "@/components/ui";
import { TourRequest, FloorGuide } from "./client";
import { mckinneyQuotes, LW } from "@/data/timeline";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "The McKinney Center for Community & Economic Development" };

export default function McKinneyCenter() {
  return (
    <>
      <PageHeader
        eyebrow="The McKinney Center"
        title="The McKinney Center for Community & Economic Development"
        intro={
          <p>
            A six-story, 111,000-square-foot building at 2120 S Jackson St, owned outright by the Central District Community
            Preservation & Development Authority (CDCPDA). It houses training, business incubation, job resources and resident
            organizations, and it’s named for the Rev. Dr. Samuel Berry McKinney.
          </p>
        }
        image="/img/aerial-trees"
        imageAlt="The McKinney Center seen from above, rising out of a canopy of trees"
      >
        <Link href="/rent-space/" className="btn btn-primary">
          Rent a room <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <a href="#tour" className="btn btn-ghost">
          Book a building tour
        </a>
      </PageHeader>

      <section className="wrap py-20" aria-labelledby="floors">
        <SectionHead
          id="floors"
          eyebrow="Inside the building"
          title="Floor by floor"
          lede="Who is where, and what each floor is for. Choose a floor to see its rooms and resident organizations."
        />
        <FloorGuide />
      </section>

      <section className="on-dark bg-[var(--color-forest)] text-[var(--color-paper)] py-20" aria-labelledby="namesake">
        <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] items-center">
          <Photo
            src="/img/centennial-poster"
            alt="Poster for “We’re not in Heaven yet”, showing Rev. Dr. Samuel B. McKinney in later life"
            className="w-full max-w-sm rounded-2xl shadow-2xl"
          />
          <div>
            <p className="eyebrow mb-3">Our namesake</p>
            <h2 id="namesake" className="display-lg">
              Rev. Dr. Samuel Berry McKinney: a legacy of empowerment
            </h2>
            <div className="mt-6 grid gap-4 text-white/85 text-[1.08rem]">
              <p>
                A Baptist minister rooted in the Social Gospel, McKinney led Mount Zion Baptist Church from 1958 and co-founded the
                Seattle Opportunities Industrialization Center (SOIC) in its basement in 1966. He served as national vice president of
                OIC, and by 1970 nearly a thousand Seattle students had found work through the program.
              </p>
            </div>
            <blockquote className="mt-8 border-l-4 border-[var(--color-gold)] pl-6">
              <p className="font-display text-2xl italic">“{mckinneyQuotes[0].text}”</p>
              <footer className="mt-2 text-sm text-white/70">
                Source: {LW}. The current site gives this quote as “23rd and Jackson”; the source says 22nd.
              </footer>
            </blockquote>
            <Link href="/centennial/" className="btn btn-gold mt-8">
              Visit the Centennial Exhibit <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap py-20" aria-labelledby="tenant-links">
        <SectionHead
          id="tenant-links"
          eyebrow="For current tenants"
          title="Tenant services"
          lede="The forms tenants use today live on Asana. In the new site they become proper forms that route to the right staff member and send a receipt."
        />
        <ul className="grid md:grid-cols-3 gap-4">
          {[
            { icon: CalendarCheck, t: "Reserve a shared room", d: "Book common rooms for your organization’s meetings and programs.", h: "/rent-space/?tenant=1#inquiry" },
            { icon: KeyRound, t: "Request a key or fob", d: "New staff, replacements and access changes.", h: "/contact/?topic=Facilities#form" },
            { icon: Wrench, t: "Facilities request", d: "Repairs, maintenance and building issues, routed to the facility team.", h: "/contact/?topic=Facilities#form" },
          ].map(({ icon: Icon, t, d, h }) => (
            <li key={t}>
              <Link href={h} className="card p-6 h-full grid gap-3 content-start hover:bg-white">
                <Icon className="text-[var(--color-green-ink)]" aria-hidden="true" />
                <h3 className="text-xl">{t}</h3>
                <p className="text-[var(--color-ink-2)]">{d}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="tour" className="bg-[var(--color-paper-2)] py-20" aria-labelledby="tour-title">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow mb-3">Visit</p>
            <h2 id="tour-title" className="display-lg">
              Book a building tour
            </h2>
            <p className="lede mt-4">For prospective tenants, partners, funders and alumni who want to see the building again.</p>
            <ul className="mt-8 grid gap-4">
              <li className="flex gap-3">
                <MapPin className="text-[var(--color-green-ink)] shrink-0" aria-hidden="true" />
                <span>
                  <strong>Main entrance</strong>
                  <br />
                  {site.address}, {site.cityState}
                </span>
              </li>
              <li className="flex gap-3">
                <Car className="text-[var(--color-green-ink)] shrink-0" aria-hidden="true" />
                <span>
                  <strong>Visitor parking</strong>
                  <br />
                  2100 S Main St, behind the building
                </span>
              </li>
              <li className="flex gap-3">
                <Accessibility className="text-[var(--color-green-ink)] shrink-0" aria-hidden="true" />
                <span>
                  <strong>Accessibility</strong>
                  <br />
                  Tell us what you need when you book and we’ll plan the route.
                </span>
              </li>
            </ul>
          </div>
          <TourRequest />
        </div>
      </section>
    </>
  );
}
