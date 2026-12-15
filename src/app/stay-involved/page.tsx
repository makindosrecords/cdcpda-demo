import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Heart, DoorOpen, MessageSquareQuote, CalendarDays } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { NewsletterForm } from "@/components/NewsletterForm";
import { site } from "@/data/site";
import { VolunteerForm, SeatForm } from "./client";

export const metadata: Metadata = { title: "Stay Involved" };

export default function StayInvolved() {
  return (
    <>
      <PageHeader
        eyebrow="Get Involved"
        title="Join us in shaping the future of the Central District."
        intro={
          <p>
            There are many ways to be part of the Central District Community Preservation & Development Authority (CDCPDA) and The
            McKinney Center for Community & Economic Development: read the newsletter, volunteer, come to a board meeting, or serve on
            the board.
          </p>
        }
        image="/img/community-portrait"
        imageAlt="Four women smiling together at a McKinney Center event"
      />

      <section id="newsletter" className="wrap py-20 scroll-mt-24 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]" aria-labelledby="nl">
        <div>
          <p className="eyebrow mb-3">Newsletter</p>
          <h2 id="nl" className="display-lg">
            The monthly dispatch
          </h2>
          <p className="lede mt-4">Events, space openings, board agendas and centennial stories. Sent through Constant Contact.</p>
        </div>
        <div className="card p-6 md:p-8">
          <NewsletterForm source="stay-involved" />
        </div>
      </section>

      <section className="bg-[var(--color-paper-2)] py-20" aria-labelledby="ways">
        <div className="wrap">
          <h2 id="ways" className="display-lg mb-10">
            Other ways in
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              [CalendarDays, "Attend a board meeting", "Third Wednesday, 6 to 8 PM. Public comment is welcome.", "/meetings/"],
              [Heart, "Give monthly", "Steady support for programs and preservation.", "/donate/"],
              [DoorOpen, "Host something here", "Book a room for your next meeting or celebration.", "/rent-space/"],
              [MessageSquareQuote, "Share an alumni story", "Add your SOIC or SVI memories to the archive.", "/alumni/"],
            ].map(([Icon, t, d, h]) => {
              const I = Icon as typeof Heart;
              return (
                <li key={t as string}>
                  <Link href={h as string} className="card p-6 h-full grid gap-3 content-start hover:bg-white group">
                    <I className="text-[var(--color-green-ink)]" aria-hidden="true" />
                    <h3 className="text-xl">{t as string}</h3>
                    <p className="text-[var(--color-ink-2)] text-[0.97rem]">{d as string}</p>
                    <ArrowRight aria-hidden="true" size={18} className="text-[var(--color-green-ink)] transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="volunteer" className="wrap py-20 scroll-mt-24 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]" aria-labelledby="vol">
        <div>
          <p className="eyebrow mb-3">Volunteer</p>
          <h2 id="vol" className="display-lg">
            Lend a hand
          </h2>
          <p className="lede mt-4">Events, the centennial archive, mentoring and building days. Tell us what you’re good at.</p>
        </div>
        <VolunteerForm />
      </section>

      <section id="serve" className="on-dark bg-[var(--color-forest)] text-[var(--color-paper)] py-20 scroll-mt-24" aria-labelledby="serve-t">
        <div className="wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow mb-3">Serve on the board</p>
            <h2 id="serve-t" className="display-lg">
              Six seats are open
            </h2>
            <p className="lede mt-4">
              Seats represent non-profits, culture and history, arts and entertainment, and local legislative representatives. Tell us
              which seat interests you and staff will follow up about the appointment process.
            </p>
            <Link href="/about/staff-board/#board" className="link mt-6 inline-block">
              See all 13 seats
            </Link>
          </div>
          <SeatForm />
        </div>
      </section>

      <section className="wrap py-16" aria-label="Follow us">
        <h2 className="display-md mb-6">Follow the CDCPDA</h2>
        <ul className="flex flex-wrap gap-3">
          {site.social.map((s) => (
            <li key={s.name}>
              <a href={s.url} rel="noopener" className="btn btn-ghost">
                {s.name} <span className="font-normal opacity-70">{s.handle}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
