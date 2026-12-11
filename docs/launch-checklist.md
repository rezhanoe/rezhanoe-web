# Launch checklist

State at launch (2026-12-11). Tick the open items as they are done.

## Done

- [x] Pages: home, portfolio, CV, blog, now, uses, contact; 404 and error pages
- [x] First blog post published, with LinkedIn share button and view counts
- [x] Assistant widget on every page except the lab, loaded after hydration
- [x] SEO: per-page metadata and canonicals, Open Graph and Twitter cards, sitemap, robots, JSON-LD
- [x] Security headers (CSP, HSTS, nosniff, referrer and permissions policies, frame denial)
- [x] `/lab` behind Cloudflare Access (owner only) on top of the app's own owner check
- [x] CI: lint, types, unit, smoke, Playwright and axe (WCAG 2.2 AA) against the release image
- [x] Live checks: every public page 200, no infrastructure or vendor names on public pages, e2e green
- [x] Lighthouse 100 on performance, accessibility and SEO, mobile and desktop
- [x] Secret scan of the repo: clean

## Owner to do

- [ ] Sign in as the owner (passkey) and open `/lab`
- [x] Sign in as a guest with GitHub and with Google; like and comment on a post, then delete the comment
- [x] Rotate the GitHub and Google OAuth client secrets and update the server's `.env`; delete the old secrets in both consoles

## Optional

- [x] Cloudflare Web Analytics turned off (Umami covers analytics); its hosts are removed from the CSP
- [ ] `npm audit` reports a moderate esbuild advisory from `drizzle-kit` (dev-only, not in the image). It clears when `drizzle-kit` drops `@esbuild-kit`; no non-breaking fix exists yet
