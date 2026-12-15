"use client";

import { useEffect, useState } from "react";
import { Heart, ExternalLink, ShieldCheck, Mail, RefreshCw, ArrowLeft } from "lucide-react";
import { useStore } from "@/lib/store";
import { site } from "@/data/site";

const funds = [
  ["needed", "Where it’s needed most"],
  ["building", "Preserving the McKinney Center building"],
  ["history", "McKinney Centennial and history programs"],
  ["training", "Workforce training and education"],
] as const;

const impact: Record<number, string> = {
  20: "opens a room, free, for a neighborhood group’s meeting",
  45: "keeps a learner at a workstation in the Digital Skills Lab",
  120: "records and transcribes an elder’s story for the centennial archive",
  250: "funds a month of upkeep on one floor of the 1974 building",
};

export function GiveBuilder() {
  const { track } = useStore();
  const [cadence, setCadence] = useState<"monthly" | "once">("monthly");
  const [amount, setAmount] = useState<number>(45);
  const [other, setOther] = useState("");
  const [fund, setFund] = useState<string>("needed");
  const [honor, setHonor] = useState(false);
  const [honoree, setHonoree] = useState("");
  const [handoff, setHandoff] = useState(false);

  useEffect(() => {
    const f = new URLSearchParams(window.location.search).get("fund");
    if (f && funds.some(([k]) => k === f)) setFund(f);
  }, []);

  const value = other ? Number(other) || 0 : amount;
  const dest = cadence === "monthly" ? { name: "Classy", url: site.giving.monthly } : { name: "Seattle Parks Foundation", url: site.giving.oneTime };
  const fundLabel = funds.find(([k]) => k === fund)![1];

  if (handoff)
    return (
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 items-start">
        <div className="card p-8 md:p-10" role="region" aria-labelledby="handoff-title">
          <button type="button" onClick={() => setHandoff(false)} className="link inline-flex items-center gap-1.5 mb-6">
            <ArrowLeft size={18} aria-hidden="true" /> Change my gift
          </button>
          <p className="eyebrow mb-2">One more step</p>
          <h2 id="handoff-title" className="display-md">
            You’re continuing to {dest.name} to finish your ${value} {cadence === "monthly" ? "monthly " : ""}gift.
          </h2>
          <ul className="mt-6 grid gap-4">
            <li className="flex gap-3">
              <ShieldCheck className="text-[var(--color-green-ink)] shrink-0" aria-hidden="true" />
              <span>
                {cadence === "monthly"
                  ? "Classy is the secure giving platform the CDCPDA uses for monthly donors. The page carries the CDCPDA name and campaign."
                  : "Seattle Parks Foundation processes one-time gifts to the CDCPDA through its project page."}{" "}
                Card details are entered there and never touch this website.
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="text-[var(--color-green-ink)] shrink-0" aria-hidden="true" />
              <span>You’ll get an emailed receipt from {dest.name} right away, and a thank-you from the CDCPDA.</span>
            </li>
            {cadence === "monthly" && (
              <li className="flex gap-3">
                <RefreshCw className="text-[var(--color-green-ink)] shrink-0" aria-hidden="true" />
                <span>Change or cancel your monthly gift anytime from the link in your receipt.</span>
              </li>
            )}
          </ul>
          <p className="mt-6 rounded-xl bg-[var(--color-paper-2)] p-4 text-sm">
            Your choice, <strong>{fundLabel}</strong>
            {honor && honoree ? `, in honor of ${honoree}` : ""}, is passed along so the gift is recorded correctly.
          </p>
          <a
            href={dest.url}
            rel="noopener"
            target="_blank"
            onClick={() => track("donate_handoff", { platform: dest.name, cadence, value, fund })}
            className="btn btn-primary mt-6"
          >
            Continue to {dest.name} <ExternalLink size={17} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <p className="mt-3 text-sm text-[var(--color-ink-3)]">Concept demo: this opens CDCPDA’s real giving page. No gift is made unless you complete it there.</p>
        </div>
        <aside className="rounded-2xl bg-[var(--color-gold-wash)] p-7">
          <h3 className="text-xl">Why two giving partners?</h3>
          <p className="mt-2 text-[var(--color-ink-2)]">
            The current site sends donors to Classy and Seattle Parks Foundation without explaining either. This page tells donors which
            one they’re going to and why, before they leave. Which partner handles which gift is confirmed with CDCPDA in discovery.
          </p>
        </aside>
      </div>
    );

  return (
    <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-start">
      <form
        className="card p-6 md:p-10 grid gap-8"
        onSubmit={(e) => {
          e.preventDefault();
          if (value < 1) return;
          track("donate_start", { cadence, value, fund });
          setHandoff(true);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      >
        <div role="group" aria-label="How often" className="grid grid-cols-2 gap-2 p-1.5 rounded-full bg-[var(--color-paper-2)]">
          {(["monthly", "once"] as const).map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cadence === c}
              onClick={() => setCadence(c)}
              className="min-h-12 rounded-full font-bold transition-colors aria-pressed:bg-[var(--color-forest)] aria-pressed:text-[var(--color-paper)]"
            >
              {c === "monthly" ? "Give monthly" : "Give once"}
            </button>
          ))}
        </div>

        <fieldset>
          <legend className="label mb-3">Amount</legend>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[20, 45, 120, 250].map((a) => (
              <button
                key={a}
                type="button"
                aria-pressed={!other && amount === a}
                onClick={() => {
                  setAmount(a);
                  setOther("");
                }}
                className="min-h-16 rounded-2xl border-2 border-[var(--color-rule)] font-display text-2xl hover:border-[var(--color-ink-3)] aria-pressed:border-[var(--color-forest)] aria-pressed:bg-[var(--color-green-wash)]"
              >
                ${a}
              </button>
            ))}
          </div>
          <div className="field mt-4 max-w-xs">
            <label htmlFor="g-other">Other amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold" aria-hidden="true">
                $
              </span>
              <input id="g-other" inputMode="numeric" className="input !pl-8" value={other} onChange={(e) => setOther(e.target.value.replace(/[^\d]/g, ""))} />
            </div>
          </div>
        </fieldset>

        <div className="field">
          <label htmlFor="g-fund">Direct my gift to</label>
          <select id="g-fund" className="select" value={fund} onChange={(e) => setFund(e.target.value)}>
            {funds.map(([k, l]) => (
              <option key={k} value={k}>
                {l}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-3">
          <label className="check">
            <input type="checkbox" checked={honor} onChange={(e) => setHonor(e.target.checked)} />
            Give in honor or memory of someone
          </label>
          {honor && (
            <div className="field">
              <label htmlFor="g-honoree">Their name</label>
              <input id="g-honoree" className="input" value={honoree} onChange={(e) => setHonoree(e.target.value)} />
            </div>
          )}
        </div>

        <button className="btn btn-primary text-lg min-h-14" disabled={value < 1}>
          <Heart size={20} aria-hidden="true" /> Continue: ${value || 0}
          {cadence === "monthly" ? " a month" : ""}
        </button>
      </form>

      <aside className="lg:sticky lg:top-32 rounded-[24px] bg-[var(--color-forest)] on-dark text-[var(--color-paper)] p-8 grid gap-4" aria-live="polite">
        <p className="eyebrow">Your gift</p>
        <p className="font-display text-6xl text-[var(--color-gold)]">
          ${value || 0}
          <span className="text-2xl text-white/70">{cadence === "monthly" ? "/mo" : ""}</span>
        </p>
        <p className="text-lg">
          {impact[value] ? (
            <>
              {cadence === "monthly" ? "Every month, this " : "This "}
              {impact[value]}.
            </>
          ) : (
            <>Every dollar goes to {fundLabel.toLowerCase()}.</>
          )}
        </p>
        {cadence === "monthly" && value > 0 && (
          <p className="text-white/75 border-t border-white/15 pt-4">That’s ${value * 12} over a year of steady support.</p>
        )}
        <p className="text-sm text-white/65">Impact figures are samples for the demo. You finish on {dest.name}.</p>
      </aside>
    </div>
  );
}
