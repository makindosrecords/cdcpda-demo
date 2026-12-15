import type { Metadata } from "next";
import { FileDown, ArrowDown } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SectionHead } from "@/components/ui";
import { RentExperience, VirtualTour } from "./client";

export const metadata: Metadata = { title: "Rent Space" };

const faqs = [
  ["Who can rent?", "Nonprofits, small businesses, community groups, families and individuals. Resident organizations book shared rooms through the same form."],
  ["Is there a nonprofit rate?", "Yes. Registered nonprofits and community groups pay the nonprofit rate on every bookable room. Tick the box on the form."],
  ["How far ahead should I book?", "Two weeks for meetings and classes, and six weeks or more for large events in Jackson Street Hall."],
  ["Is there parking?", "Visitor parking is at 2100 S Main St, behind the building. Tell us if your guests need accessible parking."],
  ["Is a deposit required?", "Larger events need a refundable deposit, confirmed with your rental agreement. Staff explain the terms before you sign anything."],
];

export default function RentSpace() {
  return (
    <>
      <PageHeader
        eyebrow="The McKinney Center · Rent Space"
        title="Rooms for 8 to 220 people, in the heart of the Central District."
        crumbs={[{ label: "The McKinney Center", href: "/mckinney-center/" }]}
        intro={
          <p>
            The Central District Community Preservation & Development Authority (CDCPDA) rents rooms and office suites at The McKinney
            Center for Community & Economic Development to nonprofits, small businesses and community groups. Every room shows its
            capacity and rates, and an inquiry takes about two minutes.
          </p>
        }
        image="/img/stairwell-crowd"
        imageAlt="A crowd gathered on the main stairs at the McKinney Center"
      >
        <a href="#rooms" className="btn btn-primary">
          Find a room <ArrowDown size={18} aria-hidden="true" />
        </a>
        <a href="/rent-space/packet/" className="btn btn-ghost">
          <FileDown size={18} aria-hidden="true" /> Rental packet
        </a>
      </PageHeader>

      <RentExperience />

      <section className="bg-[var(--color-paper-2)] py-20" aria-labelledby="tour">
        <div className="wrap">
          <SectionHead
            id="tour"
            eyebrow="Virtual tour"
            title="Walk the building before you visit"
            lede="Photo stops today. The layout is ready for a 360° tour or video walkthrough when CDCPDA provides that media."
          />
          <VirtualTour />
        </div>
      </section>

      <section className="wrap-narrow py-20" aria-labelledby="faq">
        <h2 id="faq" className="display-md mb-8">
          Questions renters ask
        </h2>
        <div className="border-t border-[var(--color-rule)]">
          {faqs.map(([q, a]) => (
            <details key={q} className="group border-b border-[var(--color-rule)]">
              <summary className="cursor-pointer list-none flex justify-between items-center gap-4 py-5 font-display text-xl">
                {q}
                <span aria-hidden="true" className="text-2xl text-[var(--color-green-ink)] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-6 text-[var(--color-ink-2)] max-w-2xl">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
