import { ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { Linkedin, Whatsapp } from "./brand-icons";
import { Network } from "./profile-header";
import { ext } from "./panel";

// Closing call to action in the same language as the hero: type on the page, amber light, network line art.
export function HireCta() {
  return (
    <section aria-labelledby="hire" className="screen-line-top screen-line-bottom relative isolate overflow-hidden border-x border-line">
      <div className="absolute -bottom-28 -left-24 -z-10 size-96 rounded-full bg-accent/25 blur-3xl dark:bg-accent/12" aria-hidden />
      <Network className="absolute top-8 right-2 -z-10 w-[40%] max-w-64 -scale-x-100 max-sm:opacity-50 text-accent-strong [mask-image:linear-gradient(to_left,black_40%,transparent)] dark:text-accent" />
      <div className="px-5 pt-12 pb-8 sm:px-8">
        <p className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
          </span>
          Open to new roles
        </p>
        <h2 id="hire" className="mt-4 text-3xl leading-tight font-bold tracking-tight text-balance sm:text-4xl">
          Hiring for integration
          <span className="block bg-linear-to-r from-accent-strong to-accent-2 bg-clip-text text-transparent">or applied AI?</span>
        </h2>
        <p className="mt-3 max-w-md text-muted-foreground">{profile.openTo}. WhatsApp or LinkedIn reach me fastest.</p>
      </div>
      <div className="grid border-t border-line sm:grid-cols-3">
        {[
          { icon: Whatsapp, label: "WhatsApp", sub: "Message me", href: profile.links.whatsapp, primary: true },
          { icon: Linkedin, label: "LinkedIn", sub: "in/rezhanoe", href: profile.links.linkedin },
          { icon: Mail, label: "Email", sub: profile.email, href: `mailto:${profile.email}` },
        ].map(({ icon: Icon, label, sub, href, primary }) => (
          <a key={label} href={href} {...ext(href)} data-spotlight={!primary || undefined} className={`group flex items-center gap-3 border-line p-4 transition max-sm:not-last:border-b sm:not-last:border-r ${primary ? "bg-accent text-navy hover:brightness-105" : "hover:bg-tint"}`}>
            <span className={`grid size-10 place-items-center rounded-lg transition group-hover:-translate-y-0.5 bg-navy text-accent`}><Icon className="size-5" /></span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{label}</span>
              <span className={`block truncate font-mono text-xs ${primary ? "text-navy/70" : "text-muted-foreground"}`}>{sub}</span>
            </span>
            <ArrowUpRight className="size-4 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </a>
        ))}
      </div>
    </section>
  );
}
