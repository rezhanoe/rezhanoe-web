# Lab (stage 4)

`/lab` is the owner's private operations notebook: container inventory, runbooks and a changelog.

## Access

- The app shows it only to the owner (`OWNER_EMAIL`, verified by GitHub or Google). Everyone else sees "This area is private", and the page is `noindex`.
- Defense in depth: a Cloudflare Access application covers `rezhanoe.com/lab` and its subpaths (owner's email only, 24h session). Guests get a 302 to the Access login before reaching the app. It is managed in the Cloudflare dashboard, not in this repo.

## Notes

Runbooks and changelog entries live in the `lab_note` table, never in this public repo. Saving refuses anything that looks like a secret (keys, tokens, `password=`, URLs with passwords): write where a secret lives, for example "in `.env` on the Docker host", never the value.

## Inventory

A root cron on the Docker host writes one line per container (name, image, state, status) and the container reads it through a read-only mount. No Docker socket inside the app.

```sh
mkdir -p /opt/stacks/rezhanoe-web/lab
# crontab -e (root)
*/5 * * * * f=/opt/stacks/rezhanoe-web/lab/inventory.tsv; docker ps -a --format '{{.Names}}\t{{.Image}}\t{{.State}}\t{{.Status}}' > $f.tmp && mv $f.tmp $f
```

## Proxmox guests

A root cron on the Proxmox host lists VMs and containers (id, type, name, status, memory) and copies the file into the Docker host with `pct push`:

```sh
# /usr/local/sbin/lab-inventory-proxmox
#!/bin/sh
set -e
t=$(mktemp)
pvesh get /cluster/resources --type vm --output-format json | python3 -c 'import json,sys
for r in sorted(json.load(sys.stdin), key=lambda r: r["vmid"]):
    print(r["vmid"], r["type"], r.get("name", ""), r["status"], "%.1f GB" % (r.get("maxmem", 0) / 2**30), sep="\t")' > "$t"
pct push <ctid> "$t" /opt/stacks/rezhanoe-web/lab/proxmox.tsv --perms 0644
rm -f "$t"

# /etc/cron.d/lab-inventory
*/5 * * * * root /usr/local/sbin/lab-inventory-proxmox
```
