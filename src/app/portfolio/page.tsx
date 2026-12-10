import { Discussion } from "@/components/discussion";
import type { Metadata } from "next";
import { projects } from "@/content/projects";

export const metadata: Metadata = { title: "Portfolio" };

export default function Portfolio() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Portfolio</h1>
      <p className="text-muted">Work systems are internal to Kalbe Group, so they are described here without code or screenshots.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <article key={p.name} className="rounded border border-line bg-card p-5">
            <h2 className="font-semibold">{p.href ? <a href={p.href} className="hover:text-accent">{p.name} ↗</a> : p.name}</h2>
            <p className="mt-2 text-sm text-muted">{p.summary}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <li key={t} className="rounded bg-line px-2 py-0.5 text-xs">{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <Discussion page="/portfolio" />
    </div>
  );
}
