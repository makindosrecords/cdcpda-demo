"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Lock, LogOut, FileText, CalendarCheck, ShieldCheck, Users, Download, CheckCircle2, KeyRound } from "lucide-react";
import { useEventSplit } from "@/components/EventBits";
import { fmtDay } from "@/lib/dates";
import { board } from "@/data/people";
import { SampleTag } from "@/components/ui";

const DEMO = { email: "board@cdcpda.org", password: "centennial2026", code: "246810" };

const packets = [
  ["Board packet: December 2026", "42 pages · agenda, CEO report, financials, facilities update", "Packet"],
  ["Draft minutes: November 2026", "For approval at the December meeting", "Draft"],
  ["Financial statements: Q3 2026", "Prepared by the business accountant", "Finance"],
  ["Facilities committee notes", "Building systems and capital priorities", "Committee"],
  ["Website RFP: evaluation scoring sheet", "Confidential until award", "Confidential"],
];

export function Portal() {
  const [step, setStep] = useState<"login" | "mfa" | "in">("login");
  const [v, setV] = useState({ email: "", password: "", code: "" });
  const [err, setErr] = useState("");
  const [rsvp, setRsvp] = useState<"" | "yes" | "no">("");
  const { upcoming } = useEventSplit();
  const next = upcoming.find((e) => e.category === "Public Board Meeting");

  useEffect(() => {
    if (sessionStorage.getItem("cdcpda-portal") === "in") setStep("in");
  }, []);

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (v.email.trim().toLowerCase() !== DEMO.email || v.password !== DEMO.password) {
      setErr("That email and password don’t match a board account. (Use the demo credentials shown.)");
      return;
    }
    setErr("");
    setStep("mfa");
  };
  const verify = (e: React.FormEvent) => {
    e.preventDefault();
    if (v.code.trim() !== DEMO.code) return setErr("That code isn’t right. (Demo code: 246810)");
    setErr("");
    sessionStorage.setItem("cdcpda-portal", "in");
    setStep("in");
  };
  const logout = () => {
    sessionStorage.removeItem("cdcpda-portal");
    setV({ email: "", password: "", code: "" });
    setStep("login");
  };

  if (step !== "in")
    return (
      <section className="grain min-h-[70vh] py-16">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_440px] items-center">
          <div>
            <p className="eyebrow mb-4">Public Authority · Board Portal</p>
            <h1 className="display-xl">Board Portal</h1>
            <p className="lede mt-5 max-w-xl">
              A secure area for board members of the Central District Community Preservation & Development Authority (CDCPDA): meeting
              packets, draft minutes and committee materials that aren’t yet public. Public records are on the{" "}
              <Link href="/meetings/" className="link">
                Minutes & Agendas
              </Link>{" "}
              page.
            </p>
            <ul className="mt-8 grid gap-3 text-[var(--color-ink-2)]">
              <li className="flex gap-3">
                <ShieldCheck className="text-[var(--color-green-ink)] shrink-0" aria-hidden="true" /> Individual accounts with two-step sign-in
              </li>
              <li className="flex gap-3">
                <Users className="text-[var(--color-green-ink)] shrink-0" aria-hidden="true" /> Role-based: board, committee and staff see only their materials
              </li>
              <li className="flex gap-3">
                <KeyRound className="text-[var(--color-green-ink)] shrink-0" aria-hidden="true" /> Staff remove access the day a term ends
              </li>
            </ul>
          </div>

          <div data-tour="portal" className="card p-7 md:p-9">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-11 h-11 rounded-full bg-[var(--color-forest)] text-[var(--color-gold)] grid place-items-center">
                <Lock size={20} aria-hidden="true" />
              </span>
              <h2 className="text-2xl">{step === "login" ? "Sign in" : "Enter your code"}</h2>
            </div>
            {err && (
              <p role="alert" className="mb-4 rounded-lg bg-[var(--color-clay-wash)] text-[var(--color-clay)] font-semibold p-3 text-sm">
                {err}
              </p>
            )}
            {step === "login" ? (
              <form onSubmit={login} noValidate className="grid gap-4">
                <div className="field">
                  <label htmlFor="bp-email">Email</label>
                  <input id="bp-email" type="email" className="input" autoComplete="username" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} />
                </div>
                <div className="field">
                  <label htmlFor="bp-pass">Password</label>
                  <input id="bp-pass" type="password" className="input" autoComplete="current-password" value={v.password} onChange={(e) => setV({ ...v, password: e.target.value })} />
                </div>
                <button className="btn btn-primary">Continue</button>
              </form>
            ) : (
              <form onSubmit={verify} noValidate className="grid gap-4">
                <p className="text-[var(--color-ink-2)] text-sm">We sent a 6-digit code to the phone on file for {v.email}.</p>
                <div className="field">
                  <label htmlFor="bp-code">6-digit code</label>
                  <input id="bp-code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} className="input tracking-[0.4em] text-xl" value={v.code} onChange={(e) => setV({ ...v, code: e.target.value.replace(/\D/g, "") })} />
                </div>
                <button className="btn btn-primary">Verify and sign in</button>
                <button type="button" className="link text-sm" onClick={() => setStep("login")}>
                  Back
                </button>
              </form>
            )}
            <div className="mt-6 rounded-xl border-2 border-dashed border-[var(--color-gold)] bg-[var(--color-gold-wash)]/50 p-4 text-sm">
              <p className="font-bold mb-1">Demo credentials</p>
              <p>
                Email <code className="font-mono">{DEMO.email}</code>
                <br />
                Password <code className="font-mono">{DEMO.password}</code>
                <br />
                Code <code className="font-mono">{DEMO.code}</code>
              </p>
              <button
                type="button"
                className="link mt-2"
                onClick={() => {
                  setV({ email: DEMO.email, password: DEMO.password, code: DEMO.code });
                }}
              >
                Fill them in for me
              </button>
            </div>
          </div>
        </div>
      </section>
    );

  return (
    <section className="py-12">
      <div className="wrap grid gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">Board Portal · Signed in as a board member</p>
            <h1 className="display-lg">Welcome back.</h1>
          </div>
          <button type="button" onClick={logout} className="btn btn-ghost btn-sm">
            <LogOut size={16} aria-hidden="true" /> Sign out
          </button>
        </div>
        <SampleTag>Portal contents are sample materials</SampleTag>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="grid gap-6 content-start">
            {next && (
              <div className="rounded-2xl bg-[var(--color-forest)] text-[var(--color-paper)] on-dark p-7 grid gap-4">
                <p className="eyebrow">Next meeting</p>
                <h2 className="display-md">{fmtDay(next.start)}</h2>
                <p className="text-white/80">6:00 to 8:00 PM · The McKinney Center</p>
                {rsvp ? (
                  <p role="status" className="flex items-center gap-2 font-semibold">
                    <CheckCircle2 className="text-[var(--color-gold)]" aria-hidden="true" />
                    {rsvp === "yes" ? "You’re marked as attending. Quorum count updated." : "You’re marked as absent. The secretary has been notified."}
                  </p>
                ) : (
                  <div className="flex flex-wrap gap-3">
                    <button type="button" onClick={() => setRsvp("yes")} className="btn btn-gold btn-sm">
                      <CalendarCheck size={16} aria-hidden="true" /> I’ll attend
                    </button>
                    <button type="button" onClick={() => setRsvp("no")} className="btn btn-ghost btn-sm">
                      I can’t make it
                    </button>
                  </div>
                )}
              </div>
            )}
            <div className="card p-7">
              <h2 className="text-2xl mb-4">Documents for you</h2>
              <ul className="divide-y divide-[var(--color-rule)]">
                {packets.map(([t, d, tag]) => (
                  <li key={t} className="py-4 flex items-center gap-4">
                    <FileText className="text-[var(--color-green-ink)] shrink-0" aria-hidden="true" />
                    <span className="flex-1">
                      <span className="block font-semibold">{t}</span>
                      <span className="block text-sm text-[var(--color-ink-3)]">{d}</span>
                    </span>
                    <span className={`chip ${tag === "Confidential" ? "chip-clay" : "chip-green"}`}>{tag}</span>
                    <button type="button" className="w-10 h-10 rounded-full hover:bg-[var(--color-paper-2)] grid place-items-center" aria-label={`Download ${t}`}>
                      <Download size={18} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="grid gap-6 content-start">
            <div className="card p-7">
              <h2 className="text-2xl mb-4">Board roster</h2>
              <ul className="grid gap-2 text-[0.96rem]">
                {board
                  .filter((s) => s.name)
                  .map((s) => (
                    <li key={s.position} className="flex justify-between gap-3">
                      <span>{s.name}</span>
                      <span className="text-[var(--color-ink-3)]">{s.office ?? `Pos. ${s.position}`}</span>
                    </li>
                  ))}
              </ul>
            </div>
            <div className="card p-7 grid gap-3">
              <h2 className="text-2xl">Your access</h2>
              <p className="text-[var(--color-ink-2)] text-[0.96rem]">
                Role: <strong>Board member</strong>. You can see packets, drafts and committee notes. Staff manage roles in the CMS, and access
                ends automatically when a term ends.
              </p>
              <p className="text-sm text-[var(--color-ink-3)]">Last sign-in: today, with two-step verification.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
