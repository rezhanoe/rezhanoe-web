import type { Metadata, Viewport } from "next";
import { Caveat, Geist, Geist_Mono } from "next/font/google";
import { profile } from "@/content/profile";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Spotlight } from "@/components/motion";
import { Analytics } from "@/components/analytics";
import { ChatWidgetLazy as ChatWidget } from "@/components/chat-widget-lazy";
import { EditPage } from "@/components/edit-link";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Margin notes only; not preloaded so it never competes with the page text.
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"], preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name} · ${profile.role}`, template: `%s · ${profile.name}` },
  description: profile.summary,
  alternates: { canonical: "/" },
  openGraph: { type: "profile", siteName: profile.name, url: profile.siteUrl, locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

// Structured data for search engines: who this is and where else they are.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${profile.siteUrl}/#person`,
      name: profile.name,
      jobTitle: profile.role,
      url: profile.siteUrl,
      image: `${profile.siteUrl}${profile.photo.light}`,
      email: `mailto:${profile.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Bekasi", addressCountry: "ID" },
      sameAs: [profile.links.linkedin, profile.links.github, profile.links.instagram],
      knowsAbout: ["Systems integration", "GxP computer system validation", "Oracle ERP", "Pharmaceutical manufacturing IT", "Agentic engineering", "LLM orchestration"],
    },
    { "@type": "WebSite", "@id": `${profile.siteUrl}/#website`, url: profile.siteUrl, name: profile.name, publisher: { "@id": `${profile.siteUrl}/#person` } },
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf6" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1527" },
  ],
};

// Runs before first paint so the saved theme never flashes.
const themeScript = `try{var t=localStorage.theme;if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${caveat.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body className="font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-navy">Skip to content</a>
        <SiteHeader />
        <main id="main" className="overflow-x-clip px-2">
          <div className="mx-auto max-w-3xl">{children}</div>
        </main>
        <SiteFooter />
        <Spotlight />
        <Analytics />
        <ChatWidget />
        <EditPage />
      </body>
    </html>
  );
}
