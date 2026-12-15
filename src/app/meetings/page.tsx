import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { NextMeeting } from "@/components/EventBits";
import { MeetingSchedule, RecordsArchive } from "./client";

export const metadata: Metadata = { title: "Meeting Minutes & Agendas" };

export default function Meetings() {
  return (
    <>
      <PageHeader
        eyebrow="Public Authority · Meeting Minutes & Agendas"
        title="The public record of the board"
        crumbs={[{ label: "Public Authority", href: "/doing-business/" }]}
        image="/img/boardroom-elders"
        imageAlt="Community leaders gathered inside The McKinney Center for Community & Economic Development"
        intro={
          <p>
            The board of the Central District Community Preservation & Development Authority (CDCPDA) meets in public on the third
            Wednesday of each month, 6:00 to 8:00 PM, at The McKinney Center for Community & Economic Development. Agendas are posted
            at least 48 hours before each meeting, and minutes once approved.
          </p>
        }
      >
        <Link href="/doing-business/#records" className="btn btn-ghost">
          Request other records
        </Link>
      </PageHeader>

      <section className="wrap py-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]" aria-labelledby="sched">
        <div className="grid gap-6 content-start">
          <div className="card p-7">
            <NextMeeting />
          </div>
          <div className="rounded-2xl bg-[var(--color-gold-wash)] p-6 text-[0.97rem]">
            <h2 className="font-sans font-bold text-base mb-1">Public comment</h2>
            <p>Anyone may speak for up to two minutes at the start of each meeting. Written comments can be sent through the contact form.</p>
            <Link href="/contact/?topic=General%20question#form" className="link text-sm mt-2 inline-block">
              Send a written comment
            </Link>
          </div>
        </div>
        <div>
          <h2 id="sched" className="display-md mb-5">
            Meeting schedule
          </h2>
          <MeetingSchedule />
        </div>
      </section>

      <section id="archive" className="bg-[var(--color-paper-2)] py-20 scroll-mt-24" aria-labelledby="arc">
        <div className="wrap">
          <h2 id="arc" className="display-lg mb-3">
            Search the records archive
          </h2>
          <p className="lede mb-8 max-w-2xl">Agendas, minutes, bylaws, policies and solicitations. Staff add new documents in the CMS, with no developer needed.</p>
          <RecordsArchive />
        </div>
      </section>
    </>
  );
}
