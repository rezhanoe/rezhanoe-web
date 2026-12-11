import Image from "next/image";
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
          <Image src="/logo.png" alt="" width={28} height={28} priority className="size-7" />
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

export function SiteFooter() {
  const links = [
    ["LinkedIn", profile.links.linkedin],
    ["WhatsApp", profile.links.whatsapp],
    ["Email", `mailto:${profile.email}`],
    ["GitHub", profile.links.github],
  ];
  return (
    <footer className="px-2 pb-8">
      <div className="screen-line-top screen-line-bottom mx-auto max-w-3xl border-x border-line">
        <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-6">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="" width={36} height={36} className="size-9" />
            <div>
              <p className="font-semibold">{profile.name}</p>
              <p className="text-sm text-muted-foreground">{profile.role}</p>
            </div>
          </div>
          <nav aria-label="Contact" className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {links.map(([label, href]) => <a key={label} href={href} className="link">{label}</a>)}
          </nav>
        </div>
        <p className="flex flex-wrap gap-x-3 gap-y-1 border-t border-line px-4 py-3 font-mono text-xs text-muted-foreground">
          <span className="mr-auto">© {profile.name}</span>
          <span>Built in public on a homelab</span>
          <a href={sha === "dev" ? repo : `${repo}/commit/${sha}`} className="link">{sha}</a>
          <Link href="/login" className="link">Sign in</Link>
        </p>
      </div>
    </footer>
  );
}
