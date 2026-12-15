"use client";

/*
  Demo content store.
  In production these collections live in Payload CMS. In the concept they live in the
  browser (localStorage) so a reviewer can edit content in /admin and see the public
  pages change immediately, with no backend.
*/
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { events as seedEvents, type EventItem } from "@/data/events";
import { tenants as seedTenants, type Tenant } from "@/data/tenants";
import { rooms as seedRooms, type Room } from "@/data/rooms";
import { records as seedRecords, type RecordDoc } from "@/data/records";

export type Story = {
  id: string;
  name: string;
  credit: string;
  program: "SOIC" | "SVI" | "Both";
  decade: string;
  role: string;
  trade?: string;
  text: string;
  status: "pending" | "published" | "declined";
  sample?: boolean;
  submitted: string;
};

export type Submission = {
  id: string; // reference number shown to the visitor
  kind: "Rental inquiry" | "Records request" | "Contact" | "Newsletter" | "Event RSVP" | "Tour request" | "Volunteer" | "Board seat interest" | "Tenant listing update";
  name: string;
  email: string;
  summary: string;
  at: string;
  status: "New" | "In progress" | "Closed";
};

export type Hit = { name: string; params?: Record<string, string | number>; at: string };

type State = {
  events: EventItem[];
  tenants: Tenant[];
  rooms: Room[];
  records: RecordDoc[];
  stories: Story[];
  submissions: Submission[];
  analytics: Hit[];
  notice: { on: boolean; text: string };
};

const seedStories: Story[] = [
  {
    id: "s1",
    name: "Sample alum",
    credit: "First name and last initial",
    program: "SOIC",
    decade: "1970s",
    role: "Student",
    trade: "Welding",
    text: "Sample story. In the live site this space holds a reviewed story from a real SOIC or SVI alum, published only with their permission and in the credit style they chose.",
    status: "published",
    sample: true,
    submitted: "2026-11-02",
  },
  {
    id: "s2",
    name: "Sample alum",
    credit: "First name and last initial",
    program: "SVI",
    decade: "1990s",
    role: "Student",
    trade: "Medical assisting",
    text: "Sample story. Alumni can add a photo, the program and decade they attended, and the trade they studied. Staff review every story before it appears here.",
    status: "published",
    sample: true,
    submitted: "2026-11-09",
  },
  {
    id: "s3",
    name: "Sample instructor",
    credit: "Full name",
    program: "Both",
    decade: "1980s",
    role: "Instructor",
    trade: "Office skills",
    text: "Sample story. Stories can be tagged so they also appear on the McKinney Centennial timeline and in the oral history collection.",
    status: "published",
    sample: true,
    submitted: "2026-11-20",
  },
];

const initial: State = {
  events: seedEvents,
  tenants: seedTenants,
  rooms: seedRooms,
  records: seedRecords,
  stories: seedStories,
  submissions: [],
  analytics: [],
  notice: { on: false, text: "The McKinney Center is closed Thursday for the holiday. The board meeting is still on for Wednesday at 6 PM." },
};

const KEY = "cdcpda-concept-v5";

type Ctx = State & {
  ready: boolean;
  set: <K extends keyof State>(key: K, value: State[K]) => void;
  submit: (s: Omit<Submission, "id" | "at" | "status">) => Submission;
  addStory: (s: Omit<Story, "id" | "status" | "submitted">) => Story;
  track: (name: string, params?: Hit["params"]) => void;
  reset: () => void;
};

const StoreContext = createContext<Ctx | null>(null);

const prefix: Record<Submission["kind"], string> = {
  "Rental inquiry": "RENT",
  "Records request": "PRR",
  Contact: "MSG",
  Newsletter: "NEWS",
  "Event RSVP": "RSVP",
  "Tour request": "TOUR",
  Volunteer: "VOL",
  "Board seat interest": "SEAT",
  "Tenant listing update": "TEN",
};

function refNumber(kind: Submission["kind"]) {
  const y = new Date().getFullYear();
  const n = Math.floor(1000 + Math.random() * 9000);
  return `${prefix[kind]}-${y}-${n}`;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...initial, ...JSON.parse(raw) });
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }, [state, ready]);

  const set = useCallback(<K extends keyof State>(key: K, value: State[K]) => {
    setState((s) => ({ ...s, [key]: value }));
  }, []);

  const track = useCallback((name: string, params?: Hit["params"]) => {
    const hit: Hit = { name, params, at: new Date().toISOString() };
    // GA4 would receive this through gtag/dataLayer in production.
    (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: name, ...params });
    setState((s) => ({ ...s, analytics: [hit, ...s.analytics].slice(0, 200) }));
  }, []);

  const submit = useCallback((s: Omit<Submission, "id" | "at" | "status">) => {
    const sub: Submission = { ...s, id: refNumber(s.kind), at: new Date().toISOString(), status: "New" };
    setState((st) => ({ ...st, submissions: [sub, ...st.submissions] }));
    return sub;
  }, []);

  const addStory = useCallback((s: Omit<Story, "id" | "status" | "submitted">) => {
    const story: Story = { ...s, id: `st-${Date.now()}`, status: "pending", submitted: new Date().toISOString() };
    setState((st) => ({ ...st, stories: [story, ...st.stories] }));
    return story;
  }, []);

  const reset = useCallback(() => {
    localStorage.removeItem(KEY);
    setState(initial);
  }, []);

  const value = useMemo(() => ({ ...state, ready, set, submit, addStory, track, reset }), [state, ready, set, submit, addStory, track, reset]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
