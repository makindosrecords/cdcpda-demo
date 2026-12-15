"use client";

import Link from "next/link";
import { FileDown, Printer, ArrowLeft } from "lucide-react";
import { useStore } from "@/lib/store";

export function PacketActions() {
  const { track } = useStore();
  return (
    <div className="wrap-narrow flex flex-wrap items-center justify-between gap-3 mb-6 no-print">
      <Link href="/rent-space/" className="link inline-flex items-center gap-1.5">
        <ArrowLeft size={18} aria-hidden="true" /> Back to Rent Space
      </Link>
      <div className="flex gap-2">
        <a
          href="/downloads/mckinney-center-rental-packet.pdf"
          download
          onClick={() => track("packet_download", { format: "pdf" })}
          className="btn btn-primary btn-sm"
        >
          <FileDown size={16} aria-hidden="true" /> Download PDF
        </a>
        <button
          type="button"
          onClick={() => {
            track("packet_download", { format: "print" });
            window.print();
          }}
          className="btn btn-ghost btn-sm"
        >
          <Printer size={16} aria-hidden="true" /> Print
        </button>
      </div>
    </div>
  );
}
