# Roadmap

Each stage ships with code, docs and tests before the next one starts.

| # | Stage | Status |
| - | ----- | ------ |
| 1 | Foundation: repo, CI/CD, Dockerfile, deploy straight to `rezhanoe.com` (no staging subdomain; the old page was only the NPM default page) | done |
| 2 | Public pages: home, portfolio, CV (+PDF), now, uses, contact | done |
| 3 | Auth (Better Auth: owner passkey + GitHub, guests Google/GitHub), comments, likes, WhatsApp notify on new comment; Postgres + Drizzle. See [auth.md](auth.md) | done (OAuth apps pending) |
| 4 | Private homelab space (owner + Cloudflare Access): read-only inventory from Docker/Proxmox, runbooks, changelog. Secrets are never stored, only where they live | done (Docker inventory; Proxmox and Cloudflare Access pending) |
| 5 | Blog (MDX + admin editor) with a LinkedIn share button | done (MDX in repo, edited on GitHub; in-site editor deferred) |
| 6 | "Ask about Rezha" chatbot over the homelab LiteLLM | built; needs a LiteLLM key in .env (docs/chat.md) |
| 7 | Launch polish: Umami analytics, SEO, LinkedIn profile link | |

Deferred until a stage needs them: shadcn/ui (plain Tailwind has been enough so far), Umami analytics (stage 7), contact form (LinkedIn and email cover it for now).
