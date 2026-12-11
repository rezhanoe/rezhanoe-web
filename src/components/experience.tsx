import { Briefcase, ChevronsUpDown } from "lucide-react";
import { experience } from "@/content/cv";
import { TimelineFill } from "./motion";

// Company with a timeline of positions; each position opens to its achievements.
export function Experience({ openFirst = true, openAll = false }: { openFirst?: boolean; openAll?: boolean }) {
  return (
    <div className="space-y-4 px-4 py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="flex items-center gap-2 text-xl font-semibold">
          <span className="size-2 rounded-full bg-accent-2" aria-hidden />
          Kalbe Group
        </h3>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          Cikarang, Indonesia · 2015 – present
          <span className="relative flex size-2.5" role="img" aria-label="Current employer">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
          </span>
        </p>
      </div>
      <ol className="relative space-y-2 before:absolute before:top-2 before:bottom-2 before:left-3 before:w-px before:bg-line">
        <TimelineFill />
        {experience.map((job, i) => (
          <li key={job.period}>
            <details open={openAll || (openFirst && i === 0)} className="group">
              <summary className="relative flex cursor-pointer list-none gap-3 rounded-md py-2 pr-1 transition-colors hover:bg-tint [&::-webkit-details-marker]:hidden">
                <span className="relative z-1 grid size-6 shrink-0 place-items-center rounded-md border border-line bg-card text-muted-foreground group-open:border-accent group-open:text-accent-strong">
                  <Briefcase className="size-3.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{job.title}</span>
                  <span className="block text-sm text-muted-foreground">{job.org} · <span className="tabular-nums">{job.period}</span></span>
                </span>
                <ChevronsUpDown className="mt-1 size-4 shrink-0 text-muted-foreground" />
              </summary>
              <ul className="mt-1 mb-3 ml-9 list-disc space-y-1.5 pl-4 text-sm leading-relaxed marker:text-accent-2">
                {job.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </details>
          </li>
        ))}
      </ol>
    </div>
  );
}
