import Link from "next/link";
import { TourButton } from "./Tour";

export function ConceptBar() {
  return (
    <div data-concept-bar className="bg-[var(--color-forest-deep)] text-[var(--color-paper)] text-[0.82rem] on-dark border-b border-white/10">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-1.5">
        <p>
          <strong className="text-[var(--color-gold)] font-bold">Concept demo</strong> by Skyline Devs for the CDCPDA website RFP. Not the
          official CDCPDA website.
        </p>
        <nav aria-label="Concept demo" className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <TourButton className="font-bold text-[var(--color-gold)] underline underline-offset-2 hover:text-white" />
          <Link href="/reviewer-guide/" className="underline underline-offset-2 hover:text-white">
            Reviewer guide
          </Link>
          <Link href="/admin/" className="underline underline-offset-2 hover:text-white">
            Staff CMS
          </Link>
          <Link href="/admin/#analytics" className="underline underline-offset-2 hover:text-white">
            Analytics
          </Link>
        </nav>
      </div>
    </div>
  );
}
