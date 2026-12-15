import { TourButton } from "@/components/Tour";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { findings } from "@/data/audit";

export const metadata: Metadata = { title: "Reviewer Guide" };

const tryThis = [
  ["Rent Space", "Rent a room in two minutes", "Filter by group size, get a cost estimate, send an inquiry and get a reference number.", "/rent-space/"],
  ["Staff CMS", "Edit the site as staff", "Change a room rate or add an event in the Staff CMS, then reload the public page.", "/admin/#rooms"],
  ["Alumni Queue", "Publish an alumni story", "Submit a story, approve it in the CMS moderation queue, and watch it appear on the wall and timeline.", "/alumni/#share"],
  ["Public Records", "Find a public record", "Search agendas, minutes and bylaws by keyword, or file a records request with a tracking number.", "/meetings/#archive"],
  ["Board Portal", "Sign in to the Board Portal", "Two-step sign-in with the demo credentials, then RSVP to the next meeting.", "/board-portal/"],
  ["Donate Flow", "Follow a gift", "Choose an amount and a cause, and see exactly where the donor goes next and why.", "/donate/"],
];

const coverage: [string, string, string][] = [
  ["Home", "/", "Four audience doors, live meeting and RFP strip, self-sorting events"],
  ["About Us, with Staff & Board", "/about/staff-board/", "Real staff photos, all 13 seats with open seats and an interest form"],
  ["The McKinney Center", "/mckinney-center/", "Floor-by-floor guide, namesake history, tenant services, tour booking"],
  ["Tenant Directory", "/tenants/", "All 8 tenants with real descriptions, search and filters"],
  ["Rent Space", "/rent-space/", "Room finder, cost estimator, virtual tour, inquiry form, PDF packet"],
  ["Events", "/events/", "Real calendar, RSVP, add to calendar, past events archive"],
  ["Media / Gallery", "/media/", "Albums, accessible lightbox, video, press kit"],
  ["Centennial Exhibit", "/centennial/", "Sourced timeline with verification flags, oral history framework"],
  ["SOIC / SVI Alumni", "/alumni/", "Story form, photo upload, credit choices, moderation queue"],
  ["Donate", "/donate/", "Monthly and one-time builder, Classy and SPF handoff, sponsor recognition"],
  ["Stay Involved", "/stay-involved/", "Newsletter (Constant Contact), volunteering, board seat interest"],
  ["Contact", "/contact/", "Topic routing, address, parking, map"],
  ["Board Portal", "/board-portal/", "Working two-step sign-in, role-based documents, meeting RSVP"],
  ["Meeting Minutes & Agendas", "/meetings/", "Schedule with 24-hour agenda logic (RCW 42.30.077), full-text records search"],
  ["Doing Business with the CDCPDA", "/doing-business/", "Live RFP deadline, RCW 42.56 records requests, vendor alerts"],
  ["Analytics & conversion tracking", "/admin/#analytics", "Donations, rentals, newsletter, events, stories and records, all tracked"],
  ["Staff-run updates", "/admin/", "Events, tenants, rates, records, stories, site notice, with no developer needed"],
];

const realVsSample: [string, string][] = [
  ["Real, from the current site", "Organization facts, mission and vision, staff names, titles and photos, board seats, tenant names and suites, events and dates, addresses, giving links, social accounts, photographs"],
  ["Real, from the source record", "McKinney history and quotes, from Legacy Washington’s biography, which the CDCPDA site links to"],
  ["Real, from tenants’ own websites", "Tenant descriptions (one tenant’s site was empty, so it’s marked as pending)"],
  ["Sample, marked on the page", "Room names, capacities and rates; agenda and minutes text; impact figures; alumni story text; Board Portal documents"],
];

export default function Guide() {
  return (
    <>
      <section className="on-dark bg-[var(--color-forest)] text-[var(--color-paper)]">
        <div className="wrap py-16 md:py-24 grid gap-8 lg:grid-cols-[1.3fr_1fr] items-end">
          <div>
            <p className="eyebrow mb-4">Reviewer guide · Skyline Devs</p>
            <h1 className="display-xl">A working site, not a mockup.</h1>
            <p className="lede mt-6 max-w-2xl">
              This concept was built for the Central District Community Preservation & Development Authority (CDCPDA) website RFP. Every page
              the RFP lists is built and works. Nothing links to a “coming soon” page. Content comes from the current site and is marked
              wherever it’s a sample.
            </p>
            <TourButton className="btn btn-gold mt-8">Take the 2-minute tour</TourButton>
          </div>
          <dl className="grid grid-cols-2 gap-px bg-white/15 rounded-2xl overflow-hidden">
            {[
              ["15 of 15", "RFP pages built"],
              ["0", "“Coming soon” links"],
              ["14", "Audit findings fixed"],
              ["8", "Tracked conversions"],
            ].map(([n, l]) => (
              <div key={l} className="bg-[var(--color-forest)] p-5">
                <dt className="text-sm text-white/70">{l}</dt>
                <dd className="font-display text-4xl text-[var(--color-gold)] mt-1">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap py-20" aria-labelledby="try">
        <h2 id="try" className="display-lg mb-8">
          Six things to try, about five minutes
        </h2>
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tryThis.map(([tag, t, d, h]) => (
            <li key={t}>
              <Link href={h} className="card p-6 h-full grid gap-3 content-start border-t-2 border-t-[var(--color-forest)] hover:bg-white group">
                <span className="eyebrow">{tag}</span>
                <h3 className="text-2xl">{t}</h3>
                <p className="text-[var(--color-ink-2)]">{d}</p>
                <span className="font-bold text-[var(--color-green-ink)] inline-flex items-center gap-1.5">
                  Try it <ArrowRight size={17} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-[var(--color-paper-2)] py-20" aria-labelledby="cov">
        <div className="wrap">
          <h2 id="cov" className="display-lg mb-3">
            RFP scope, page by page
          </h2>
          <p className="lede mb-8 max-w-2xl">Every page in Phase 2 of the RFP, plus the features it asks for.</p>
          <div className="card overflow-x-auto">
            <table className="w-full text-left">
              <caption className="sr-only">RFP requirements and where they are in the concept</caption>
              <thead>
                <tr className="border-b-2 border-[var(--color-ink)]">
                  <th scope="col" className="p-4">RFP requirement</th>
                  <th scope="col" className="p-4">What’s built</th>
                  <th scope="col" className="p-4 sr-only">Link</th>
                </tr>
              </thead>
              <tbody>
                {coverage.map(([r, h, w]) => (
                  <tr key={r} className="border-b border-[var(--color-rule)]">
                    <th scope="row" className="p-4 font-semibold">
                      <span className="inline-flex items-center gap-2">
                        <Check size={18} aria-hidden="true" className="text-[var(--color-green-ink)]" /> {r}
                      </span>
                    </th>
                    <td className="p-4 text-[var(--color-ink-2)]">{w}</td>
                    <td className="p-4">
                      <Link href={h} className="link whitespace-nowrap">
                        Open <span className="sr-only">{r}</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="audit" className="wrap py-20 scroll-mt-24" aria-labelledby="aud">
        <p className="eyebrow mb-3">Phase 1 preview</p>
        <h2 id="aud" className="display-lg mb-3">
          What we found on the current site
        </h2>
        <p className="lede mb-8 max-w-3xl">
          A first pass of the content audit, from reading centraldistrictcpda.org on December 14, 2026. The full audit in February covers
          every page, accessibility testing and analytics.
        </p>
        <ol className="grid gap-3">
          {findings.map((f, i) => (
            <li key={i} className="card p-6 grid md:grid-cols-[150px_1fr_1fr_auto] gap-4 md:gap-6 items-start">
              <span className="chip chip-clay justify-self-start">{f.area}</span>
              <div>
                <p className="font-semibold">{f.issue}</p>
                <p className="text-sm text-[var(--color-ink-3)] mt-1">Where: {f.where}</p>
              </div>
              <p className="text-[var(--color-ink-2)]">
                <span className="font-semibold text-[var(--color-green-ink)]">Fix: </span>
                {f.fix}
              </p>
              <Link href={f.fixedAt} className="link whitespace-nowrap text-sm">
                See the fix
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-[var(--color-ink-2)]">
          The old address <Link href="/elementor-16/" className="link">/elementor-16/</Link> already redirects to Meeting Minutes & Agendas in this
          concept, as every old link will in the migration.
        </p>
      </section>

      <section className="bg-[var(--color-paper-2)] py-20" aria-labelledby="rvs">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 id="rvs" className="display-lg">
              What’s real and what’s a sample
            </h2>
            <p className="lede mt-4">History is only presented as the CDCPDA directs. Anything not yet confirmed is labeled on the page.</p>
          </div>
          <dl className="grid gap-4">
            {realVsSample.map(([k, v]) => (
              <div key={k} className="card p-6">
                <dt className="font-display text-xl">{k}</dt>
                <dd className="text-[var(--color-ink-2)] mt-1">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap py-20" aria-labelledby="how">
        <h2 id="how" className="display-lg mb-8">
          How it’s built, and who owns it
        </h2>
        <ul className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            ["Fast", "Pages are pre-rendered and images are compressed and sized for each screen. No slider plugins and no page builder."],
            ["Accessible", "Built to WCAG 2.1 AA: keyboard navigation, visible focus, labeled forms with error summaries, alt text, reduced motion."],
            ["Staff-run", "In production, Payload CMS gives staff the editing shown in the Staff CMS preview, with individual accounts and roles."],
            ["Owned by CDCPDA", "Code, content, accounts and documentation transfer to CDCPDA at launch. No per-seat license and no lock-in."],
          ].map(([t, d]) => (
            <li key={t} className="card p-6">
              <h3 className="text-2xl">{t}</h3>
              <p className="text-[var(--color-ink-2)] mt-2">{d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-[var(--color-ink-2)]">
          Questions about the proposal: Nathan Ifrah, Skyline Devs, <a href="mailto:nate@skylinedevs.com" className="link">nate@skylinedevs.com</a>,
          (415) 912-6208.
        </p>
      </section>
    </>
  );
}
