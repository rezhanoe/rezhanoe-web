// The blog's index. Add a post: write src/content/blog/<slug>.mdx, then add an entry here.
// draft: true keeps it out of the blog list and search engines; its URL still works for review.
export const posts = [
  {
    slug: "building-rezhanoe-com",
    title: "Building rezhanoe.com in public",
    date: "2026-12-11",
    summary: "How this site ships: every commit tested by CI, pulled by my homelab and served through a Cloudflare Tunnel.",
    tags: ["Next.js", "Homelab", "CI/CD"],
    draft: true,
  },
];

export const published = posts.filter((p) => !p.draft).sort((a, b) => b.date.localeCompare(a.date));
