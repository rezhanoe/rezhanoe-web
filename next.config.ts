import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  output: "standalone",
  pageExtensions: ["ts", "tsx", "mdx"],
  cacheComponents: true,
  partialPrefetching: true,
  images: { formats: ["image/avif", "image/webp"] },
  // The apex is canonical: OAuth callbacks and cookies live there only.
  redirects: async () => [
    { source: "/ask", destination: "/#chat", permanent: false }, // the assistant is a widget on every page now
    { source: "/:path*", has: [{ type: "host", value: "www.rezhanoe.com" }], destination: "https://rezhanoe.com/:path*", permanent: true }],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Blog posts are .mdx files in src/content/blog, imported by app/blog/[slug].
export default createMDX({})(nextConfig);
