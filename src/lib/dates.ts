"use client";
import { useEffect, useState } from "react";

// A fixed reference used for the static HTML; replaced with the real clock after hydration,
// so the calendar, RFP deadlines and "next meeting" stay correct whenever the demo is opened.
const BUILD_NOW = new Date("2026-12-14T12:00:00-08:00").getTime();

export function useNow() {
  const [now, setNow] = useState(BUILD_NOW);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

// Event times are stored as Pacific local time without an offset.
export const toDate = (iso: string) => new Date(iso.length <= 10 ? `${iso}T00:00:00-08:00` : `${iso}:00-08:00`);

const tz = { timeZone: "America/Los_Angeles" } as const;

export const fmtDay = (iso: string) => toDate(iso).toLocaleDateString("en-US", { ...tz, weekday: "long", month: "long", day: "numeric", year: "numeric" });
export const fmtDate = (iso: string) => toDate(iso).toLocaleDateString("en-US", { ...tz, month: "long", day: "numeric", year: "numeric" });
export const fmtShort = (iso: string) => toDate(iso).toLocaleDateString("en-US", { ...tz, month: "short", day: "numeric" });
export const fmtMonth = (iso: string) => toDate(iso).toLocaleDateString("en-US", { ...tz, month: "short" });
export const fmtDayNum = (iso: string) => toDate(iso).toLocaleDateString("en-US", { ...tz, day: "numeric" });
export const fmtWeekday = (iso: string) => toDate(iso).toLocaleDateString("en-US", { ...tz, weekday: "short" });
export const fmtTime = (iso: string) => toDate(iso).toLocaleTimeString("en-US", { ...tz, hour: "numeric", minute: "2-digit" });

export function fmtRange(start: string, end?: string) {
  return end ? `${fmtTime(start)} to ${fmtTime(end)}` : fmtTime(start);
}

export const AGENDA_LEAD_HOURS = 48;

export function agendaPostDate(meetingIso: string) {
  const post = new Date(toDate(meetingIso).getTime() - AGENDA_LEAD_HOURS * 3600_000);
  return post.toLocaleDateString("en-US", { ...tz, month: "long", day: "numeric", year: "numeric" });
}

export function daysUntil(iso: string, now: number) {
  const targetDay = new Date(`${iso.slice(0, 10)}T00:00:00-08:00`).getTime();
  const nowStr = new Date(now).toLocaleDateString("en-CA", tz); // YYYY-MM-DD in Pacific time
  const todayStart = new Date(`${nowStr}T00:00:00-08:00`).getTime();
  return Math.round((targetDay - todayStart) / 86_400_000);
}

export function relDays(iso: string, now: number) {
  const d = daysUntil(iso, now);
  if (d <= 0) return "today";
  if (d === 1) return "tomorrow";
  return `in ${d} days`;
}

export function icsFor(e: { id: string; title: string; start: string; end?: string; venue: string; summary: string }) {
  const utc = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const stamp = (iso: string) => utc(toDate(iso));
  const endStamp = e.end ? stamp(e.end) : utc(new Date(toDate(e.start).getTime() + 2 * 3600_000));
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//CDCPDA//Concept//EN",
    "BEGIN:VEVENT",
    `UID:${e.id}@cdcpda.org`,
    `DTSTAMP:${utc(new Date())}`,
    `DTSTART:${stamp(e.start)}`,
    `DTEND:${endStamp}`,
    `SUMMARY:${e.title}`,
    `LOCATION:${e.venue}`,
    `DESCRIPTION:${e.summary}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return "data:text/calendar;charset=utf-8," + encodeURIComponent(lines.join("\r\n"));
}
