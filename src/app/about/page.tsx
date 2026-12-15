import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Photo, SectionHead } from "@/components/ui";
import { site } from "@/data/site";
import { staff } from "@/data/people";

export const metadata: Metadata = { title: "About Us" };

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About Us"
        title={
          <>
            A public authority with one job: <em className="text-[var(--color-green-ink)]">keep the Central District’s future local.</em>
          </>
        }
        intro={
          <p>
            The Central District Community Preservation & Development Authority (CDCPDA) is a state-chartered public organization,
            established by the Washington State Legislature in 2019 to preserve and strengthen Seattle’s historic Central District. We
            own and steward The McKinney Center for Community & Economic Development at 2120 S Jackson St.
          </p>
        }
        image="/img/aerial-skyline"
        imageAlt="Aerial view of the Central District with the downtown Seattle skyline in the distance"
      >
        <Link href="/about/staff-board/" className="btn btn-primary">
          Meet the staff & board <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <Link href="/mckinney-center/" className="btn btn-ghost">
          The McKinney Center
        </Link>
      </PageHeader>

      <section className="wrap py-20 grid gap-12 lg:grid-cols-2" aria-label="Mission and vision">
        <div className="card p-8 md:p-10">
          <p className="eyebrow mb-3">Mission</p>
          <p className="font-display text-2xl md:text-[1.9rem] leading-snug">{site.mission}</p>
        </div>
        <div className="card p-8 md:p-10 bg-[var(--color-gold-wash)] border-[var(--color-gold)]/40">
          <p className="eyebrow mb-3 !text-[var(--color-gold-ink)]">Vision</p>
          <p className="font-display text-2xl md:text-[1.9rem] leading-snug">{site.vision}</p>
        </div>
      </section>

      <section className="wrap pb-20" aria-labelledby="principles">
        <SectionHead id="principles" eyebrow="Guiding principles" title="How we work" />
        <ol className="grid md:grid-cols-3 gap-px bg-[var(--color-rule)] border border-[var(--color-rule)] rounded-2xl overflow-hidden">
          {site.principles.map((p) => (
            <li key={p.n} className="bg-[var(--color-paper)] p-8 grid gap-3 content-start">
              <span className="font-display text-5xl text-[var(--color-green-ink)]">{p.n}</span>
              <h3 className="text-2xl">{p.title}</h3>
              <p className="text-[var(--color-ink-2)]">{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-[var(--color-paper-2)] py-20" aria-labelledby="legacy">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr] items-center">
          <div>
            <p className="eyebrow mb-3">Our legacy</p>
            <h2 id="legacy" className="display-lg">
              From a church basement to a building the community owns.
            </h2>
            <div className="prose-cd mt-6 text-[1.08rem] text-[var(--color-ink-2)]">
              <p>
                In 1966 the Rev. Dr. Samuel Berry McKinney co-founded the Seattle Opportunities Industrialization Center (SOIC) in the
                basement of Mount Zion Baptist Church, to train and uplift African American residents shut out of good jobs. The
                building at 22nd Avenue South and South Jackson Street has been a place of vocational training since 1974, as SOIC and
                later the Seattle Vocational Institute (SVI).
              </p>
              <p>
                The Reverend Dr. Samuel Berry McKinney Coalition was selected to take control of the former SVI property and restore
                what it was built for: pre-apprenticeship training, technology employment training, and a contractor and business
                support center.
              </p>
            </div>
            <Link href="/centennial/" className="link inline-flex items-center gap-1.5 mt-6">
              Read the full history in the Centennial Exhibit <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
          <Photo
            src="/img/boardroom-elders"
            alt="Community elders gathered in a formal wood-paneled room at the McKinney Center"
            className="w-full aspect-[4/3] object-cover rounded-[22px]"
          />
        </div>
      </section>

      <section className="wrap py-20" aria-labelledby="what">
        <SectionHead id="what" eyebrow="What we do" title="Five commitments from our charter" />
        <ul className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
          {site.purposes.map((p, i) => (
            <li key={p} className="card p-6 grid gap-3 content-start">
              <span className="font-display text-3xl text-[var(--color-gold-ink)]">{String(i + 1).padStart(2, "0")}</span>
              <p className="font-semibold leading-snug">{p}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-24" aria-labelledby="team-teaser">
        <div className="card p-8 md:p-12 grid gap-8 lg:grid-cols-[1fr_auto] items-center">
          <div>
            <p className="eyebrow mb-3">Staff & Board</p>
            <h2 id="team-teaser" className="display-md">
              Seven staff, five support specialists, and a 13-seat community board.
            </h2>
            <p className="mt-3 text-[var(--color-ink-2)]">Six board seats are open. Community members can express interest online.</p>
          </div>
          <div className="flex -space-x-3">
            {staff.slice(0, 5).map((p) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={p.name} src={p.photo} alt="" className="w-16 h-16 rounded-full object-cover border-4 border-[#fffdf8]" loading="lazy" />
            ))}
          </div>
          <Link href="/about/staff-board/" className="btn btn-primary justify-self-start lg:col-span-2">
            Meet the team <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
