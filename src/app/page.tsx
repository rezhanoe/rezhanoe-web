import Link from "next/link";
import { Briefcase, FileText, Mail, MapPin, Plane } from "lucide-react";
import { Github, Instagram, Linkedin } from "@/components/brand-icons";
import { Scribble } from "@/components/scribble";
import { profile } from "@/content/profile";
import { education, recognition, skills } from "@/content/cv";
import { Divider, ext, Panel, Tag } from "@/components/panel";
import { ProfileHeader } from "@/components/profile-header";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { HireCta } from "@/components/hire-cta";
import { CountUp } from "@/components/motion";
import { projects } from "@/content/projects";

const overview = [
  { icon: Briefcase, text: `${profile.role} at ${profile.employer}` },
  { icon: MapPin, text: profile.location },
  { icon: Plane, text: profile.openTo },
  { icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
];

const socials = [
  { icon: Linkedin, label: "LinkedIn", handle: "in/rezhanoe", href: profile.links.linkedin },
  { icon: Github, label: "GitHub", handle: "@rezhanoe", href: profile.links.github },
  { icon: Instagram, label: "Instagram", handle: "@rezhanoe", href: profile.links.instagram },
  { icon: FileText, label: "CV", handle: "Read online", href: "/cv" },
];

export default function Home() {
  return (
    <>
      <div className="h-6 border-x border-line" aria-hidden />
      <ProfileHeader />
      <Divider />

      <Panel>
        <ul className="space-y-2.5 p-4 text-sm">
          {overview.map(({ icon: Icon, text, href }) => (
            <li key={text} className="flex items-center gap-3">
              <span className="grid size-7 shrink-0 place-items-center rounded-md border border-line bg-card text-muted-foreground"><Icon className="size-3.5" /></span>
              {href ? <a href={href} {...ext(href)} className="link">{text}</a> : text}
            </li>
          ))}
        </ul>
        {/* narrow screens: no gutter, so the note sits in its own line above LinkedIn */}
        <Scribble arrow="down" className="-mt-2 px-4 pb-1 min-[1100px]:hidden">follow me</Scribble>
        <div className="relative grid grid-cols-2 gap-px border-t border-line bg-line md:grid-cols-4">
          {socials.map(({ icon: Icon, label, handle, href }) => (
            <a key={label} href={href} {...ext(href)} data-spotlight className="group flex min-w-0 items-center gap-3 bg-background p-4 transition hover:bg-tint">
              <span className="grid size-10 place-items-center rounded-lg bg-navy text-accent transition group-hover:-translate-y-0.5"><Icon className="size-5" /></span>
              <span className="min-w-0">
                <span className="block font-medium">{label}</span>
                <span className="block truncate font-mono text-xs text-muted-foreground">{handle}</span>
              </span>
            </a>
          ))}
          {/* wide screens: out in the left gutter, pointing into the LinkedIn card */}
          <Scribble arrow="right" className="absolute top-1/2 right-full mr-1 -translate-y-1/2 whitespace-nowrap max-[1099px]:hidden">follow me</Scribble>
        </div>
      </Panel>
      <Divider />

      <Panel title="About" src="src/content/profile.ts">
        <p className="p-4 leading-relaxed text-pretty">{profile.summary}</p>
        <dl className="grid grid-cols-2 border-t border-line sm:grid-cols-4">
          {profile.stats.map((s) => (
            <div key={s.label} className="border-line p-4 not-last:border-r max-sm:nth-[2]:border-r-0 max-sm:nth-[-n+2]:border-b">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-2xl font-bold tracking-tight"><CountUp value={s.value} /></dd>
              <dd className="mt-1 text-xs text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Divider />

      <section aria-labelledby="integrates" className="border-x border-line">
        <h2 id="integrates" className="screen-line-bottom py-3 text-center font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">Systems I Connect</h2>
        <ul className="grid grid-cols-2 sm:grid-cols-3">
          {profile.integrates.map((s) => (
            <li key={s} className="grid h-20 place-items-center border-line text-center text-lg font-semibold tracking-tight text-foreground/80 transition-colors hover:bg-tint hover:text-foreground max-sm:odd:border-r max-sm:nth-[-n+4]:border-b sm:not-nth-[3n]:border-r sm:nth-[-n+3]:border-b">{s}</li>
          ))}
        </ul>
      </section>
      <Divider />

      <Panel title="Experience" src="src/content/cv.ts" action={<Link href="/cv" className="link text-sm text-muted-foreground">Full CV</Link>}>
        <Experience />
      </Panel>
      <Divider />

      <Panel title="Selected Projects" src="src/content/projects.ts" action={<Link href="/portfolio" className="link text-sm text-muted-foreground">All projects</Link>}>
        <Projects limit={4} />
      </Panel>
      <Divider />

      <Panel title="Stack" src="src/content/cv.ts">
        <dl className="divide-y divide-line">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="grid gap-2 p-4 sm:grid-cols-[11rem_1fr]">
              <dt className="text-sm font-medium">{group}</dt>
              <dd className="flex flex-wrap gap-1.5">{items.map((s) => <SkillTag key={s} skill={s} />)}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Divider />

      <Panel title="Education & Recognition" src="src/content/cv.ts">
        <div className="p-4">
          <p className="font-medium">{education.degree}</p>
          <p className="text-sm text-muted-foreground">{education.school} · {education.period}</p>
        </div>
        <ul className="space-y-2 border-t border-line p-4 text-sm">
          {recognition.map((r) => (
            <li key={r} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-2" aria-hidden />{r}</li>
          ))}
        </ul>
      </Panel>
      <Divider />

      <HireCta />
      <div className="h-6 border-x border-line" aria-hidden />
    </>
  );
}

// A skill a project uses gets an amber dot; hover or focus lists those projects.
function SkillTag({ skill }: { skill: string }) {
  const used = projects.filter((p) => p.tags.some((t) => t.toLowerCase() === skill.toLowerCase())).map((p) => p.name);
  if (!used.length) return <Tag>{skill}</Tag>;
  return (
    <span tabIndex={0} className="group/skill relative rounded-md outline-none focus-visible:ring-2 focus-visible:ring-accent">
      <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-card px-1.5 py-0.5 font-mono text-xs transition group-hover/skill:border-accent group-hover/skill:text-foreground group-focus/skill:border-accent">
        <span className="size-1.5 rounded-full bg-accent-2" aria-hidden />
        {skill}
      </span>
      <span role="tooltip" className="pointer-events-none absolute bottom-full left-0 z-20 mb-2 w-56 translate-y-1 rounded-lg border border-line bg-card p-3 text-xs opacity-0 shadow-lg transition group-hover/skill:translate-y-0 group-hover/skill:opacity-100 group-focus/skill:translate-y-0 group-focus/skill:opacity-100">
        <span className="mb-1 block font-mono text-[10px] tracking-wider text-muted-foreground uppercase">Used in</span>
        {used.map((n) => <span key={n} className="block">{n}</span>)}
      </span>
    </span>
  );
}
