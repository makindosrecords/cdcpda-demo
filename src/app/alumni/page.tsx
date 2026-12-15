import type { Metadata } from "next";
import { PenLine, Camera, Users } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { StoryForm, StoryWall } from "./client";

export const metadata: Metadata = { title: "SOIC / SVI Alumni" };

export default function Alumni() {
  return (
    <>
      <PageHeader
        eyebrow="History · SOIC / SVI Alumni"
        title="Trained here. Taught here. Tell us about it."
        crumbs={[{ label: "History", href: "/centennial/" }]}
        intro={
          <p>
            For decades the Seattle Opportunities Industrialization Center (SOIC) and the Seattle Vocational Institute (SVI) trained
            Central District residents for work and for life. The Central District Community Preservation & Development Authority
            (CDCPDA) is gathering those stories for the archive at The McKinney Center for Community & Economic Development.
          </p>
        }
        image="/img/boardroom-elders"
        imageAlt="Community elders gathered in a formal room at the McKinney Center"
      >
        <a href="#share" className="btn btn-primary">
          Share your story
        </a>
        <a href="#wall" className="btn btn-ghost">
          Read alumni stories
        </a>
      </PageHeader>

      <section className="wrap py-16" aria-label="Ways to take part">
        <ul className="grid md:grid-cols-3 gap-5">
          {[
            [PenLine, "Write your story", "A few sentences or a few pages: your program, your instructors, where it led."],
            [Camera, "Add a photo", "Class pictures, certificates, the old building. We’ll ask before we publish."],
            [Users, "Reconnect", "Join the alumni list for reunions, centennial events and oral history recordings."],
          ].map(([Icon, t, d]) => {
            const I = Icon as typeof PenLine;
            return (
              <li key={t as string} className="card p-7 grid gap-3 content-start">
                <I className="text-[var(--color-green-ink)]" aria-hidden="true" />
                <h2 className="text-2xl">{t as string}</h2>
                <p className="text-[var(--color-ink-2)]">{d as string}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="share" className="bg-[var(--color-paper-2)] py-20 scroll-mt-24" aria-labelledby="share-title">
        <div className="wrap grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="eyebrow mb-3">Share your story</p>
            <h2 id="share-title" className="display-lg">
              Reviewed by people, published with your permission
            </h2>
            <p className="lede mt-4">
              Every story goes to a staff review queue first. You choose how you’re credited, or keep it private for the archive only.
            </p>
            <p className="mt-6 rounded-xl bg-white/70 p-4 text-sm">
              <strong>Try the review flow:</strong> submit a story, open the <a href="/admin/#stories" className="link">Staff CMS</a>, approve it,
              then come back. It appears on the story wall and on the centennial timeline.
            </p>
          </div>
          <StoryForm />
        </div>
      </section>

      <section id="wall" className="wrap py-20 scroll-mt-24" aria-labelledby="wall-title">
        <h2 id="wall-title" className="display-lg mb-8">
          Alumni stories
        </h2>
        <StoryWall />
      </section>
    </>
  );
}
