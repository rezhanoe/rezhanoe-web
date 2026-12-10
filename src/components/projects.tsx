import { ArrowUpRight, FlaskConical, Network, Scale, Server, Wrench, Globe } from "lucide-react";
import { projects } from "@/content/projects";
import { Tag } from "./panel";

const icons = [Scale, FlaskConical, Network, Wrench, Globe, Server];

export function Projects({ limit }: { limit?: number }) {
  return (
    <ul className="grid sm:grid-cols-2">
      {projects.slice(0, limit).map((p, i) => {
        const Icon = icons[i % icons.length];
        const body = (
          <>
            <div className="flex items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-md bg-navy text-accent"><Icon className="size-4.5" /></span>
              <h3 className="flex-1 font-semibold leading-snug">{p.name}</h3>
              {p.href && <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-2" />}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          </>
        );
        const cls = "group block h-full p-4 transition hover:bg-tint";
        return (
          <li key={p.name} className="screen-line-bottom border-line sm:odd:border-r">
            {p.href ? <a href={p.href} className={cls}>{body}</a> : <div className={cls}>{body}</div>}
          </li>
        );
      })}
    </ul>
  );
}
