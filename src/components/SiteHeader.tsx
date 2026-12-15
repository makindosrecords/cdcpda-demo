"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, Heart, KeyRound, Megaphone } from "lucide-react";
import { nav } from "@/data/site";
import { Logo } from "./ui";
import { useStore } from "@/lib/store";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState<number | null>(null);
  const [drawer, setDrawer] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const { notice } = useStore();

  useEffect(() => {
    setOpen(null);
    setDrawer(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setDrawer(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
  }, [drawer]);

  const isActive = (href: string, items: { href: string }[]) =>
    items.some((i) => i.href.split("#")[0] !== "/" && pathname.startsWith(i.href.split("#")[0])) || pathname.startsWith(href);

  return (
    <header data-site-header className="sticky top-0 z-50 bg-[var(--color-paper)]/95 backdrop-blur border-b border-[var(--color-rule)]">
      {notice.on && (
        <div className="bg-[var(--color-gold)] text-[var(--color-ink)]">
          <p className="wrap flex items-center gap-2 py-2 text-sm font-semibold">
            <Megaphone size={16} aria-hidden="true" className="shrink-0" />
            {notice.text}
          </p>
        </div>
      )}
      <div className="hidden lg:block border-b border-[var(--color-rule)]/70 text-[0.85rem] text-[var(--color-ink-2)]">
        <div className="wrap flex items-center justify-between py-1.5">
          <p>
            The McKinney Center · 2120 S Jackson St, Seattle · Visitor parking at 2100 S Main St
          </p>
          <ul className="flex items-center gap-5">
            <li>
              <Link className="hover:text-[var(--color-green-ink)] hover:underline" href="/doing-business/">
                Doing Business
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--color-green-ink)] hover:underline" href="/meetings/">
                Minutes & Agendas
              </Link>
            </li>
            <li>
              <Link className="hover:text-[var(--color-green-ink)] hover:underline" href="/doing-business/#records">
                Public Records
              </Link>
            </li>
            <li>
              <Link className="inline-flex items-center gap-1 font-semibold hover:text-[var(--color-green-ink)]" href="/board-portal/">
                <KeyRound size={14} aria-hidden="true" /> Board Portal
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="wrap flex items-center justify-between gap-6 h-[72px]">
        <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="CDCPDA home">
          <Logo className="h-9 sm:h-10" />
        </Link>

        <nav ref={navRef} aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((g, i) => (
              <li key={g.label} className="relative">
                <button
                  type="button"
                  aria-expanded={open === i}
                  aria-controls={`menu-${i}`}
                  onClick={() => setOpen(open === i ? null : i)}
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 font-semibold text-[0.95rem] transition-colors hover:bg-[var(--color-paper-2)] ${
                    isActive(g.href, g.items) ? "text-[var(--color-green-ink)]" : ""
                  }`}
                >
                  {g.label}
                  <ChevronDown size={16} aria-hidden="true" className={`transition-transform ${open === i ? "rotate-180" : ""}`} />
                </button>
                <div
                  id={`menu-${i}`}
                  hidden={open !== i}
                  className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+10px)] w-[340px] card p-2 reveal"
                >
                  <ul>
                    {g.items.map((it) => (
                      <li key={it.href}>
                        <Link
                          href={it.href}
                          aria-current={pathname === it.href ? "page" : undefined}
                          className="block rounded-lg px-3.5 py-2.5 hover:bg-[var(--color-paper-2)] aria-[current=page]:bg-[var(--color-green-wash)]"
                        >
                          <span className="block font-semibold">{it.label}</span>
                          {it.desc && <span className="block text-sm text-[var(--color-ink-3)]">{it.desc}</span>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/rent-space/" className="btn btn-ghost btn-sm hidden sm:inline-flex">
            Rent Space
          </Link>
          <Link href="/donate/" className="btn btn-primary btn-sm">
            <Heart size={16} aria-hidden="true" /> Donate
          </Link>
          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full hover:bg-[var(--color-paper-2)]"
            aria-expanded={drawer}
            aria-controls="mobile-menu"
            onClick={() => setDrawer(!drawer)}
          >
            {drawer ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span className="sr-only">{drawer ? "Close menu" : "Open menu"}</span>
          </button>
        </div>
      </div>

      {drawer && (
        <div id="mobile-menu" className="lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-72px)] bg-[var(--color-paper)] overflow-y-auto border-t border-[var(--color-rule)]">
          <nav aria-label="Mobile" className="wrap py-6 grid gap-6 pb-32">
            <div className="grid grid-cols-2 gap-2">
              <Link href="/rent-space/" className="btn btn-ghost">
                Rent Space
              </Link>
              <Link href="/stay-involved/#newsletter" className="btn btn-ghost">
                Newsletter
              </Link>
            </div>
            {nav.map((g) => (
              <div key={g.label}>
                <p className="eyebrow mb-2">{g.label}</p>
                <ul className="grid">
                  {g.items.map((it) => (
                    <li key={it.href}>
                      <Link href={it.href} className="flex justify-between items-center py-3 border-b border-[var(--color-rule)] text-lg font-semibold">
                        {it.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Link href="/board-portal/" className="btn btn-primary">
              <KeyRound size={18} aria-hidden="true" /> Board Portal
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
