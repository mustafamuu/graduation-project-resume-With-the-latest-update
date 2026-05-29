import type { CV } from "@/lib/store";

export function CVPreview({ cv }: { cv: CV }) {
  return (
    <div
      className="mx-auto w-full max-w-[820px] bg-white p-10 text-[#111] shadow-xl print:shadow-none"
      style={{ fontFamily: "Inter, system-ui, sans-serif", minHeight: 1100 }}
    >
      <header className="flex items-start gap-5 border-b border-neutral-300 pb-4">
        {cv.photo && (
          <img
            src={cv.photo}
            alt={cv.fullName || "Profile"}
            className="h-24 w-24 shrink-0 rounded-full object-cover ring-1 ring-neutral-300"
          />
        )}
        <div className="flex-1">
          <h1 className="text-3xl font-semibold tracking-tight">{cv.fullName || "Your Name"}</h1>
          {cv.title && <div className="mt-1 text-base text-neutral-700">{cv.title}</div>}
          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[12px] text-neutral-600">
            {cv.email && <span>{cv.email}</span>}
            {cv.phone && <span>· {cv.phone}</span>}
            {cv.location && <span>· {cv.location}</span>}
            {cv.website && <span>· {cv.website}</span>}
            {cv.linkedin && <span>· {cv.linkedin}</span>}
          </div>
        </div>
      </header>

      {cv.summary && (
        <Section title="Summary">
          <p className="text-[13px] leading-relaxed text-neutral-800">{cv.summary}</p>
        </Section>
      )}

      {cv.experience.length > 0 && (
        <Section title="Experience">
          <div className="space-y-4">
            {cv.experience.map((e) => (
              <div key={e.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-[13px] font-semibold">
                    {e.role}{e.company && <span className="font-normal"> · {e.company}</span>}
                  </div>
                  <div className="text-[12px] text-neutral-600">
                    {e.start} — {e.end}{e.location ? ` · ${e.location}` : ""}
                  </div>
                </div>
                {e.bullets.filter(Boolean).length > 0 && (
                  <ul className="mt-1 list-disc pl-5 text-[12.5px] leading-relaxed text-neutral-800">
                    {e.bullets.filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Section>
      )}

      {cv.education.length > 0 && (
        <Section title="Education">
          <div className="space-y-3">
            {cv.education.map((ed) => (
              <div key={ed.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-[13px] font-semibold">
                    {ed.degree}{ed.field && `, ${ed.field}`} — {ed.school}
                  </div>
                  <div className="text-[12px] text-neutral-600">{ed.start} — {ed.end}</div>
                </div>
                {ed.details && <div className="text-[12.5px] text-neutral-700">{ed.details}</div>}
              </div>
            ))}
          </div>
        </Section>
      )}

      {cv.projects.length > 0 && (
        <Section title="Projects">
          <div className="space-y-3">
            {cv.projects.map((p) => (
              <div key={p.id}>
                <div className="text-[13px] font-semibold">
                  {p.name}{p.link && <span className="ml-2 font-normal text-neutral-600">({p.link})</span>}
                </div>
                <div className="text-[12.5px] text-neutral-800">{p.description}</div>
                {p.tech && <div className="text-[12px] text-neutral-600">Tech: {p.tech}</div>}
              </div>
            ))}
          </div>
        </Section>
      )}

      {cv.skills.length > 0 && (
        <Section title="Skills">
          <div className="text-[12.5px] leading-relaxed text-neutral-800">
            {cv.skills.join(" · ")}
          </div>
        </Section>
      )}
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-5">
      <h2 className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-700">{title}</h2>
      {children}
    </section>
  );
}
