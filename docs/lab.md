# Lab (stage 4)

`/lab` is the owner's private homelab notebook: container inventory, runbooks and a changelog.

## Access

- The app shows it only to the owner (`OWNER_EMAIL`, verified by GitHub or Google). Everyone else sees "This area is private", and the page is `noindex`.
- Defense in depth: put a Cloudflare Access application (email one-time PIN, owner's email only) on `rezhanoe.com/lab*`. Done in the Cloudflare dashboard, not in this repo.

## Notes

Runbooks and changelog entries live in the `lab_note` table, never in this public repo. Saving refuses anything that looks like a secret (keys, tokens, `password=`, URLs with passwords): write where a secret lives, for example "in `.env` on the Docker host", never the value.

## Inventory

A root cron on the Docker host writes one line per container (name, image, state, status) and the container reads it through a read-only mount. No Docker socket inside the app.

```sh
mkdir -p /opt/stacks/rezhanoe-web/lab
# crontab -e (root)
*/5 * * * * f=/opt/stacks/rezhanoe-web/lab/inventory.tsv; docker ps -a --format '{{.Names}}\t{{.Image}}\t{{.State}}\t{{.Status}}' > $f.tmp && mv $f.tmp $f
```
