import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Mail } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SectionHead } from "@/components/ui";
import { staff, support, board, initials } from "@/data/people";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Staff & Board" };

export default function StaffBoard() {
  const filled = board.filter((s) => s.name).length;
  return (
    <>
      <PageHeader
        eyebrow="About Us · Staff & Board"
        title="The people who run the McKinney Center"
        crumbs={[{ label: "About Us", href: "/about/" }]}
        intro={
          <p>
            The Central District Community Preservation & Development Authority (CDCPDA) is run by a small staff and governed by a
            13-seat board of Central District residents, business owners, nonprofit leaders and artists.
          </p>
        }
      />

      <section className="wrap py-20" aria-labelledby="staff">
        <SectionHead id="staff" eyebrow="CDCPDA business team" title="Staff" />
        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {staff.map((p) => (
            <li key={p.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.photo} alt={`Portrait of ${p.name}`} loading="lazy" className="w-full aspect-[4/5] object-cover object-top rounded-2xl bg-[var(--color-paper-2)]" />
              <h3 className="text-xl mt-4">{p.name}</h3>
              <p className="text-[var(--color-ink-2)] text-[0.96rem]">{p.title}</p>
            </li>
          ))}
          <li className="rounded-2xl border-2 border-dashed border-[var(--color-rule)] p-6 grid content-center gap-3 aspect-[4/5]">
            <Mail className="text-[var(--color-green-ink)]" aria-hidden="true" />
            <p className="font-display text-2xl leading-tight">Need to reach someone?</p>
            <Link href="/contact/" className="link">
              Use the contact form and we’ll route it.
            </Link>
          </li>
        </ul>
      </section>

      <section className="bg-[var(--color-paper-2)] py-16" aria-labelledby="support">
        <div className="wrap">
          <h2 id="support" className="display-md mb-8">
            Business support team
          </h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {support.map((p) => (
              <li key={p.name} className="card p-5 flex items-center gap-4">
                <span aria-hidden="true" className="w-12 h-12 shrink-0 rounded-full bg-[var(--color-forest)] text-[var(--color-gold)] grid place-items-center font-display text-lg">
                  {initials(p.name)}
                </span>
                <span>
                  <span className="block font-bold leading-tight">{p.name}</span>
                  <span className="block text-sm text-[var(--color-ink-2)]">{p.title}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap py-20" aria-labelledby="board">
        <SectionHead
          id="board"
          eyebrow="Board of Directors"
          title={`${filled} of 13 seats filled`}
          lede="Each seat represents a part of the Central District. Open seats are listed so community members can see where they could serve."
          action={{ label: "Express interest in a seat", href: "/stay-involved/#serve" }}
        />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {board.map((s) => (
            <li
              key={s.position}
              className={`rounded-2xl p-6 flex gap-4 items-start ${
                s.name ? "card" : "border-2 border-dashed border-[var(--color-gold)]/60 bg-[var(--color-gold-wash)]/40"
              }`}
            >
              <span
                aria-hidden="true"
                className={`w-14 h-14 shrink-0 rounded-full grid place-items-center font-display text-xl ${
                  s.name ? "bg-[var(--color-green-wash)] text-[var(--color-green-ink)]" : "bg-white text-[var(--color-gold-ink)]"
                }`}
              >
                {s.name ? initials(s.name) : s.position}
              </span>
              <div className="grid gap-1">
                <p className="text-sm font-semibold text-[var(--color-ink-3)]">Position {s.position}</p>
                <h3 className="text-xl">{s.name ?? "Open seat"}</h3>
                <p className="text-[var(--color-ink-2)] text-[0.96rem]">{s.category}</p>
                {s.office && <span className="chip chip-dark justify-self-start mt-1">{s.office}</span>}
                {!s.name && (
                  <Link href={`/stay-involved/?seat=${s.position}#serve`} className="link text-sm mt-1">
                    I’m interested in this seat
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12 grid md:grid-cols-2 gap-4">
          <Link href="/meetings/" className="card p-6 flex justify-between items-center gap-4 hover:bg-white">
            <span>
              <span className="block font-display text-2xl">Board meetings are public</span>
              <span className="block text-[var(--color-ink-2)]">Third Wednesday, 6:00 to 8:00 PM, at the McKinney Center.</span>
            </span>
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link href="/board-portal/" className="card p-6 flex justify-between items-center gap-4 hover:bg-white">
            <span>
              <span className="block font-display text-2xl">Board member?</span>
              <span className="block text-[var(--color-ink-2)]">Sign in to the Board Portal for packets and drafts.</span>
            </span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-8 text-sm text-[var(--color-ink-3)]">
          Questions about the board: <a className="link" href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </section>
    </>
  );
}
