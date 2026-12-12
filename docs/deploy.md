# Deploy

```
git push main ─► GitHub Actions: lint, typecheck, docker build, smoke test on the image
              └► arm64 build + smoke test on a native arm runner
              └► push ghcr.io/rezhanoe/rezhanoe-web:latest and :sha-<7> (multi-arch: amd64 + arm64)
Docker host ─► cron pulls :latest every 5 min, recreates the container if it changed
Cloudflare Tunnel ─► Nginx Proxy Manager ─► container port 3200
```

No inbound access to the server is needed, and no self-hosted runner (those are unsafe on public repos).

## One-time setup on the Docker host

```sh
mkdir -p /opt/stacks/rezhanoe-web && cd /opt/stacks/rezhanoe-web
curl -fsSLO https://raw.githubusercontent.com/rezhanoe/rezhanoe-web/main/deploy/compose.yaml
curl -fsSL https://raw.githubusercontent.com/rezhanoe/rezhanoe-web/main/.env.example -o .env
# fill in .env: BIND_IP, DB_PASSWORD and BETTER_AUTH_SECRET (openssl rand -hex 24/32), OWNER_EMAIL, OAuth keys, APPRISE_URL
chmod 600 .env
docker compose up -d
# auto-update
( crontab -l 2>/dev/null; echo '*/5 * * * * cd /opt/stacks/rezhanoe-web && docker compose pull -q && docker compose up -d >/dev/null 2>&1' ) | crontab -
```

The GHCR package must be **public** (GitHub → Packages → rezhanoe-web → Package settings → Change visibility), or the host needs `docker login ghcr.io`.

## Proxy

In Nginx Proxy Manager add a Proxy Host: domain `rezhanoe.com` (and `www.rezhanoe.com` if wanted), scheme `http`, forward to the Docker host's dev-zone address, port `3200`, Websockets on. The tunnel already sends `*.rezhanoe.com` to NPM.

## Backup

The only state is the `db-data` volume (users, comments, likes). `docker exec rezhanoe-web-db pg_dump -U web web > backup.sql`

## Backups

Comments, likes and accounts live in the Postgres volume. A nightly job on the server (02:50) writes `backups/web-YYYYMMDD.sql.gz` next to `compose.yaml` with `pg_dump`, keeps 30 days of them, and the server's own nightly backup then keeps their history (daily, weekly, monthly). The files are root-only (`600`).

Restore (into a scratch database first, then swap if it looks right):

```sh
docker compose exec -T db psql -U web -d web -c 'create database restore_test'
zcat backups/web-YYYYMMDD.sql.gz | docker compose exec -T db psql -U web -d restore_test
```

Deleting a comment is allowed only for its author and the owner (`deleteComment` in `src/app/actions.ts`).

## Rollback

Pin an older image in `compose.yaml` (`image: ghcr.io/rezhanoe/rezhanoe-web:sha-abc1234`) and `docker compose up -d`. Remove the pin to resume auto-updates.

## Check

```sh
curl -fs http://<BIND_IP>:3200/api/health   # {"ok":true}
docker logs --tail 50 rezhanoe-web
```

## If the repo is ever recreated

The GHCR package keeps its Actions access per repository id, so a recreated repo cannot push (`permission_denied: write_package`). In the package settings, under Manage Actions access, remove the old entry and add `rezhanoe-web` with the Write role. The image carries `org.opencontainers.image.source`, so a newly created package links itself.
