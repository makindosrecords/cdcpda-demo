import type { Metadata } from "next";
import { Download, Youtube, Newspaper } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Photo } from "@/components/ui";
import { Gallery } from "./client";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Media & Gallery" };

export default function Media() {
  return (
    <>
      <PageHeader
        eyebrow="History · Media & Gallery"
        title="Photos, video and press"
        crumbs={[{ label: "History", href: "/centennial/" }]}
        intro={
          <p>
            Images and video from the Central District Community Preservation & Development Authority (CDCPDA) and The McKinney Center
            for Community & Economic Development. Staff add albums in the CMS, and every image carries a description for screen readers.
          </p>
        }
      />
      <section className="wrap py-16" aria-label="Photo gallery">
        <Gallery />
      </section>

      <section className="on-dark bg-[var(--color-forest)] text-[var(--color-paper)] py-20" aria-labelledby="video">
        <div className="wrap grid gap-10 lg:grid-cols-[1.3fr_1fr] items-center">
          <a href={site.social[3].url} rel="noopener" className="group relative block rounded-2xl overflow-hidden">
            <Photo src="/img/aerial-skyline" alt="Aerial footage of the Central District and the McKinney Center" className="w-full aspect-video object-cover" />
            <span className="absolute inset-0 grid place-items-center bg-black/35 group-hover:bg-black/25 transition-colors">
              <span className="w-20 h-20 rounded-full bg-[var(--color-gold)] text-[var(--color-ink)] grid place-items-center">
                <Youtube size={34} aria-hidden="true" />
              </span>
            </span>
            <span className="sr-only">Watch on the CDCPDA YouTube channel</span>
          </a>
          <div>
            <p className="eyebrow mb-3">Video</p>
            <h2 id="video" className="display-lg">
              SOIC, SVI and the building that carries their legacy
            </h2>
            <p className="lede mt-4">
              Converge Media’s video honors what the facility means to alumni and the neighborhood. In the live site it plays here, with
              captions.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap py-20" aria-labelledby="press">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="eyebrow mb-3">Press</p>
            <h2 id="press" className="display-lg">
              For journalists
            </h2>
            <p className="lede mt-4">Facts, logos and approved photos in one place, plus a direct line to our communications team.</p>
          </div>
          <ul className="grid gap-3">
            {[
              ["CDCPDA logo (PNG)", "/img/logo-warmwhite.png"],
              ["Rental packet (PDF)", "/downloads/mckinney-center-rental-packet.pdf"],
            ].map(([t, h]) => (
              <li key={t}>
                <a href={h} download className="card p-5 flex items-center justify-between gap-4 hover:bg-white">
                  <span className="font-semibold">{t}</span>
                  <Download size={20} aria-hidden="true" className="text-[var(--color-green-ink)]" />
                </a>
              </li>
            ))}
            <li className="card p-5 grid gap-2">
              <span className="font-semibold flex items-center gap-2">
                <Newspaper size={18} aria-hidden="true" className="text-[var(--color-green-ink)]" /> Fast facts
              </span>
              <ul className="text-[var(--color-ink-2)] text-[0.97rem] grid gap-1">
                <li>Chartered by the Washington State Legislature in 2019</li>
                <li>Owns The McKinney Center: six stories, 111,000 square feet, at 2120 S Jackson St</li>
                <li>SOIC founded in 1966 by the Rev. Dr. Samuel Berry McKinney</li>
              </ul>
            </li>
            <li className="text-sm text-[var(--color-ink-3)]">
              Media inquiries: <a href={`mailto:${site.email}?subject=Media%20inquiry`} className="link">{site.email}</a>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
