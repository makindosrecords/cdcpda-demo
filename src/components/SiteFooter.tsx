import Link from "next/link";
import { MapPin, Car, Mail } from "lucide-react";
import { site, ORG_FIRST } from "@/data/site";
import { Logo } from "./ui";
import { NewsletterForm } from "./NewsletterForm";
import { StreetGridWatermark } from "./MotionAndGrid";

const cols = [
  {
    title: "The McKinney Center",
    links: [
      ["The Building", "/mckinney-center/"],
      ["Tenant Directory", "/tenants/"],
      ["Rent Space", "/rent-space/"],
      ["Events", "/events/"],
    ],
  },
  {
    title: "History & Community",
    links: [
      ["Centennial Exhibit", "/centennial/"],
      ["SOIC / SVI Alumni", "/alumni/"],
      ["Media & Gallery", "/media/"],
      ["Stay Involved", "/stay-involved/"],
    ],
  },
  {
    title: "Public Authority",
    links: [
      ["Doing Business", "/doing-business/"],
      ["Minutes & Agendas", "/meetings/"],
      ["Public Records", "/doing-business/#records"],
      ["Board Portal", "/board-portal/"],
    ],
  },
  {
    title: "About",
    links: [
      ["About Us", "/about/"],
      ["Staff & Board", "/about/staff-board/"],
      ["Donate", "/donate/"],
      ["Contact", "/contact/"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer data-site-footer className="on-dark relative overflow-hidden bg-[var(--color-forest)] text-[var(--color-paper)] mt-auto">
      <StreetGridWatermark dark />
      <div className="wrap relative z-10 py-16 grid gap-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] items-start border-b border-white/15 pb-12">
          <div>
            <p className="eyebrow mb-3">The monthly dispatch</p>
            <h2 className="display-md max-w-md">News from The McKinney Center, once a month.</h2>
            <p className="mt-3 text-white/75 max-w-md">
              Events, space openings, board agendas and centennial stories. Sent through Constant Contact. Unsubscribe anytime.
            </p>
          </div>
          <NewsletterForm tone="dark" source="footer" />
        </div>

        <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div className="grid gap-4 content-start">
            <Logo tone="paper" className="h-10 w-[150px]" />
            <p className="text-sm text-white/75 max-w-xs">
              The {ORG_FIRST} is a state-chartered public authority that owns and stewards The McKinney Center for Community &
              Economic Development.
            </p>
            <ul className="grid gap-2 text-sm">
              <li className="flex gap-2">
                <MapPin size={18} aria-hidden="true" className="shrink-0 text-[var(--color-gold)]" />
                <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  {site.address}, {site.cityState}
                </a>
              </li>
              <li className="flex gap-2">
                <Car size={18} aria-hidden="true" className="shrink-0 text-[var(--color-gold)]" />
                <a href={site.parkingMapUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                  Parking: 2100 S Main St
                </a>
              </li>
              <li className="flex gap-2">
                <Mail size={18} aria-hidden="true" className="shrink-0 text-[var(--color-gold)]" />
                <a href={`mailto:${site.email}`} className="hover:underline">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3 className="font-sans text-sm font-bold tracking-wider uppercase text-[var(--color-gold)] mb-4">{c.title}</h3>
              <ul className="grid gap-2.5">
                {c.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-white/85 hover:text-white hover:underline underline-offset-4">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-white/15 pt-8 text-sm text-white/70">
          <p>
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Central District Community Preservation & Development Authority.
            Built to WCAG 2.1 AA.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Social media">
            {site.social.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
