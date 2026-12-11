# Analytics (Umami)

Self-hosted Umami on the Docker host at `/opt/stacks/umami` (its own Postgres container), bound to `<docker-host-lan-ip>:3300` on the LAN only. It is not on the Cloudflare Tunnel.

- The site proxies only `/stats/script.js` and `/stats/api/send` to it (`src/app/stats/[...path]/route.ts`), so the tracker is first-party and ad-blockers leave it alone.
- Cookieless, no consent banner; the tracker honours Do Not Track and only counts on `rezhanoe.com`.
- Click events: LinkedIn, GitHub, WhatsApp, Email, Share on LinkedIn (`src/components/analytics.tsx`).
- `/lab` shows the last 30 days; each blog post shows its own view count. Both read the API server-side as the view-only user `rezhanoe-web`. Its password is `UMAMI_PASSWORD` in the site's `.env`.

## Admin login

Open `http://<docker-host-lan-ip>:3300` from the LAN, user `admin`. The password is `ADMIN_PASSWORD` in `/opt/stacks/umami/.env` (root only). Print it on the CT console when you need it:

```sh
pct exec <ctid> -- grep ^ADMIN_PASSWORD= /opt/stacks/umami/.env
```
