"use client";

import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const photos = [
  { src: "/img/stairwell-group", alt: "Dozens of community members posed together on the main staircase", album: "Community" },
  { src: "/img/blh-group", alt: "Members and friends of Black Legacy Homeowners gathered on the stairs", album: "Tenants" },
  { src: "/img/boardroom-elders", alt: "Community elders in suits in a wood-paneled room with chandeliers", album: "History" },
  { src: "/img/classroom-group", alt: "A training cohort standing together in a classroom", album: "Programs" },
  { src: "/img/community-portrait", alt: "Four women smiling together at a McKinney Center event", album: "Community" },
  { src: "/img/aerial-green", alt: "The McKinney Center from above, surrounded by trees", album: "Building" },
  { src: "/img/selfie-team", alt: "A group selfie of staff and partners in a hallway lined with photographs", album: "Community" },
  { src: "/img/interview", alt: "Two women in conversation in armchairs before a wall of historic photographs", album: "History" },
  { src: "/img/gala", alt: "Guests gathered at a CDCPDA community gala", album: "Events" },
  { src: "/img/stair-team", alt: "Staff and partners standing on the main staircase", album: "Community" },
  { src: "/img/community-outdoor", alt: "CDCPDA team at an outdoor community fair", album: "Events" },
  { src: "/img/aerial-skyline", alt: "The Central District with the Seattle skyline beyond", album: "Building" },
  { src: "/img/outreach-table", alt: "A CDCPDA outreach table with materials at a community event", album: "Events" },
  { src: "/img/lounge-group", alt: "Community members gathered in a building lounge", album: "Programs" },
];

export function Gallery() {
  const albums = ["All", ...Array.from(new Set(photos.map((p) => p.album)))];
  const [album, setAlbum] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const list = photos.filter((p) => album === "All" || p.album === album);

  useEffect(() => {
    if (open !== null) dlg.current?.showModal();
    else dlg.current?.close();
  }, [open]);

  const cur = open !== null ? list[open] : null;
  return (
    <>
      <div role="group" aria-label="Albums" className="seg mb-8">
        {albums.map((a) => (
          <button key={a} type="button" aria-pressed={album === a} onClick={() => setAlbum(a)}>
            {a}
          </button>
        ))}
      </div>
      <ul className="columns-2 md:columns-3 lg:columns-4 gap-4 [&>li]:mb-4">
        {list.map((p, i) => (
          <li key={p.src} className="break-inside-avoid">
            <button type="button" onClick={() => setOpen(i)} className="block w-full overflow-hidden rounded-xl group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${p.src}-800.webp`} alt={p.alt} loading="lazy" className="w-full transition-transform duration-500 group-hover:scale-[1.03]" />
              <span className="sr-only">Open larger</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dlg}
        onClose={() => setOpen(null)}
        onKeyDown={(e) => {
          if (open === null) return;
          if (e.key === "ArrowRight") setOpen((open + 1) % list.length);
          if (e.key === "ArrowLeft") setOpen((open - 1 + list.length) % list.length);
        }}
        className="m-auto max-w-[min(1100px,94vw)] w-full bg-transparent backdrop:bg-black/85 p-0"
        aria-label="Photo viewer"
      >
        {cur && (
          <figure className="grid gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${cur.src}-1600.webp`} alt={cur.alt} className="w-full max-h-[78vh] object-contain rounded-xl" />
            <figcaption className="flex items-center justify-between gap-4 text-white">
              <span>
                {cur.alt} <span className="text-white/60">· {open! + 1} of {list.length}</span>
              </span>
              <span className="flex gap-2 shrink-0">
                <button type="button" onClick={() => setOpen((open! - 1 + list.length) % list.length)} className="w-11 h-11 rounded-full bg-white/15 grid place-items-center hover:bg-white/25" aria-label="Previous photo">
                  <ChevronLeft aria-hidden="true" />
                </button>
                <button type="button" onClick={() => setOpen((open! + 1) % list.length)} className="w-11 h-11 rounded-full bg-white/15 grid place-items-center hover:bg-white/25" aria-label="Next photo">
                  <ChevronRight aria-hidden="true" />
                </button>
                <button type="button" onClick={() => setOpen(null)} className="w-11 h-11 rounded-full bg-white text-black grid place-items-center" aria-label="Close">
                  <X aria-hidden="true" />
                </button>
              </span>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
