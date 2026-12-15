import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap-narrow py-24">
      <p className="eyebrow mb-3">Page not found</p>
      <h1 className="display-lg">We couldn’t find that page.</h1>
      <p className="lede mt-4">
        It may have moved in the redesign of the Central District Community Preservation & Development Authority (CDCPDA) site. These are
        the pages people look for most:
      </p>
      <ul className="mt-8 grid sm:grid-cols-2 gap-3">
        {[
          ["Rent Space", "/rent-space/"],
          ["Donate", "/donate/"],
          ["Meeting Minutes & Agendas", "/meetings/"],
          ["Events", "/events/"],
          ["Doing Business", "/doing-business/"],
          ["Contact", "/contact/"],
        ].map(([l, h]) => (
          <li key={h}>
            <Link href={h} className="card p-4 block font-semibold hover:bg-white">
              {l}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
