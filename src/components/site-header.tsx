import Link from "next/link";
import { profile } from "@/content/profile";
import { ThemeToggle } from "./theme-toggle";
import pkg from "../../package.json";

const nav = [
  ["/portfolio", "Portfolio"],
  ["/cv", "CV"],
  ["/now", "Now"],
  ["/uses", "Uses"],
  ["/contact", "Contact"],
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-background/90 px-2 pt-1 backdrop-blur">
      <div className="screen-line-top screen-line-bottom mx-auto flex h-13 max-w-3xl items-center gap-1 border-x border-line pr-2 pl-4">
        <Link href="/" aria-label="Home" className="mr-auto flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid size-7 place-items-center rounded-md bg-navy text-sm font-bold text-accent ring-1 ring-accent/40">RN</span>
          <span className="max-sm:hidden">{profile.name}</span>
        </Link>
        <nav className="flex items-center overflow-x-auto text-sm">
          {nav.map(([href, label]) => (
            <Link key={href} href={href} className="rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:bg-tint hover:text-foreground">
              {label}
            </Link>
          ))}
        </nav>
        <span className="mx-1 h-5 w-px bg-line" aria-hidden />
        <ThemeToggle />
      </div>
    </header>
  );
}

const repo = "https://github.com/rezhanoe/rezhanoe-web";
const sha = process.env.GIT_SHA ?? "dev";
const deps: Record<string, string> = { ...pkg.dependencies, ...pkg.devDependencies };

function Cell({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-background p-4 ${className}`}>
      <p className="mb-2 font-mono text-[11px] tracking-[0.14em] text-muted-foreground uppercase">{label}</p>
      <div className="space-y-1 font-mono text-sm">{children}</div>
    </div>
  );
}

// Colophon: how and where this site is made.
export function SiteFooter() {
  return (
    <footer className="px-2 pb-8">
      <div className="screen-line-top screen-line-bottom mx-auto max-w-3xl border-x border-line">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line px-4 py-5">
          <p className="text-2xl font-bold tracking-tight">rezhanoe<span className="text-accent-2">.</span>com</p>
          <p className="text-sm text-muted-foreground">Built in public, served from a homelab.</p>
        </div>
        <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
          <Cell label="Crafted by"><a href={profile.links.github} className="link">@rezhanoe</a></Cell>
          <Cell label="Build"><a href={sha === "dev" ? repo : `${repo}/commit/${sha}`} className="link">{sha}</a></Cell>
          <Cell label="Date"><p>{process.env.BUILD_DATE ?? "local"}</p></Cell>
          <Cell label="Source"><a href={repo} className="link">GitHub</a></Cell>
          <Cell label="Stack" className="col-span-2">
            {(["next", "react", "tailwindcss", "better-auth", "drizzle-orm"] as const).map((n) => <p key={n}>{n}@{deps[n].replace(/^\^/, "")}</p>)}
          </Cell>
          <Cell label="Hosted on"><p>Proxmox</p><p>Docker</p><p>Cloudflare Tunnel</p></Cell>
          <Cell label="Typeface"><p>Geist</p></Cell>
          <Cell label="Design" className="col-span-2">
            <p>Brand from my LinkedIn banner</p>
            <p>Layout after <a href="https://chanhdai.com" className="link">chanhdai.com</a> (MIT)</p>
          </Cell>
          <Cell label="Links">
            <p><a href={profile.links.linkedin} className="link">LinkedIn</a></p>
            <p><a href={profile.links.whatsapp} className="link">WhatsApp</a></p>
            <p><a href={profile.links.github} className="link">GitHub</a></p>
          </Cell>
          <Cell label="Account">
            <p><Link href="/login" className="link">Sign in</Link></p>
            <p className="text-muted-foreground">© {profile.name}</p>
          </Cell>
        </div>
      </div>
    </footer>
  );
}
