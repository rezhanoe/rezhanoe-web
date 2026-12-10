import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { profile } from "@/content/profile";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: profile.name, template: `%s · ${profile.name}` },
  description: profile.headline,
  openGraph: { type: "website", siteName: profile.name, images: [profile.photo] },
};

const nav = [
  ["/portfolio", "Portfolio"],
  ["/cv", "CV"],
  ["/now", "Now"],
  ["/uses", "Uses"],
  ["/contact", "Contact"],
] as const;

// Runs before first paint so the saved theme never flashes.
const themeScript = `try{var t=localStorage.theme;if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <header className="border-b border-line">
          <nav className="mx-auto flex max-w-3xl flex-wrap items-center gap-x-5 gap-y-2 px-5 py-4 text-sm">
            <Link href="/" className="mr-auto font-semibold">
              {profile.name}
            </Link>
            {nav.map(([href, label]) => (
              <Link key={href} href={href} className="text-muted hover:text-foreground">
                {label}
              </Link>
            ))}
            <ThemeToggle />
          </nav>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10">{children}</main>
        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-3xl gap-4 px-5 py-6 text-sm text-muted">
            <span className="mr-auto">© {profile.name}</span>
            <a href={profile.links.linkedin} className="hover:text-foreground">LinkedIn</a>
            <a href={profile.links.github} className="hover:text-foreground">GitHub</a>
            <Link href="/login" className="hover:text-foreground">Sign in</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}
