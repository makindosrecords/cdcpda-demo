"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Restrained Central District street-grid divider: S Main St, S Jackson St,
 * and 21st / 22nd / 23rd Ave S with a single gold marker at 2120 S Jackson St.
 */
export function StreetGridDivider({
  label = "2120 S Jackson St · 22nd & 23rd Ave S",
  dark = false,
}: {
  label?: string;
  dark?: boolean;
}) {
  const stroke = dark ? "rgba(247,242,232,0.18)" : "rgba(20,32,26,0.14)";
  const textClass = dark ? "text-[var(--color-gold)]" : "text-[var(--color-ink-3)]";

  return (
    <div aria-hidden="true" className="wrap py-2 select-none">
      <div className="relative flex items-center gap-4">
        <svg
          viewBox="0 0 640 36"
          fill="none"
          className="h-9 w-full max-w-[340px] shrink-0"
          preserveAspectRatio="xMinYMid meet"
        >
          {/* East-West streets: S Main St & S Jackson St */}
          <line x1="0" y1="11" x2="640" y2="11" stroke={stroke} strokeWidth="1" />
          <line x1="0" y1="25" x2="640" y2="25" stroke={stroke} strokeWidth="1.5" />
          {/* North-South avenues: 21st, 22nd, 23rd Ave S */}
          <line x1="68" y1="0" x2="68" y2="36" stroke={stroke} strokeWidth="1" />
          <line x1="164" y1="0" x2="164" y2="36" stroke={stroke} strokeWidth="1" />
          <line x1="260" y1="0" x2="260" y2="36" stroke={stroke} strokeWidth="1.5" />
          {/* McKinney Center parcel at 2120 S Jackson St */}
          <rect
            x="104"
            y="13.5"
            width="42"
            height="9"
            rx="1.5"
            fill="var(--color-gold)"
            opacity={dark ? "0.9" : "0.8"}
          />
          <circle cx="260" cy="25" r="3.5" fill="var(--color-green)" />
        </svg>
        <span className={`font-sans text-[0.72rem] font-bold uppercase tracking-[0.16em] whitespace-nowrap ${textClass}`}>
          {label}
        </span>
        <span className="h-px flex-1 bg-[var(--color-rule)] opacity-70" />
      </div>
    </div>
  );
}

/**
 * Quiet background street-grid watermark for interior headers and footer.
 */
export function StreetGridWatermark({
  dark = false,
  align = "right",
}: {
  dark?: boolean;
  align?: "left" | "right";
}) {
  const stroke = dark ? "rgba(242,185,94,0.12)" : "rgba(8,77,54,0.08)";
  const posClass =
    align === "left"
      ? "left-0 -translate-x-[38%] opacity-75"
      : "right-0";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 800 320"
      fill="none"
      className={`pointer-events-none absolute top-0 h-full w-[520px] max-w-[70vw] object-cover ${posClass}`}
      preserveAspectRatio={align === "left" ? "xMinYMid slice" : "xMaxYMid slice"}
    >
      {/* Orthogonal Central District block pattern */}
      <line x1="40" y1="60" x2="800" y2="60" stroke={stroke} strokeWidth="1" />
      <line x1="40" y1="140" x2="800" y2="140" stroke={stroke} strokeWidth="1" />
      <line x1="0" y1="220" x2="800" y2="220" stroke={stroke} strokeWidth="1.6" />
      <line x1="80" y1="285" x2="800" y2="285" stroke={stroke} strokeWidth="1" />

      <line x1="180" y1="0" x2="180" y2="320" stroke={stroke} strokeWidth="1" />
      <line x1="340" y1="0" x2="340" y2="320" stroke={stroke} strokeWidth="1" />
      <line x1="500" y1="0" x2="500" y2="320" stroke={stroke} strokeWidth="1.2" />
      <line x1="660" y1="0" x2="660" y2="320" stroke={stroke} strokeWidth="1.6" />

      {/* Highlighted parcel at 2120 S Jackson St */}
      <rect
        x="352"
        y="152"
        width="136"
        height="56"
        rx="4"
        fill={dark ? "rgba(242,185,94,0.05)" : "rgba(0,168,108,0.08)"}
        stroke={dark ? "rgba(242,185,94,0.22)" : "rgba(0,107,68,0.28)"}
        strokeWidth="1.2"
      />
      <circle cx="660" cy="220" r="4" fill="var(--color-gold)" opacity="0.4" />
    </svg>
  );
}

/**
 * Quiet scroll-triggered count-up numeral. Respects prefers-reduced-motion.
 */
export function CountUp({
  to,
  suffix = "",
  duration = 1100,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(to);
  const ran = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || ran.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      ran.current = true;
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || ran.current) return;
        ran.current = true;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(Math.round(to * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {val.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}
