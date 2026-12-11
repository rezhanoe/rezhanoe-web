import Image from "next/image";
import Link from "next/link";
import { profile } from "@/content/profile";
import { Suspense } from "react";
import { unstable_rethrow } from "next/navigation";
import { LogIn } from "lucide-react";
import { getSession, isOwner } from "@/lib/auth";
import { Github } from "./brand-icons";
import { ext } from "./panel";
import { ThemeToggle } from "./theme-toggle";
import { published } from "@/content/posts";

const nav = [
  ["/portfolio", "Portfolio"],
  ["/cv", "CV"],
  ["/blog", "Blog"],
  ["/now", "Now"],
  ["/uses", "Uses"],
  ["/contact", "Contact"],
].filter(([href]) => href !== "/blog" || published.length > 0); // no empty blog in the menu

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 overflow-x-clip bg-background/90 px-2 pt-1 backdrop-blur">
      <div className="screen-line-top screen-line-bottom mx-auto flex h-13 max-w-3xl items-center gap-1 border-x border-line pr-2 pl-4">
        <Link href="/" aria-label="Home" className="mr-auto flex items-center gap-2 font-semibold tracking-tight">
          <Image src="/logo.png" alt="" width={28} height={28} priority className="size-7" />
          <span className="max-sm:hidden">{profile.name}</span>
        </Link>
        <nav aria-label="Main" className="flex min-w-0 items-center overflow-x-auto text-sm [scrollbar-width:none]">
          {nav.map(([href, label]) => (
            <Link key={href} href={href} className="rounded-md px-2 py-1.5 text-muted-foreground transition-colors hover:bg-tint hover:text-foreground">
              {label}
            </Link>
          ))}
        </nav>
        <span className="mx-1 h-5 w-px bg-line" aria-hidden />
        <ThemeToggle />
        <Suspense fallback={<SignInLink />}>
          <Account />
        </Suspense>
      </div>
    </header>
  );
}

const repo = "https://github.com/rezhanoe/rezhanoe-web";
const sha = process.env.GIT_SHA ?? "dev";

function SignInLink() {
  return (
    <Link href="/login" className="ml-1 flex h-9 items-center gap-1.5 rounded-md border border-line px-2.5 text-sm font-medium transition hover:border-accent hover:bg-tint active:scale-95">
      <LogIn className="size-4" />
      <span className="max-sm:sr-only">Sign in</span>
    </Link>
  );
}

// Guests sign in to like and comment; the owner gets the lab.
async function Account() {
  // A database hiccup must never take the header (and so every page) down.
  const session = await getSession().catch((e) => {
    unstable_rethrow(e); // let Next.js prerender signals through
    return null;
  });
  if (!session) return <SignInLink />;
  const owner = isOwner(session.user);
  const { name, image } = session.user;
  return (
    <Link href="/login" title={`Signed in as ${name} · account and sign out`} className="ml-1 flex h-9 items-center gap-2 rounded-md border border-line pr-2.5 pl-1 text-sm transition hover:border-accent hover:bg-tint">
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element -- OAuth avatar on a remote host
        <img src={image} alt="" className="size-7 rounded" />
      ) : (
        <span className="grid size-7 place-items-center rounded bg-navy text-xs font-bold text-accent">{name.slice(0, 1)}</span>
      )}
      <span className="max-sm:sr-only">{owner ? "Owner" : "Guest"}</span>
    </Link>
  );
}

export function SiteFooter() {
  const links = [
    ["LinkedIn", profile.links.linkedin],
    ["WhatsApp", profile.links.whatsapp],
    ["Email", `mailto:${profile.email}`],
    ["GitHub", profile.links.github],
    ["Instagram", profile.links.instagram],
  ];
  return (
    <footer className="overflow-x-clip px-2 pb-8">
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
            {links.map(([label, href]) => <a key={label} href={href} {...ext(href)} className="link">{label}</a>)}
          </nav>
        </div>
        <p className="flex flex-wrap gap-x-3 gap-y-1 border-t border-line px-4 py-3 font-mono text-xs text-muted-foreground">
          <span className="mr-auto">© {profile.name}</span>
          <span>Built in public, shipped by CI</span>
          <a href={sha === "dev" ? repo : `${repo}/commit/${sha}`} {...ext(repo)} aria-label={`Source on GitHub, build ${sha}`} title={`Build ${sha}`} className="transition hover:text-foreground">
            <Github className="size-4" />
          </a>
        </p>
      </div>
    </footer>
  );
}
