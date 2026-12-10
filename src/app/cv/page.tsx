import type { Metadata } from "next";
import { education, experience, recognition, skills } from "@/content/cv";

export const metadata: Metadata = { title: "CV" };

export default function CV() {
  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center gap-4">
        <h1 className="mr-auto text-3xl font-bold">Experience</h1>
        <a href="/cv.pdf" download className="rounded bg-foreground px-4 py-2 text-sm text-background">Download PDF</a>
      </div>

      <section className="space-y-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">Kalbe Group · Cikarang, Indonesia · 2015 – present</p>
        {experience.map((job) => (
          <article key={job.period}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-semibold">{job.title}</h2>
              <span className="text-sm text-muted">{job.period}</span>
            </div>
            <p className="text-sm italic text-muted">{job.org}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm marker:text-accent">
              {job.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </article>
        ))}
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Skills</h2>
        <dl className="space-y-3">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <dt className="text-sm font-medium">{group}</dt>
              <dd className="mt-1 flex flex-wrap gap-1.5">
                {items.map((s) => <span key={s} className="rounded bg-line px-2 py-0.5 text-xs">{s}</span>)}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Education</h2>
        <p className="font-medium">{education.degree}</p>
        <p className="text-sm text-muted">{education.school} · {education.period}</p>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-semibold">Speaking & recognition</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm marker:text-accent">
          {recognition.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </section>
    </div>
  );
}
