import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/lab", "/wa", "/api/", "/stats/", "/login"] }, sitemap: `${profile.siteUrl}/sitemap.xml`, host: profile.siteUrl };
}
