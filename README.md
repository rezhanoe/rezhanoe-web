# rezhanoe.com

[![CI](https://github.com/rezhanoe/rezhanoe-web/actions/workflows/ci.yml/badge.svg)](https://github.com/rezhanoe/rezhanoe-web/actions/workflows/ci.yml)

The personal site of **Rezha Nugraha**, Software & Integration Engineer in pharmaceutical manufacturing. It is a portfolio, CV and blog, and it is also a working example of how I ship software: every change tested against the exact image that goes live, deployed automatically, and observable once it runs.

**Live:** [rezhanoe.com](https://rezhanoe.com)

## What's inside

- **Portfolio and CV** as fast, accessible pages, with outcomes rather than screenshots for confidential work.
- **Blog** written in MDX, with drafts reviewable at their URL, a LinkedIn share button and per-post view counts.
- **Guest sign-in** with GitHub or Google to like and comment; owner sign-in with a passkey.
- **Rezha's Assistant**, a chat widget on every page that answers questions about my work. It is grounded only in this site's content, streams its replies, is rate limited, and stores nothing.
- **Owner edit links**: signed in as the owner, every section shows *Edit* (its content file) and every page *Edit this page* (titles and layout), opening GitHub's web editor; a commit there goes through CI like any change.
- **Likes and comments** per page and per project.
- **Private lab** for the owner: operational notes and runbooks, with secrets refused at save time.
- **Privacy-friendly analytics**: cookieless, first-party, honours Do Not Track.

## Engineering

| Area | How |
| --- | --- |
| App | Next.js 16 App Router with Cache Components and partial prerendering, React 19, TypeScript, Tailwind CSS 4 |
| Data and auth | PostgreSQL with Drizzle ORM, Better Auth (OAuth and passkeys) |
| AI | An LLM gateway behind a streaming API, with a scoped key, input validation and per-IP limits |
| Delivery | GitHub Actions builds one container image, tests it, and publishes it to GHCR; the server pulls it automatically |
| Quality gates | Lint, type check, unit tests, HTTP smoke tests, and Playwright end-to-end tests with an axe WCAG 2.2 AA audit on desktop and mobile, light and dark |
| Security | Strict security headers (CSP, HSTS, frame and permission policies), pinned CI actions, least-privilege tokens, and a CI check that fails if a public page leaks infrastructure details |
| SEO | Per-page metadata and canonicals, Open Graph and Twitter cards, sitemap, robots and JSON-LD |

Design: brand colours from my LinkedIn banner and CV (navy, amber, orange). The ruled-column layout is adapted from [chanhdai.com](https://github.com/ncdai/chanhdai.com) (MIT).

## Run it locally

```sh
npm ci
cp .env.example .env     # a Postgres is needed for comments; every page works without one
npm run dev              # http://localhost:3000
```

Test the production build the way CI does:

```sh
npm run build
cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/
node .next/standalone/server.js &        # port 3000
npm run test:unit && npm test && npm run test:e2e
```

## Edit content

| What | File |
| --- | --- |
| Name, headline, photo, links, summary, stats | `src/content/profile.ts` (photos in `public/`) |
| Experience, skills, education | `src/content/cv.ts` |
| Projects | `src/content/projects.ts` |
| Blog posts | `src/content/blog/*.mdx` and `src/content/posts.ts` |
| Now and Uses | `src/app/now/page.tsx`, `src/app/uses/page.tsx` |

The assistant reads the same content files, so editing them updates its answers on the next deploy.

## Docs

[Launch checklist](docs/launch-checklist.md) · [Deploy](docs/deploy.md) · [Auth, comments, likes](docs/auth.md) · [Blog](docs/blog.md) · [Analytics](docs/analytics.md) · [Assistant](docs/chat.md) · [Private lab](docs/lab.md) · [Roadmap](docs/roadmap.md)
