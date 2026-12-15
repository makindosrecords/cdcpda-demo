"use client";

import { useState } from "react";
import { ImagePlus } from "lucide-react";
import { useStore, type Story } from "@/lib/store";
import { ErrorSummary, Success, SampleTag, validate, required, email } from "@/components/ui";

const MAX = 1500;
const decades = ["1960s", "1970s", "1980s", "1990s", "2000s", "2010s"];
const credits = ["My full name", "First name and last initial", "Don’t publish my name", "Keep it private, for the archive only"];

export function StoryForm() {
  const { addStory, submit, track } = useStore();
  const [v, setV] = useState({ name: "", email: "", program: "", decade: "", role: "Student", trade: "", text: "", credit: credits[1] });
  const [photo, setPhoto] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [list, setList] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(v, {
      "a-name": () => required("your name")(v.name),
      "a-email": () => email(v.email),
      "a-program": () => (v.program ? null : "Choose SOIC, SVI or both"),
      "a-decade": () => (v.decade ? null : "Choose when you were there"),
      "a-text": () => (v.text.trim().length >= 20 ? null : "Write at least a sentence or two"),
    });
    if (!consent) errs["a-consent"] = "Confirm you agree to the review and publishing terms";
    setErrors(errs);
    if (Object.keys(errs).length) {
      setTimeout(() => document.getElementById("form-errors")?.focus(), 0);
      return;
    }
    const shown =
      v.credit === "My full name" ? v.name : v.credit === "First name and last initial" ? `${v.name.split(" ")[0]} ${(v.name.split(" ")[1] ?? "")[0] ?? ""}.`.trim() : "Name withheld";
    addStory({ name: shown, credit: v.credit, program: v.program as Story["program"], decade: v.decade, role: v.role, trade: v.trade, text: v.text.trim() });
    if (list) submit({ kind: "Newsletter", name: v.name, email: v.email, summary: "Alumni list (from story form)" });
    track("story_submit", { program: v.program, decade: v.decade });
    setDone(true);
  };

  if (done)
    return (
      <Success title="Thank you for sharing" onReset={() => setDone(false)} resetLabel="Share another story">
        <p>Your story is in the staff review queue. We’ll email you before anything is published.</p>
        <p>
          <a href="/admin/#stories" className="link">
            Open the Staff CMS to review it
          </a>{" "}
          (concept demo).
        </p>
      </Success>
    );

  return (
    <form onSubmit={send} noValidate className="card p-6 md:p-8 grid gap-5">
      <ErrorSummary errors={errors} />
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="field">
          <label htmlFor="a-name">Your name</label>
          <input id="a-name" className="input" autoComplete="name" value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} aria-invalid={!!errors["a-name"]} />
          {errors["a-name"] && <p className="error-text">{errors["a-name"]}</p>}
        </div>
        <div className="field">
          <label htmlFor="a-email">Email</label>
          <input id="a-email" type="email" className="input" autoComplete="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} aria-invalid={!!errors["a-email"]} />
          {errors["a-email"] && <p className="error-text">{errors["a-email"]}</p>}
        </div>
      </div>
      <div className="grid sm:grid-cols-3 gap-5">
        <div className="field">
          <label htmlFor="a-program">Program</label>
          <select id="a-program" className="select" value={v.program} onChange={(e) => setV({ ...v, program: e.target.value })} aria-invalid={!!errors["a-program"]}>
            <option value="">Choose</option>
            <option value="SOIC">SOIC</option>
            <option value="SVI">SVI</option>
            <option value="Both">Both</option>
          </select>
          {errors["a-program"] && <p className="error-text">{errors["a-program"]}</p>}
        </div>
        <div className="field">
          <label htmlFor="a-decade">When were you there?</label>
          <select id="a-decade" className="select" value={v.decade} onChange={(e) => setV({ ...v, decade: e.target.value })} aria-invalid={!!errors["a-decade"]}>
            <option value="">Choose</option>
            {decades.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
          {errors["a-decade"] && <p className="error-text">{errors["a-decade"]}</p>}
        </div>
        <div className="field">
          <label htmlFor="a-role">I was a</label>
          <select id="a-role" className="select" value={v.role} onChange={(e) => setV({ ...v, role: e.target.value })}>
            {["Student", "Instructor", "Staff member", "Family member", "Neighbor"].map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="a-trade">
          Program or trade <span className="font-normal text-[var(--color-ink-3)]">(optional)</span>
        </label>
        <input id="a-trade" className="input" placeholder="e.g. welding, office skills, medical assisting" value={v.trade} onChange={(e) => setV({ ...v, trade: e.target.value })} />
      </div>
      <div className="field">
        <label htmlFor="a-text">Your story</label>
        <textarea
          id="a-text"
          className="textarea !min-h-[180px]"
          maxLength={MAX}
          value={v.text}
          onChange={(e) => setV({ ...v, text: e.target.value })}
          aria-invalid={!!errors["a-text"]}
          aria-describedby="a-count"
        />
        <p id="a-count" className="hint" aria-live="polite">
          {`${MAX - v.text.length} characters left`}
        </p>
        {errors["a-text"] && <p className="error-text">{errors["a-text"]}</p>}
      </div>
      <div className="field">
        <span className="label">
          Photo <span className="font-normal text-[var(--color-ink-3)]">(optional, JPG or PNG)</span>
        </span>
        <label className="flex items-center gap-4 rounded-xl border-2 border-dashed border-[var(--color-rule)] p-4 cursor-pointer hover:bg-[var(--color-paper)] focus-within:ring-2 focus-within:ring-[var(--color-green-ink)]">
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt="Preview of your photo" className="w-20 h-20 object-cover rounded-lg" />
          ) : (
            <ImagePlus className="text-[var(--color-green-ink)]" aria-hidden="true" />
          )}
          <span className="font-semibold">{photo ? "Change photo" : "Choose a photo"}</span>
          <input
            type="file"
            accept="image/jpeg,image/png"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) setPhoto(URL.createObjectURL(f));
            }}
          />
        </label>
      </div>
      <fieldset className="grid gap-2">
        <legend className="label mb-1">How should we credit you?</legend>
        {credits.map((c) => (
          <label key={c} className="check">
            <input type="radio" name="credit" checked={v.credit === c} onChange={() => setV({ ...v, credit: c })} />
            {c}
          </label>
        ))}
      </fieldset>
      <label className="check">
        <input type="checkbox" checked={list} onChange={(e) => setList(e.target.checked)} />
        Add me to the SOIC / SVI alumni list for reunions and oral history recordings
      </label>
      <div className="grid gap-1">
        <label className="check" id="a-consent">
          <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={!!errors["a-consent"]} />
          I understand staff review stories before publishing, may lightly edit for length, and will contact me first.
        </label>
        {errors["a-consent"] && <p className="error-text">{errors["a-consent"]}</p>}
      </div>
      <button className="btn btn-primary justify-self-start">Submit for review</button>
    </form>
  );
}

export function StoryWall() {
  const { stories } = useStore();
  const [f, setF] = useState("All");
  const pub = stories.filter((s) => s.status === "published" && (f === "All" || s.program === f || s.program === "Both"));
  return (
    <>
      <div role="group" aria-label="Filter stories" className="seg mb-8">
        {["All", "SOIC", "SVI"].map((x) => (
          <button key={x} type="button" aria-pressed={f === x} onClick={() => setF(x)}>
            {x}
          </button>
        ))}
      </div>
      <ul className="columns-1 md:columns-2 lg:columns-3 gap-5 [&>li]:mb-5" aria-live="polite">
        {pub.map((s) => (
          <li key={s.id} className="break-inside-avoid card p-7 grid gap-3">
            <div className="flex flex-wrap gap-2">
              <span className="chip chip-green">{s.program}</span>
              <span className="chip">{s.decade}</span>
              {s.sample ? <SampleTag /> : <span className="chip chip-gold">New</span>}
            </div>
            <blockquote className="font-display text-xl leading-snug">{`“${s.text}”`}</blockquote>
            <p className="text-sm text-[var(--color-ink-3)]">
              {`${s.name}, ${s.role.toLowerCase()}${s.trade ? `, ${s.trade}` : ""}`}
            </p>
          </li>
        ))}
      </ul>
    </>
  );
}
