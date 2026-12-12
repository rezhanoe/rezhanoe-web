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

## Catalog

The Catalog panel lists every server and service with its function, purpose, tech, host, addresses, access, dependencies, method and docs. It reads `catalog.json` from the same read-only mount. The file is generated in the homelab repo (`catalog/catalog.yaml` → `python catalog/build.py`), which also generates the live status dashboard linked from the panel, so both always show the same entries. To refresh it, run `python catalog/deploy.py` in the homelab repo: it builds, copies to the server that runs this site and verifies by hash.

The panel never shows secrets because the catalog holds none: it records where a secret lives, not its value.

## Assistant

"Ask the lab" answers the owner's questions from `catalog.json`, `knowledge.md` (audit log, docs and runbooks from the homelab repo, also written by `catalog/deploy.py`) and the notes above. There is no vector store: the sources fit in the model's context.

- `POST /lab/chat` checks the owner session itself, and Cloudflare Access covers the path as well. The public assistant (`/api/chat`) has its own key and cannot read these files.
- The sources are sent to the model provider behind LiteLLM. `deploy.py` masks anything that looks like a credential first. Conversations are not stored by this site.

Turn it on: in the LiteLLM admin UI create a **separate** virtual key, limited to one model with at least 128k context, with a budget and an RPM limit. Add to `.env` next to the compose file, then `docker compose up -d`:

```sh
LAB_LLM_API_KEY=<the virtual key>
LAB_LLM_MODEL=<model name>
```

`LLM_URL` is shared with the public assistant.
