import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Photo } from "./ui";

/**
 * Every page opens with the full organization name on first reference (an RFP requirement).
 * The `intro` prop is where that sentence goes; pages pass it explicitly so the copy reads naturally.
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
    <section className="grain border-b border-[var(--color-rule)]">
      <div className={`wrap pt-8 pb-14 md:pt-10 md:pb-20 grid gap-10 ${image ? "lg:grid-cols-[1.25fr_1fr] items-end" : ""}`}>
        <div className="reveal">
          <nav aria-label="Breadcrumb" className="mb-8">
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
          <p className="eyebrow mb-4">{eyebrow}</p>
          <h1 className="display-xl max-w-4xl">{title}</h1>
          <div className="lede mt-6 max-w-2xl">{intro}</div>
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {image && (
          <div className="relative reveal [animation-delay:120ms]">
            <Photo src={image} alt={imageAlt} priority className="w-full aspect-[4/3] object-cover rounded-[22px] shadow-[var(--shadow-card)]" />
          </div>
        )}
      </div>
    </section>
  );
}
