import type { Metadata } from "next";
import { MapPin, Car, Mail, Clock } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "./client";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="About · Contact"
        title="How to reach us"
        crumbs={[{ label: "About Us", href: "/about/" }]}
        intro={
          <p>
            The Central District Community Preservation & Development Authority (CDCPDA) is based at The McKinney Center for Community &
            Economic Development. Pick a topic and your message goes straight to the person who handles it.
          </p>
        }
      />
      <section className="wrap py-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="grid gap-5 content-start">
          <ul className="card p-7 grid gap-5">
            <li className="flex gap-4">
              <MapPin className="text-[var(--color-green-ink)] shrink-0" aria-hidden="true" />
              <div>
                <h2 className="font-sans font-bold text-base">Main entrance</h2>
                <p>
                  {site.address}
                  <br />
                  {site.cityState}
                </p>
                <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="link text-sm">
                  Get directions
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <Car className="text-[var(--color-green-ink)] shrink-0" aria-hidden="true" />
              <div>
                <h2 className="font-sans font-bold text-base">Visitor parking</h2>
                <p>2100 S Main St, Seattle, WA 98144</p>
                <a href={site.parkingMapUrl} target="_blank" rel="noopener noreferrer" className="link text-sm">
                  Map to parking
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <Mail className="text-[var(--color-green-ink)] shrink-0" aria-hidden="true" />
              <div>
                <h2 className="font-sans font-bold text-base">Email</h2>
                <a href={`mailto:${site.email}`} className="link">
                  {site.email}
                </a>
              </div>
            </li>
            <li className="flex gap-4">
              <Clock className="text-[var(--color-green-ink)] shrink-0" aria-hidden="true" />
              <div>
                <h2 className="font-sans font-bold text-base">Office hours &amp; tours</h2>
                <p className="text-[var(--color-ink-2)]">Monday – Friday, 9:00 AM – 5:00 PM. Email {site.email} to schedule a building tour.</p>
              </div>
            </li>
          </ul>
          <iframe
            title="Map showing the McKinney Center at 2120 S Jackson St"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-122.3075%2C47.5965%2C-122.2985%2C47.6015&layer=mapnik&marker=47.59906%2C-122.30296"
            loading="lazy"
            className="w-full h-72 rounded-2xl border border-[var(--color-rule)]"
          />
        </div>
        <div id="form" className="scroll-mt-28">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
