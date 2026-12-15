import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { EventsBrowser } from "./client";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Events" };

export default function Events() {
  return (
    <>
      <PageHeader
        eyebrow="The McKinney Center · Events"
        title="Events, programs and public meetings"
        crumbs={[{ label: "The McKinney Center", href: "/mckinney-center/" }]}
        intro={
          <p>
            Programs from the Central District Community Preservation & Development Authority (CDCPDA) at The McKinney Center for
            Community & Economic Development and across Seattle, including the McKinney Centennial and monthly public board meetings.
          </p>
        }
      >
        <a href={site.eventbrite} rel="noopener" className="btn btn-ghost">
          Follow us on Eventbrite
        </a>
      </PageHeader>
      <EventsBrowser />
    </>
  );
}
