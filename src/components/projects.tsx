import { ArrowUpRight, Bot, Database, FlaskConical, Globe, Network, Scale, ShieldCheck, Wrench } from "lucide-react";
import { projects } from "@/content/projects";
import { ext, Tag } from "./panel";
import { ProjectArt } from "./project-art";
import { Discussion } from "./discussion";

const icons = [Scale, Network, FlaskConical, Bot, Database, ShieldCheck, Wrench, Globe];

// `discuss` adds likes and comments under each project, keyed /portfolio#<art>.
export function Projects({ limit, discuss }: { limit?: number; discuss?: boolean }) {
  return (
    <ul className="grid sm:grid-cols-2">
      {projects.slice(0, limit).map((p, i) => {
        const Icon = icons[i % icons.length];
        const body = (
          <>
            <ProjectArt art={p.art} />
            <div className="mt-4 flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-md bg-navy text-accent"><Icon className="size-4.5" /></span>
              <h3 className="flex-1 font-semibold leading-snug">{p.name}</h3>
              {p.href && <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-2" />}
            </div>
            <p className="mt-3 flex items-center gap-2 text-sm font-medium text-accent-strong dark:text-accent">
              <span className="size-1.5 rounded-full bg-accent-2" aria-hidden />
              {p.result}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          </>
        );
        const cls = "group block flex-1 p-4 transition";
        return (
          <li key={p.name} id={p.art} className="screen-line-bottom flex scroll-mt-16 flex-col border-line sm:odd:border-r">
            {p.href ? <a href={p.href} {...ext(p.href)} data-spotlight className={cls}>{body}</a> : <div data-spotlight className={cls}>{body}</div>}
            {discuss && (
              <details className="px-4 pb-4">
                <summary className="inline-flex min-h-6 cursor-pointer items-center py-1 text-sm text-muted-foreground hover:text-foreground">Like &amp; comment</summary>
                <Discussion page={`/portfolio#${p.art}`} inline />
              </details>
            )}
          </li>
        );
      })}
    </ul>
  );
}
