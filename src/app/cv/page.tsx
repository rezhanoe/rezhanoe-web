import type { Metadata } from "next";
import { Linkedin } from "@/components/brand-icons";
import { profile } from "@/content/profile";
import { education, recognition, skills } from "@/content/cv";
import { Divider, ext, PageTitle, Panel, Tag } from "@/components/panel";
import { Experience } from "@/components/experience";

export const metadata: Metadata = { title: "CV", description: "Experience, skills and education of Rezha Nugraha, Software & Integration Engineer in pharmaceutical manufacturing.", alternates: { canonical: "/cv" } };

export default function CV() {
  return (
    <>
      <PageTitle title="Curriculum Vitae" lead="Eleven years of GxP manufacturing IT, from business analyst to system owner." />
      <Panel>
        <a href={profile.links.linkedin} {...ext(profile.links.linkedin)} className="group flex items-center gap-3 p-4 transition hover:bg-tint">
          <span className="grid size-10 place-items-center rounded-lg bg-navy text-accent transition group-hover:-translate-y-0.5"><Linkedin className="size-5" /></span>
          <span>
            <span className="block font-medium">Need a PDF for your hiring system?</span>
            <span className="block text-sm text-muted-foreground">Message me on LinkedIn and I will send one tailored to the role.</span>
          </span>
        </a>
      </Panel>
      <Divider />
      <Panel title="Experience" src="src/content/cv.ts">
        <Experience openAll />
      </Panel>
      <Divider />
      <Panel title="Skills" src="src/content/cv.ts">
        <dl className="divide-y divide-line">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="grid gap-2 p-4 sm:grid-cols-[11rem_1fr]">
              <dt className="text-sm font-medium">{group}</dt>
              <dd className="flex flex-wrap gap-1.5">{items.map((s) => <Tag key={s}>{s}</Tag>)}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Divider />
      <Panel title="Education" src="src/content/cv.ts">
        <div className="p-4">
          <p className="font-medium">{education.degree}</p>
          <p className="text-sm text-muted-foreground">{education.school} · {education.period}</p>
        </div>
      </Panel>
      <Divider />
      <Panel title="Speaking & Recognition" src="src/content/cv.ts">
        <ul className="space-y-2 p-4 text-sm">
          {recognition.map((r) => (
            <li key={r} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-2" aria-hidden />{r}</li>
          ))}
        </ul>
      </Panel>
      <div className="h-6 border-x border-line" aria-hidden />
    </>
  );
}
