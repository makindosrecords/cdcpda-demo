import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, BookOpen, Mic, Captions, FileText } from "lucide-react";
import { Photo } from "@/components/ui";
import { Timeline, CentennialEvents } from "./client";
import { mckinneyQuotes, LW } from "@/data/timeline";

export const metadata: Metadata = { title: "McKinney Centennial Exhibit" };

const BIO_PDF = "https://centraldistrictcpda.org/wp-content/uploads/2026/05/Dr-McKinney-Biography-Legacy-Washington.pdf";

export default function Centennial() {
  return (
    <>
      <section className="on-dark bg-[var(--color-forest)] text-[var(--color-paper)] overflow-hidden">
        <div className="wrap pt-10 pb-20 md:pb-28 grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div className="reveal">
            <nav aria-label="Breadcrumb" className="mb-10 text-sm text-white/70">
              <Link href="/" className="hover:underline">
                Home
              </Link>{" "}
              › History
            </nav>
            <p className="eyebrow mb-5">The McKinney Centennial Exhibit</p>
            <p className="font-display text-[clamp(4rem,13vw,10rem)] leading-[0.85] text-[var(--color-gold)] tracking-tight" aria-hidden="true">
              1926<span className="text-white/30">–</span>
              <br />
              2026
            </p>
            <h1 className="display-lg mt-8 max-w-2xl">A century of the Rev. Dr. Samuel Berry McKinney</h1>
            <p className="lede mt-5 max-w-2xl">
              Presented by the Central District Community Preservation & Development Authority (CDCPDA), steward of The McKinney Center for
              Community & Economic Development. Pastor, organizer, and co-founder of SOIC, he helped turn a church basement into a training
              center that put a generation of Central District residents to work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#timeline" className="btn btn-gold">
                Walk the timeline <ArrowRight size={18} aria-hidden="true" />
              </a>
              <Link href="/alumni/" className="btn btn-ghost">
                Add an SOIC / SVI story
              </Link>
            </div>
          </div>
          <figure className="reveal [animation-delay:150ms]">
            <Photo src="/img/centennial-poster" alt="“We’re not in Heaven yet”: a portrait of Rev. Dr. Samuel B. McKinney in later life on a mosaic of archival photographs" priority className="w-full max-w-md mx-auto rounded-2xl shadow-2xl rotate-[1.5deg]" />
            <figcaption className="text-sm text-white/65 mt-4 text-center">Cover of “We’re Not in Heaven Yet”, Legacy Washington, 2016.</figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap py-20 grid gap-10 lg:grid-cols-3" aria-label="Exhibit chapters">
        {[
          {
            n: "I",
            t: "Mount Zion and the Social Gospel",
            b: "From 1958 McKinney led Mount Zion Baptist Church, preaching the Social Gospel and organizing for jobs, schools and open housing across Seattle.",
          },
          {
            n: "II",
            t: "Building SOIC from a church basement",
            b: "In 1966 SOIC began in Mount Zion’s basement. By 1970 nearly a thousand students had found work, and SOIC built a lasting home on Jackson Street.",
          },
          {
            n: "III",
            t: "Stewardship for the next century",
            b: "The building became SVI and, after 2019, The McKinney Center for Community & Economic Development—owned outright by the CDCPDA.",
          },
        ].map((c) => (
          <article key={c.n} className="border-t-4 border-[var(--color-forest)] pt-6">
            <p className="font-display text-4xl text-[var(--color-gold-ink)]">{c.n}</p>
            <h2 className="text-3xl mt-2">{c.t}</h2>
            <p className="mt-3 text-[var(--color-ink-2)]">{c.b}</p>
          </article>
        ))}
      </section>

      <section id="timeline" className="bg-[var(--color-paper-2)] py-20 scroll-mt-24" aria-labelledby="tl-title">
        <div className="wrap">
          <div className="max-w-2xl mb-10">
            <p className="eyebrow mb-3">Timeline</p>
            <h2 id="tl-title" className="display-lg">
              Every date, with its source
            </h2>
            <p className="lede mt-4">
              History is presented as the CDCPDA directs. Each entry names its source, and anything still being checked is marked, so
              nothing is stated with more certainty than the record supports.
            </p>
          </div>
          <Timeline />
        </div>
      </section>

      <section className="wrap py-20 grid gap-10 lg:grid-cols-2" aria-label="In his words">
        {mckinneyQuotes.map((q) => (
          <figure key={q.text} className="card p-8 md:p-10">
            <blockquote className="font-display text-3xl leading-snug">“{q.text}”</blockquote>
            <figcaption className="mt-5 text-sm text-[var(--color-ink-3)]">
              Rev. Dr. Samuel B. McKinney{q.context ? `, ${q.context.toLowerCase()}` : ""}. {LW}.
            </figcaption>
          </figure>
        ))}
      </section>

      <section className="on-dark bg-[var(--color-forest)] text-[var(--color-paper)] py-20" aria-labelledby="oral">
        <div className="wrap grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="eyebrow mb-3">Oral histories</p>
            <h2 id="oral" className="display-lg">
              A collection built to keep growing
            </h2>
            <p className="lede mt-4">
              Each recording is published with captions, a full transcript and the speaker’s permission. New recordings are added in the
              CMS and appear here and on the timeline automatically.
            </p>
            <ul className="mt-8 grid gap-4">
              {[
                [Mic, "Audio and video", "Hosted on CDCPDA’s own YouTube channel, embedded here"],
                [Captions, "Captions and transcripts", "Required for every recording, for WCAG 2.1 AA"],
                [FileText, "Linked to the timeline", "Tag a recording with a year and it joins the timeline"],
              ].map(([Icon, t, d]) => {
                const I = Icon as typeof Mic;
                return (
                  <li key={t as string} className="flex gap-4">
                    <I className="text-[var(--color-gold)] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      <strong className="block">{t as string}</strong>
                      <span className="text-white/75">{d as string}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="grid gap-4">
            <a href="https://www.youtube.com/@theCDCPDA" rel="noopener" className="group relative block rounded-2xl overflow-hidden">
              <Photo src="/img/interview" alt="Two women recording a conversation in front of a wall of historic photographs" className="w-full aspect-video object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" aria-hidden="true" />
              <span className="absolute bottom-0 p-5">
                <span className="chip chip-gold">Watch on YouTube</span>
                <span className="block font-display text-2xl mt-2">Video by Converge Media on SOIC, SVI and the McKinney Center</span>
              </span>
            </a>
            <a href={BIO_PDF} rel="noopener" className="rounded-2xl bg-white/10 hover:bg-white/15 p-5 flex gap-4 items-center">
              <BookOpen className="text-[var(--color-gold)] shrink-0" aria-hidden="true" />
              <span>
                <strong className="block">Read the biography (PDF)</strong>
                <span className="text-white/75 text-sm">“We’re Not in Heaven Yet”, Legacy Washington, Office of the Secretary of State</span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="wrap py-20" aria-labelledby="cev">
        <h2 id="cev" className="display-lg mb-8">
          Centennial programs
        </h2>
        <CentennialEvents />
      </section>

      <section className="wrap pb-24">
        <div className="rounded-[28px] bg-[var(--color-gold-wash)] p-8 md:p-14 grid gap-6 lg:grid-cols-[1.4fr_1fr] items-center">
          <div>
            <p className="eyebrow mb-3 !text-[var(--color-gold-ink)]">The exhibit isn’t finished</p>
            <h2 className="display-lg">Were you trained at SOIC or SVI? Your story belongs here.</h2>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link href="/alumni/" className="btn btn-primary">
              Share your story <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/donate/?fund=history" className="btn btn-ghost">
              Support the archive
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
