import Link from "next/link";
import { profile } from "@/content/profile";
import { ThemeToggle } from "./theme-toggle";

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

export function SiteFooter() {
  return (
    <footer className="px-2 pb-8">
      <div className="screen-line-top screen-line-bottom mx-auto flex max-w-3xl flex-wrap items-center gap-x-4 gap-y-2 border-x border-line px-4 py-5 text-sm text-muted-foreground">
        <span className="mr-auto">© {profile.name} · Built in public on a homelab</span>
        <a href={profile.links.linkedin} className="link">LinkedIn</a>
        <a href={profile.links.github} className="link">GitHub</a>
        <a href="https://github.com/rezhanoe/rezhanoe-web" className="link">Source</a>
        <Link href="/login" className="link">Sign in</Link>
      </div>
    </footer>
  );
}
