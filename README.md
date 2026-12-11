# rezhanoe-web

Personal site of Rezha Nugraha: profile, portfolio, CV, now and uses pages. Built in public, in stages.

**Design:** brand colours from my LinkedIn banner and CV (navy, amber, orange); the ruled-column layout is adapted from [chanhdai.com](https://github.com/ncdai/chanhdai.com) (MIT).

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Docker · GitHub Actions → GHCR → homelab behind a Cloudflare Tunnel.

## Run

```sh
npm ci
cp .env.example .env    # needs a Postgres for comments; pages work without one
npm run dev            # http://localhost:3000
npm run test:unit
```

Test the production build the way CI does:

```sh
npm run build
cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/
node .next/standalone/server.js &      # port 3000
npm test                                 # smoke test: every page 200, no private IPs leaked
```

## Edit content

| What | File |
| --- | --- |
| Name, headline, photo, links, summary, stats | `src/content/profile.ts` (photo goes in `public/`) |
| Experience, skills, education | `src/content/cv.ts` |
| Projects | `src/content/projects.ts` |
| Now / Uses | `src/app/now/page.tsx`, `src/app/uses/page.tsx` |

## Docs

- [Deploy](docs/deploy.md)
- [Auth, comments, likes](docs/auth.md)
- [Private lab](docs/lab.md)
- [Blog](docs/blog.md)
- [Analytics](docs/analytics.md)
- [Ask about Rezha](docs/chat.md)
- [Roadmap](docs/roadmap.md)
