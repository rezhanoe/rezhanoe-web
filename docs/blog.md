# Blog (stage 5)

Posts are MDX files in this repo, so every post has history and goes live through the same CI as the code.

## Write a post

1. Add `src/content/blog/<slug>.mdx` (Markdown; JSX allowed). You can do this in GitHub's web editor.
2. Add its entry to `src/content/posts.ts`: slug, title, date, summary, tags, and `draft: true` while you review it.
3. Push. A draft is live at `/blog/<slug>` for review but is not listed and is `noindex`.
4. Set `draft: false` (or remove it) to publish.

Each post has a LinkedIn share button and the same likes and comments as other pages.
