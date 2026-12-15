"use client";

import { useState } from "react";

/**
 * Street-level OpenStreetMap embed for 2120 S Jackson St, Seattle.
 * Disables pointer events by default so page scrolling never gets trapped inside the iframe.
 */
export function SafeMap({ className = "w-full min-h-[280px] h-full" }: { className?: string }) {
  const [interactive, setInteractive] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[var(--color-paper-2)] ${className}`}>
      <iframe
        title="Street-level map of The McKinney Center at 2120 S Jackson St, Seattle"
        src="https://www.openstreetmap.org/export/embed.html?bbox=-122.3052%2C47.5979%2C-122.3007%2C47.6002&layer=mapnik&marker=47.59906%2C-122.30296"
        loading="lazy"
        className={`w-full h-full min-h-[280px] border-0 ${interactive ? "pointer-events-auto" : "pointer-events-none"}`}
      />
      {!interactive ? (
        <button
          type="button"
          onClick={() => setInteractive(true)}
          className="absolute bottom-3 right-3 rounded-full bg-[var(--color-forest)]/90 text-[var(--color-paper)] px-3.5 py-1.5 text-xs font-semibold shadow-md hover:bg-[var(--color-forest)] cursor-pointer"
        >
          Click to pan &amp; zoom map
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setInteractive(false)}
          className="absolute bottom-3 right-3 rounded-full bg-[var(--color-ink)]/85 text-[var(--color-paper)] px-3.5 py-1.5 text-xs font-semibold shadow-md hover:bg-[var(--color-ink)] cursor-pointer"
        >
          Lock map scroll
        </button>
      )}
    </div>
  );
}
