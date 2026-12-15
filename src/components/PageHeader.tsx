import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Photo } from "./ui";
import { StreetGridWatermark } from "./MotionAndGrid";

/**
 * Unified dark-forest interior hero carrying the homepage's editorial palette,
 * gold accents, and 23rd & Jackson watermark across every interior page.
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
    <section className="on-dark relative overflow-hidden bg-[var(--color-forest)] text-[var(--color-paper)] border-b border-white/10">
      <StreetGridWatermark dark />
      <div
        className={`wrap relative z-10 pt-7 pb-9 md:pt-9 md:pb-11 grid gap-8 ${
          image ? "lg:grid-cols-[1.3fr_0.9fr] items-center" : ""
        }`}
      >
        <div className={image ? "" : "max-w-3xl"}>
          <nav aria-label="Breadcrumb" className="mb-3">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-white/70">
              <li>
                <Link href="/" className="hover:text-white hover:underline">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.href} className="flex items-center gap-1">
                  <ChevronRight size={14} aria-hidden="true" />
                  <Link href={c.href} className="hover:text-white hover:underline">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
          <p className="eyebrow mb-2">{eyebrow}</p>
          <h1 className="display-lg max-w-4xl text-white">{title}</h1>
          <div className="lede mt-3 max-w-2xl">{intro}</div>
          {children && (
            <div className="mt-5 flex flex-wrap gap-3 [&_.btn-primary]:bg-[var(--color-gold)] [&_.btn-primary]:text-[var(--color-ink)] [&_.btn-primary:hover]:bg-[var(--color-gold-hover)]">
              {children}
            </div>
          )}
        </div>
        {image && (
          <div className="relative overflow-hidden rounded-[18px] bg-[var(--color-forest-2)] ring-1 ring-white/15 shadow-2xl">
            <Photo
              src={image}
              alt={imageAlt}
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
        )}
      </div>
    </section>
  );
}
