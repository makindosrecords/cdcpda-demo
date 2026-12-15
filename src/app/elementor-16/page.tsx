import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Moved: Meeting Minutes & Agendas",
};

// In production this is a server-side 301 redirect. A static concept uses a meta refresh.
export default function OldMinutes() {
  return (
    <section className="wrap-narrow py-24">
      <meta httpEquiv="refresh" content="0;url=/meetings/" />
      <p className="eyebrow mb-3">Redirecting</p>
      <h1 className="display-lg">Meeting Minutes now has a proper home.</h1>
      <p className="lede mt-4">
        The old address <code>/elementor-16/</code> moves to{" "}
        <Link href="/meetings/" className="link">
          Meeting Minutes & Agendas
        </Link>
        . Every old link from the Central District Community Preservation & Development Authority (CDCPDA) site is redirected like this, so
        bookmarks and search results keep working.
      </p>
    </section>
  );
}
