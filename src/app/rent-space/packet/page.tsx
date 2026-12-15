import type { Metadata } from "next";
import { rooms, addOns } from "@/data/rooms";
import { site } from "@/data/site";
import { Logo, SampleTag } from "@/components/ui";
import { PacketActions } from "./actions";

export const metadata: Metadata = { title: "Rental Packet" };

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export default function Packet() {
  return (
    <div className="bg-[var(--color-paper-2)] py-10 print:py-0 print:bg-white">
      <PacketActions />
      <article className="wrap-narrow bg-white shadow-xl print:shadow-none rounded-2xl print:rounded-none p-8 md:p-14 grid gap-10 text-[0.98rem]">
        <header className="flex flex-wrap items-start justify-between gap-6 border-b-4 border-[var(--color-forest)] pb-6">
          <div>
            <Logo className="h-10 w-[150px] mb-5" />
            <h1 className="display-md">Rental Packet</h1>
            <p className="text-[var(--color-ink-2)] mt-1">The McKinney Center for Community & Economic Development</p>
          </div>
          <div className="text-sm text-right text-[var(--color-ink-2)]">
            <p>{site.address}</p>
            <p>{site.cityState}</p>
            <p>{site.email}</p>
            <p className="mt-2">
              <SampleTag>Sample rates</SampleTag>
            </p>
          </div>
        </header>

        <section>
          <h2 className="text-2xl mb-3">About the building</h2>
          <p>
            The McKinney Center for Community &amp; Economic Development is a six-story, 111,000-square-foot building owned by the Central
            District Community Preservation &amp; Development Authority (CDCPDA), a state-chartered public authority. Rental income supports the
            building and the community programs inside it.
          </p>
        </section>

        <section>
          <h2 className="text-2xl mb-3">Rooms and rates</h2>
          <table className="w-full text-left border-collapse">
            <caption className="sr-only">Rooms, capacities and rates</caption>
            <thead>
              <tr className="border-b-2 border-[var(--color-ink)]">
                <th scope="col" className="py-2 pr-3">Room</th>
                <th scope="col" className="py-2 pr-3">Capacity</th>
                <th scope="col" className="py-2 pr-3">Hourly</th>
                <th scope="col" className="py-2 pr-3">Full day</th>
                <th scope="col" className="py-2">Nonprofit hourly</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((r) => (
                <tr key={r.id} className="border-b border-[var(--color-rule)] align-top">
                  <th scope="row" className="py-3 pr-3 font-semibold">
                    {r.name}
                    <span className="block text-sm font-normal text-[var(--color-ink-3)]">{r.features.slice(0, 2).join(", ")}</span>
                  </th>
                  <td className="py-3 pr-3">{r.id === "office-suite" ? "2 to 8" : `${r.seated} seated${r.standing ? `, ${r.standing} standing` : ""}`}</td>
                  <td className="py-3 pr-3">{r.hourly ? money(r.hourly) : "Lease"}</td>
                  <td className="py-3 pr-3">{r.daily ? money(r.daily) : "Monthly"}</td>
                  <td className="py-3">{r.nonprofitHourly ? money(r.nonprofitHourly) : "Quoted"}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-sm text-[var(--color-ink-3)]">
            {`Add-ons: ${addOns.map((a) => `${a.label} ${money(a.price)} ${a.unit}`).join(" · ")}. Nonprofit full-day rate is 20% off.`}
          </p>
        </section>

        <section className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl mb-3">How booking works</h2>
            <ol className="list-decimal pl-5 grid gap-1.5">
              <li>Send an inquiry online or by email.</li>
              <li>Staff confirm availability and send a quote.</li>
              <li>You receive a quote and rental agreement.</li>
              <li>Sign, pay any deposit, and you’re booked.</li>
            </ol>
          </div>
          <div>
            <h2 className="text-2xl mb-3">Getting here</h2>
            <p>
              {`Main entrance: ${site.address}`}
              <br />
              Visitor parking: 2100 S Main St
              <br />
              Tell us about any access needs when you book.
            </p>
          </div>
        </section>

        <footer className="border-t border-[var(--color-rule)] pt-5 text-sm text-[var(--color-ink-3)]">
          Generated from the website’s room data, so the packet always matches the rates online. Concept demo by Skyline Devs.
        </footer>
      </article>
    </div>
  );
}
