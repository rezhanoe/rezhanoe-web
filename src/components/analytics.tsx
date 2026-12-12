"use client";
import Script from "next/script";
import { useEffect } from "react";
import { profile } from "@/content/profile";

declare global { interface Window { umami?: { track: (event: string) => void } } }

// Outbound clicks worth counting, first match wins.
const EVENTS: [RegExp, string][] = [
  [/linkedin\.com\/sharing/, "Share on LinkedIn"],
  [/linkedin\.com/, "LinkedIn"],
  [/github\.com/, "GitHub"],
  [/wa\.me|^\/wa$/, "WhatsApp"],
  [/^mailto:/, "Email"],
];

// Cookieless Umami, served first-party under /stats; honours Do Not Track; only counts on rezhanoe.com.
export function Analytics() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element).closest?.("a[href]")?.getAttribute("href");
      const hit = href && EVENTS.find(([re]) => re.test(href));
      if (hit) window.umami?.track(hit[1]);
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return <Script src="/stats/script.js" data-website-id={profile.umamiSite} data-do-not-track="true" data-domains="rezhanoe.com" strategy="afterInteractive" />;
}
