import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";
import { published } from "@/content/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/portfolio", "/cv", "/blog", "/now", "/uses", "/contact"].map((p) => ({ url: `${profile.siteUrl}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 }));
  const posts = published.map((p) => ({ url: `${profile.siteUrl}/blog/${p.slug}`, lastModified: p.date, priority: 0.6 }));
  return [...pages, ...posts];
}
