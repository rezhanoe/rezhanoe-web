import Image from "next/image";
import Link from "next/link";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

export default function Home() {
  return (
    <div className="space-y-14">
      <section className="flex flex-col-reverse gap-8 sm:flex-row sm:items-center">
        <div className="flex-1 space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">{profile.name}</h1>
          <p className="text-lg text-accent">{profile.headline}</p>
          <p className="leading-relaxed text-muted">{profile.summary}</p>
          <div className="flex flex-wrap gap-3 pt-2 text-sm">
            <Link href="/cv" className="rounded bg-foreground px-4 py-2 text-background">View CV</Link>
            <a href={profile.links.linkedin} className="rounded border border-line px-4 py-2">LinkedIn</a>
            <a href={profile.links.github} className="rounded border border-line px-4 py-2">GitHub</a>
          </div>
        </div>
        <Image src={profile.photo} alt={`Photo of ${profile.name}`} width={160} height={160} priority className="size-40 rounded-full object-cover ring-4 ring-accent/40" />
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {profile.stats.map((s) => (
          <div key={s.label} className="rounded border border-line bg-card p-3">
            <div className="text-xl font-bold">{s.value}</div>
            <div className="text-xs text-muted">{s.label}</div>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Selected work</h2>
        {projects.slice(0, 3).map((p) => (
          <div key={p.name}>
            <h3 className="font-medium">{p.name}</h3>
            <p className="text-sm text-muted">{p.summary}</p>
          </div>
        ))}
        <Link href="/portfolio" className="text-sm text-accent">All projects →</Link>
      </section>
    </div>
  );
}
