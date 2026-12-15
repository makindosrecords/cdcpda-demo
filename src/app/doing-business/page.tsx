import type { Metadata } from "next";
import Link from "next/link";
import { FileSearch, Megaphone, Gavel, Scale, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SectionHead } from "@/components/ui";
import { Solicitations, RecordsRequest, VendorAlerts } from "./client";

export const metadata: Metadata = { title: "Doing Business with the CDCPDA" };

export default function DoingBusiness() {
  return (
    <>
      <PageHeader
        eyebrow="Public Authority"
        title="Doing Business with the CDCPDA"
        intro={
          <p>
            As a public authority, the Central District Community Preservation & Development Authority (CDCPDA) buys services openly and
            keeps its records open to the public. Here you’ll find active solicitations, public records, board materials and how to work
            with us at The McKinney Center for Community & Economic Development.
          </p>
        }
      />

      <nav aria-label="On this page" className="wrap -mt-8 relative z-10">
        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            [Megaphone, "Active RFPs", "#rfps"],
            [FileSearch, "Public records", "#records"],
            [Gavel, "Board materials", "/meetings/"],
            [Scale, "For vendors", "#vendors"],
          ].map(([Icon, t, h]) => {
            const I = Icon as typeof Megaphone;
            return (
              <li key={t as string}>
                <a href={h as string} className="card p-5 flex items-center gap-3 font-bold hover:bg-white">
                  <I className="text-[var(--color-green-ink)]" aria-hidden="true" /> {t as string}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <section id="rfps" className="wrap py-20 scroll-mt-28" aria-labelledby="rfp-t">
        <SectionHead id="rfp-t" eyebrow="Procurement" title="Active solicitations" lede="Deadlines update automatically, and closed solicitations move to the archive with their award." />
        <Solicitations />
      </section>

      <section id="records" className="bg-[var(--color-paper-2)] py-20 scroll-mt-28" aria-labelledby="rec-t">
        <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow mb-3">Public records</p>
            <h2 id="rec-t" className="display-lg">
              Request a public record
            </h2>
            <div className="prose-cd mt-5 text-[var(--color-ink-2)]">
              <p>
                Under Washington’s Public Records Act (RCW 42.56), anyone may request records of the CDCPDA. We respond within five
                business days: by providing the records, acknowledging the request with an estimated date, or explaining any exemption.
              </p>
              <p>
                Many records are already online.{" "}
                <Link href="/meetings/#archive" className="link">
                  Search the archive first
                </Link>{" "}
                and you may not need to wait.
              </p>
            </div>
            <ol className="mt-8 grid gap-4">
              {[
                ["1", "Send your request", "Describe the records as specifically as you can."],
                ["2", "Get a tracking number", "Use it in any follow-up."],
                ["3", "Response in five business days", "Records, an estimated date, or an explanation."],
              ].map(([n, t, d]) => (
                <li key={n} className="flex gap-4">
                  <span className="w-10 h-10 shrink-0 rounded-full bg-[var(--color-forest)] text-[var(--color-paper)] grid place-items-center font-display text-lg">{n}</span>
                  <span>
                    <strong className="block">{t}</strong>
                    <span className="text-[var(--color-ink-2)]">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <RecordsRequest />
        </div>
      </section>

      <section id="vendors" className="wrap py-20 scroll-mt-28" aria-labelledby="ven-t">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-3">For vendors</p>
            <h2 id="ven-t" className="display-lg">
              How we buy
            </h2>
            <ul className="mt-6 grid gap-4">
              {[
                ["Open competition", "Solicitations are posted here with their documents, questions and answers, and due dates."],
                ["Questions are shared", "Questions and answers about a solicitation are shared with every vendor who has expressed interest."],
                ["Local and diverse businesses", "Black-owned, women-owned and Central District-based businesses are strongly encouraged to respond."],
                ["Fair evaluation", "Each solicitation lists its evaluation criteria and weights up front."],
              ].map(([t, d]) => (
                <li key={t} className="border-l-4 border-[var(--color-gold)] pl-5">
                  <strong className="block text-lg">{t}</strong>
                  <span className="text-[var(--color-ink-2)]">{d}</span>
                </li>
              ))}
            </ul>
          </div>
          <VendorAlerts />
        </div>
        <div className="mt-14 card p-8 grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <h2 className="display-md">Board materials</h2>
            <p className="text-[var(--color-ink-2)] mt-1">Agendas, approved minutes and bylaws for the public. Board members sign in to the portal for packets.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/meetings/" className="btn btn-primary">
              Minutes & agendas <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/board-portal/" className="btn btn-ghost">
              Board Portal
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
