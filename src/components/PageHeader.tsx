import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Photo } from "./ui";
import { StreetGridWatermark } from "./MotionAndGrid";

/**
 * Every page opens with the full organization name on first reference (an RFP requirement).
 * Compact interior hero with immediate first paint (no fade-in delay) so primary tools sit above the fold.
 */
export function PageHeader({
  eyebrow,
  title,
  intro,
  crumbs = [],
  image,
  imageAlt = "",
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  crumbs?: { label: string; href: string }[];
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="grain relative overflow-hidden border-b border-[var(--color-rule)]">
      <StreetGridWatermark />
      <div className={`wrap relative z-10 pt-6 pb-8 md:pt-8 md:pb-10 grid gap-8 ${image ? "lg:grid-cols-[1.35fr_0.85fr] items-center" : ""}`}>
        <div>
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-[var(--color-ink-3)]">
              <li>
                <Link href="/" className="hover:underline">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-1">
                  <ChevronRight size={14} aria-hidden="true" />
                  <Link href={c.href} className="hover:underline">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <p className="eyebrow mb-2">{eyebrow}</p>
          <h1 className="display-lg max-w-4xl">{title}</h1>
          <div className="lede mt-3 max-w-2xl">{intro}</div>
          {children && <div className="mt-5 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          <div className="relative">
            <Photo src={image} alt={imageAlt} priority className="w-full aspect-[16/10] object-cover rounded-[18px] shadow-[var(--shadow-card)]" />
          </div>
        )}
      </div>
    </section>
  );
}
