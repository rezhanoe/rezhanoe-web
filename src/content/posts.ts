// The blog's index. Add a post: write src/content/blog/<slug>.mdx, then add an entry here.
// draft: true keeps it out of the blog list and search engines; its URL still works for review.
export const posts = [
  {
    slug: "building-rezhanoe-com",
    title: "Building rezhanoe.com in public",
    date: "2026-12-11",
    summary: "How this site ships: every commit tested by CI, pulled by a self-managed container platform and served through a zero-trust edge.",
    tags: ["Next.js", "DevOps", "CI/CD"],
    draft: false,
  },
];

export const published = posts.filter((p) => !p.draft).sort((a, b) => b.date.localeCompare(a.date));
