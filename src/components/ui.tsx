import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export function Logo({ className = "", tone = "forest" }: { className?: string; tone?: "forest" | "paper" }) {
  return (
    <span
      aria-hidden="true"
      className={`block ${className}`}
      style={{
        aspectRatio: "358 / 100",
        backgroundColor: tone === "forest" ? "var(--color-forest)" : "var(--color-paper)",
        WebkitMaskImage: "url(/img/logo-warmwhite.png)",
        maskImage: "url(/img/logo-warmwhite.png)",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
      }}
    />
  );
}

/** Responsive photo from the pre-generated -800 / -1600 WebP pair. */
export function Photo({
  src,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  archival = false,
}: {
  src: string; // path without size suffix, e.g. /img/aerial-green
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  archival?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${src}-800.webp`}
      srcSet={`${src}-800.webp 800w, ${src}-1600.webp 1600w`}
      sizes={sizes}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`${archival ? "archival " : ""}${className}`}
    />
  );
}

export function SampleTag({ children = "Sample" }: { children?: React.ReactNode }) {
  return <span className="sample-tag">{children}</span>;
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  action,
  id,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  action?: { label: string; href: string };
  id?: string;
}) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between mb-10">
      <div className="max-w-2xl">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 id={id} className="display-lg">
          {title}
        </h2>
        {lede && <p className="lede mt-4">{lede}</p>}
      </div>
      {action && (
        <Link href={action.href} className="link inline-flex items-center gap-1.5 shrink-0">
          {action.label} <ArrowRight size={18} aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

export function Success({
  title,
  refNo,
  children,
  onReset,
  resetLabel = "Send another",
}: {
  title: string;
  refNo?: string;
  children?: React.ReactNode;
  onReset?: () => void;
  resetLabel?: string;
}) {
  return (
    <div role="status" className="rounded-2xl border border-[var(--color-green-ink)]/30 bg-[var(--color-green-wash)] p-6 md:p-8">
      <div className="flex items-start gap-3">
        <CheckCircle2 className="text-[var(--color-green-ink)] shrink-0 mt-1" size={28} aria-hidden="true" />
        <div className="grid gap-2">
          <h3 className="text-2xl">{title}</h3>
          {refNo && (
            <p>
              Your reference number is{" "}
              <strong className="font-mono text-lg tracking-wide bg-white/70 px-2 py-0.5 rounded">{refNo}</strong>. Keep it for
              follow-up.
            </p>
          )}
          {children}
          {onReset && (
            <button type="button" onClick={onReset} className="link justify-self-start mt-2">
              {resetLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function ErrorSummary({ errors }: { errors: Record<string, string> }) {
  const list = Object.entries(errors);
  if (!list.length) return null;
  return (
    <div role="alert" tabIndex={-1} id="form-errors" className="rounded-xl border-2 border-[var(--color-clay)] bg-[var(--color-clay-wash)] p-4">
      <p className="font-bold text-[var(--color-clay)]">Please fix {list.length === 1 ? "this" : `these ${list.length}`} before sending:</p>
      <ul className="mt-2 grid gap-1">
        {list.map(([k, v]) => (
          <li key={k}>
            <a className="link" href={`#${k}`}>
              {v}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Small helper for consistent validation. */
export function validate(values: Record<string, string>, rules: Record<string, (v: string) => string | null>) {
  const errors: Record<string, string> = {};
  for (const [k, rule] of Object.entries(rules)) {
    const msg = rule(values[k] ?? "");
    if (msg) errors[k] = msg;
  }
  return errors;
}

export const required = (label: string) => (v: string) => (v.trim() ? null : `Enter ${label}`);
export const email = (v: string) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? null : "Enter a valid email address, like name@example.com");
