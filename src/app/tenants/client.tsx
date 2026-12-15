"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ExternalLink, Building, ArrowRight } from "lucide-react";
import { useStore } from "@/lib/store";

export function TenantBrowser() {
  const { tenants } = useStore();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const [floor, setFloor] = useState("All");
  const cats = ["All", ...Array.from(new Set(tenants.map((t) => t.category)))];
  const floors = [
    ["All", "All floors"],
    ["1", "Floor 1"],
    ["3", "Floor 3"],
    ["Roof", "Rooftop"],
  ];

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return tenants.filter(
      (t) =>
        (cat === "All" || t.category === cat) &&
        (floor === "All" || t.floor === floor) &&
        (!s || `${t.name} ${t.suite} ${t.description} ${t.category}`.toLowerCase().includes(s)),
    );
  }, [tenants, q, cat, floor]);

  return (
    <div className="grid gap-8">
      <div className="card p-5 md:p-6 grid gap-5">
        <div className="field">
          <label htmlFor="t-search">Search by name, suite or service</label>
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-ink-3)]" size={20} aria-hidden="true" />
            <input id="t-search" type="search" className="input !pl-11" placeholder="Try “reentry”, “homeowners” or “309”" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
        </div>
        <div className="grid md:grid-cols-[1fr_auto] gap-5">
          <div role="group" aria-label="Filter by type" className="seg">
            {cats.map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Filter by floor" className="seg">
            {floors.map(([v, l]) => (
              <button key={v} type="button" aria-pressed={floor === v} onClick={() => setFloor(v)}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p aria-live="polite" className="font-semibold text-[var(--color-ink-2)]">
        {`Showing ${list.length} of ${tenants.length} organizations`}
      </p>

      {list.length === 0 ? (
        <div className="card p-10 text-center">
          <p className="font-display text-2xl">No organizations match.</p>
          <button
            type="button"
            className="link mt-2"
            onClick={() => {
              setQ("");
              setCat("All");
              setFloor("All");
            }}
          >
            Clear search and filters
          </button>
        </div>
      ) : (
        <ul className="grid md:grid-cols-2 gap-5">
          {list.map((t) => (
            <li key={t.id} className="card p-6 md:p-7 grid gap-3 content-start">
              <div className="flex flex-wrap items-center gap-2">
                <span className="chip chip-green">{t.category}</span>
                <span className="chip">
                  <Building size={13} aria-hidden="true" /> {`${t.suite}${t.floor !== "Roof" ? ` · Floor ${t.floor}` : ""}`}
                </span>
              </div>
              <h2 className="text-2xl">{t.name}</h2>
              <p className="text-[var(--color-ink-2)]">{t.description}</p>
              {t.url && (
                <a href={t.url} rel="noopener" className="link inline-flex items-center gap-1.5 text-[0.95rem] justify-self-start">
                  Visit website <ExternalLink size={15} aria-hidden="true" />
                  <span className="sr-only">{`for ${t.name} (opens their site)`}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      )}

      <div className="grid md:grid-cols-2 gap-5 mt-6">
        <div className="rounded-2xl bg-[var(--color-forest)] text-[var(--color-paper)] on-dark p-8 grid gap-3">
          <p className="eyebrow">Prospective tenants</p>
          <h2 className="display-md">Want your organization here?</h2>
          <p className="text-white/80">Office suites lease monthly for nonprofits and small businesses.</p>
          <div className="flex flex-wrap gap-3 mt-2">
            <Link href="/rent-space/#inquiry" className="btn btn-gold">
              Ask about a suite <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link href="/mckinney-center/#tour" className="btn btn-ghost">
              Tour the building
            </Link>
          </div>
        </div>
        <div className="card p-8 grid gap-3">
          <p className="eyebrow">Current tenants</p>
          <h2 className="display-md">Keep your listing current</h2>
          <p className="text-[var(--color-ink-2)]">Send a new description, logo or website and our team will update your public directory listing.</p>
          <Link href="/contact/?topic=Tenant%20listing%20update#form" className="btn btn-ghost justify-self-start mt-2">
            Update my listing
          </Link>
        </div>
      </div>
    </div>
  );
}
