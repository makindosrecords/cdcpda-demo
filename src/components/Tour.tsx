"use client";

/*
  Reviewer tour. Opt-in, never opens on its own. A docked panel that never covers the page,
  moves between pages, highlights the real element, and can perform the demo actions itself
  (change a rate in the CMS, submit and approve a story) so reviewers see the round-trip.
*/
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, X, Wand2, Check } from "lucide-react";
import { useStore } from "@/lib/store";

type Action = { label: string; done: string; run: (s: ReturnType<typeof useStore>) => void };
type Step = { path: string; target: string; title: string; body: string; action?: Action };

const SAMPLE_STORY = "SOIC gave me my first trade and my first paycheck. I still walk past the building on Jackson and tell my grandkids that’s where it started.";

const steps: Step[] = [
  {
    path: "/",
    target: '[data-tour="hero"]',
    title: "Their building, their words",
    body: "The first screen shows the McKinney Center the way the CDCPDA photographs it, beside Rev. McKinney’s own words about building it. The full organization name comes first, as the RFP requires on every page.",
  },
  {
    path: "/",
    target: '[data-tour="doors"]',
    title: "A door for every visitor",
    body: "Donors, renters, records seekers and alumni each get a direct path. Below that, the next board meeting and the open RFP deadline update themselves from today’s date.",
  },
  {
    path: "/rent-space/",
    target: "#rooms",
    title: "Find a room in seconds",
    body: "Filter by group size and use. Every room shows its capacity and rates, then the estimator and inquiry form return a reference number. Rooms and rates are samples until CDCPDA supplies the real ones.",
  },
  {
    path: "/admin/#rooms",
    target: '[data-tour="cms"]',
    title: "Staff edit without a developer",
    body: "This is the staff editor (Payload, in the proposal). Let the tour change the Jackson Street Hall rate, then we’ll check the public page.",
    action: {
      label: "Set Jackson Street Hall to $110/hr",
      done: "Rate saved and published",
      run: (s) => s.set("rooms", s.rooms.map((r) => (r.id === "jackson-street-hall" ? { ...r, hourly: 110 } : r))),
    },
  },
  {
    path: "/rent-space/",
    target: '[data-tour="room-jackson-street-hall"]',
    title: "Already live",
    body: "The new rate is on the Rent Space page, in the estimator and in the rental packet. One change, made once by staff, updates everywhere.",
  },
  {
    path: "/alumni/",
    target: "#share",
    title: "Alumni stories, reviewed first",
    body: "SOIC and SVI alumni share stories with a photo and their choice of credit. Nothing publishes until staff approve it. Let the tour submit one.",
    action: {
      label: "Submit a sample story",
      done: "Story sent to the review queue",
      run: (s) => {
        if (!s.stories.some((x) => x.text === SAMPLE_STORY))
          s.addStory({ name: "Tour sample, R. J.", credit: "First name and last initial", program: "SOIC", decade: "1970s", role: "Student", trade: "Machine shop", text: SAMPLE_STORY });
      },
    },
  },
  {
    path: "/admin/#stories",
    target: '[data-tour="cms"]',
    title: "Staff approve it",
    body: "The story is waiting in the moderation queue. Approve it and it publishes to the story wall and the centennial timeline.",
    action: {
      label: "Approve the story",
      done: "Approved and published",
      run: (s) => s.set("stories", s.stories.map((x) => (x.text === SAMPLE_STORY ? { ...x, status: "published" } : x))),
    },
  },
  {
    path: "/centennial/#timeline",
    target: "#timeline",
    title: "History, with its sources",
    body: "Every date names its source, and anything still being checked is flagged. Approved alumni voices join the timeline under SOIC & SVI. Scroll down to find the story you just approved.",
  },
  {
    path: "/board-portal/",
    target: '[data-tour="portal"]',
    title: "A real Board Portal",
    body: "Individual accounts with two-step sign-in and role-based documents. Use “Fill them in for me” to sign in and RSVP to the next meeting.",
  },
  {
    path: "/reviewer-guide/#audit",
    target: "#audit",
    title: "What we found, and fixed",
    body: "A first pass of the Phase 1 audit: 14 issues on the current site, each linked to the page that fixes it. The RFP coverage table above maps every requirement to a working page.",
  },
];

const KEY = "cdcpda-tour";
const TourCtx = createContext<{ start: () => void } | null>(null);
export const useTour = () => useContext(TourCtx)!;

export function TourProvider({ children }: { children: React.ReactNode }) {
  const store = useStore();
  const router = useRouter();
  const pathname = usePathname();
  const [i, setI] = useState<number | null>(null);
  const [did, setDid] = useState<Record<number, boolean>>({});
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = sessionStorage.getItem(KEY);
    if (saved !== null) setI(Number(saved));
  }, []);

  useEffect(() => {
    if (i === null) sessionStorage.removeItem(KEY);
    else sessionStorage.setItem(KEY, String(i));
  }, [i]);

  // Highlight the step's target once its page is showing.
  useEffect(() => {
    document.querySelectorAll(".tour-target").forEach((el) => el.classList.remove("tour-target"));
    if (i === null) return;
    const step = steps[i];
    if (pathname !== step.path.split("#")[0]) return;
    let tries = 0;
    const t = setInterval(() => {
      const el = document.querySelector(step.target);
      if (el || ++tries > 30) {
        clearInterval(t);
        if (el) {
          el.classList.add("tour-target");
          el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: el.getBoundingClientRect().height > window.innerHeight * 0.55 ? "start" : "center" });
        }
      }
    }, 100);
    return () => clearInterval(t);
  }, [i, pathname]);

  const go = useCallback(
    (n: number) => {
      if (n < 0 || n >= steps.length) return;
      setI(n);
      const target = steps[n].path;
      const here = window.location.pathname + window.location.hash;
      const [p, h] = target.split("#");
      if (here === target) {
        // already there
      } else if (window.location.pathname === p && h) {
        window.location.hash = h; // fires hashchange, which the CMS tabs listen for
      } else router.push(target);
      setTimeout(() => panel.current?.querySelector<HTMLElement>("h2")?.focus(), 50);
    },
    [router],
  );

  const start = useCallback(() => {
    setDid({});
    go(0);
  }, [go]);
  const end = useCallback(() => {
    setI(null);
    document.querySelectorAll(".tour-target").forEach((el) => el.classList.remove("tour-target"));
  }, []);

  useEffect(() => {
    if (i === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") end();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [i, end]);

  const step = i !== null ? steps[i] : null;
  const last = i === steps.length - 1;

  return (
    <TourCtx.Provider value={{ start }}>
      {children}
      {step && i !== null && (
        <div
          ref={panel}
          role="region"
          aria-label="Reviewer tour"
          className="no-print fixed z-[60] inset-x-3 bottom-3 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[410px] rounded-2xl bg-[var(--color-ink)] text-[var(--color-paper)] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.55)] on-dark"
        >
          <div className="h-1.5 rounded-t-2xl bg-white/10 overflow-hidden" aria-hidden="true">
            <div className="h-full bg-[var(--color-gold)] transition-[width] duration-500" style={{ width: `${((i + 1) / steps.length) * 100}%` }} />
          </div>
          <div className="p-5 sm:p-6 grid gap-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[var(--color-gold)]" aria-live="polite">
                Tour · {i + 1} of {steps.length}
              </p>
              <button type="button" onClick={end} className="w-9 h-9 -mr-2 rounded-full grid place-items-center hover:bg-white/10" aria-label="Exit tour">
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <h2 tabIndex={-1} className="font-display text-2xl leading-tight outline-none">
              {step.title}
            </h2>
            <p className="text-[0.95rem] text-white/80 leading-relaxed">{step.body}</p>
            {step.action &&
              (did[i] ? (
                <p role="status" className="flex items-center gap-2 font-semibold text-[var(--color-green)]">
                  <Check size={18} aria-hidden="true" /> {step.action.done}
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    step.action!.run(store);
                    setDid({ ...did, [i]: true });
                  }}
                  className="btn btn-gold btn-sm justify-self-start"
                >
                  <Wand2 size={16} aria-hidden="true" /> {step.action.label}
                </button>
              ))}
            <div className="flex items-center justify-between gap-3 pt-2">
              <button type="button" onClick={() => go(i - 1)} disabled={i === 0} className="btn btn-ghost btn-sm disabled:opacity-40">
                <ArrowLeft size={16} aria-hidden="true" /> Back
              </button>
              {last ? (
                <button type="button" onClick={end} className="btn btn-gold btn-sm">
                  Finish tour
                </button>
              ) : (
                <button type="button" onClick={() => go(i + 1)} className="btn btn-gold btn-sm">
                  Next <ArrowRight size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </TourCtx.Provider>
  );
}

export function TourButton({ className = "", children = "Take the 2-minute tour" }: { className?: string; children?: React.ReactNode }) {
  const { start } = useTour();
  return (
    <button type="button" onClick={start} className={className}>
      {children}
    </button>
  );
}
