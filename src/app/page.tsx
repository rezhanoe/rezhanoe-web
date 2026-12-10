import Link from "next/link";
import { ArrowRight, Briefcase, FileText, Mail, MapPin, Plane } from "lucide-react";
import { Github, Linkedin } from "@/components/brand-icons";
import { profile } from "@/content/profile";
import { education, recognition, skills } from "@/content/cv";
import { Divider, Panel, Tag } from "@/components/panel";
import { ProfileHeader } from "@/components/profile-header";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";

const overview = [
  { icon: Briefcase, text: `${profile.role} at ${profile.employer}` },
  { icon: MapPin, text: profile.location },
  { icon: Plane, text: profile.openTo },
  { icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
];

const socials = [
  { icon: Linkedin, label: "LinkedIn", handle: "in/rezhanoe", href: profile.links.linkedin },
  { icon: Github, label: "GitHub", handle: "@rezhanoe", href: profile.links.github },
  { icon: FileText, label: "CV", handle: "rezhanoe.com/cv", href: "/cv" },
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
              {href ? <a href={href} className="link">{text}</a> : text}
            </li>
          ))}
        </ul>
        <div className="grid border-t border-line sm:grid-cols-3">
          {socials.map(({ icon: Icon, label, handle, href }) => (
            <a key={label} href={href} className="group flex items-center gap-3 border-line p-4 transition hover:bg-tint max-sm:border-b sm:not-last:border-r">
              <span className="grid size-10 place-items-center rounded-lg bg-navy text-accent transition group-hover:-translate-y-0.5"><Icon className="size-5" /></span>
              <span>
                <span className="block font-medium">{label}</span>
                <span className="block font-mono text-xs text-muted-foreground">{handle}</span>
              </span>
            </a>
          ))}
        </div>
      </Panel>
      <Divider />

      <Panel title="About">
        <p className="p-4 leading-relaxed text-pretty">{profile.summary}</p>
        <dl className="grid grid-cols-2 border-t border-line sm:grid-cols-4">
          {profile.stats.map((s) => (
            <div key={s.label} className="border-line p-4 not-last:border-r max-sm:nth-[2]:border-r-0 max-sm:nth-[-n+2]:border-b">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-2xl font-bold tracking-tight">{s.value}</dd>
              <dd className="mt-1 text-xs text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Divider />

      <section aria-labelledby="integrates" className="border-x border-line">
        <h2 id="integrates" className="screen-line-bottom py-3 text-center font-mono text-xs tracking-[0.18em] text-muted-foreground uppercase">Systems I connect</h2>
        <ul className="grid grid-cols-2 sm:grid-cols-3">
          {profile.integrates.map((s) => (
            <li key={s} className="grid h-20 place-items-center border-line text-center text-lg font-semibold tracking-tight text-foreground/80 transition-colors hover:bg-tint hover:text-foreground max-sm:odd:border-r max-sm:nth-[-n+4]:border-b sm:not-nth-[3n]:border-r sm:nth-[-n+3]:border-b">{s}</li>
          ))}
        </ul>
      </section>
      <Divider />

      <Panel title="Experience" action={<Link href="/cv" className="link text-sm text-muted-foreground">Full CV</Link>}>
        <Experience />
      </Panel>
      <Divider />

      <Panel title="Selected work" action={<Link href="/portfolio" className="link text-sm text-muted-foreground">All projects</Link>}>
        <Projects limit={4} />
      </Panel>
      <Divider />

      <Panel title="Stack">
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

      <Panel title="Education & recognition">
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

      <Panel>
        <Link href="/contact" className="group flex items-center justify-between gap-4 bg-navy p-6 text-white transition hover:bg-[#13254a]">
          <span>
            <span className="block text-xl font-semibold">Hiring for integration or applied AI?</span>
            <span className="block text-sm text-white/70">LinkedIn or WhatsApp is the fastest way to reach me.</span>
          </span>
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-navy transition group-hover:translate-x-1"><ArrowRight className="size-5" /></span>
        </Link>
      </Panel>
      <div className="h-6 border-x border-line" aria-hidden />
    </>
  );
}
