import type { Metadata } from "next";
import { Suspense } from "react";
import { readFile, stat } from "node:fs/promises";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { labNote } from "@/db/app-schema";
import { getSession, isOwner } from "@/lib/auth";
import { siteStats, type Metric } from "@/lib/umami";
import { Divider, PageTitle, Panel } from "@/components/panel";
import { deleteNote } from "./actions";
import { LabChat } from "./lab-chat";
import { NoteForm } from "./note-form";

export const metadata: Metadata = { title: "Lab", robots: { index: false, follow: false } };

// Written every few minutes by a cron on the Docker host: name<TAB>image<TAB>state<TAB>status per line.
const LAB_DIR = process.env.LAB_DIR ?? "/app/lab";
const INVENTORY = `${LAB_DIR}/inventory.tsv`;
// Written by a cron on the Proxmox host: vmid<TAB>type<TAB>name<TAB>status<TAB>memory per line.
const PROXMOX = `${LAB_DIR}/proxmox.tsv`;
// Generated in the homelab repo (catalog/build.py) and copied here; the same source drives the ops dashboard.
const CATALOG = `${LAB_DIR}/catalog.json`;
const DASHBOARD = "https://lab.rezhanoe.com";

type CatalogEntry = {
  id: string; name: string; function: string; access: string;
  purpose?: string; tech?: string[]; host?: string; location?: string; internal?: string; public?: string;
  depends_on?: string[]; method?: string; docs?: string[]; status?: string; note?: string;
};
type Catalog = { groups: { name: string; items: CatalogEntry[] }[] };

export default function Lab() {
  return (
    <>
      <PageTitle title="Lab" lead="Private notes on the homelab: what runs, how to fix it, what changed." />
      <Divider />
      <Suspense fallback={<Panel><p className="p-4 text-sm text-muted-foreground">Checking access…</p></Panel>}>
        <LabBody />
      </Suspense>
      <div className="h-6 border-x border-line" aria-hidden />
    </>
  );
}

async function LabBody() {
  const session = await getSession();
  if (!isOwner(session?.user)) {
    return <Panel><p className="p-4 text-muted-foreground">This area is private.</p></Panel>;
  }
  const [notes, inventory, guests, catalog] = await Promise.all([db.select().from(labNote).orderBy(desc(labNote.createdAt)), readTsv(INVENTORY), readTsv(PROXMOX), readCatalog()]);
  const runbooks = notes.filter((n) => n.kind === "runbook");
  const changelog = notes.filter((n) => n.kind === "changelog");
  return (
    <>
      <Panel title="Ask the Lab"><LabChat /></Panel>
      <Divider />
      <CatalogPanel catalog={catalog} />
      <Divider />
      <Suspense fallback={<Panel title="Visitors"><p className="p-4 text-sm text-muted-foreground">Loading stats…</p></Panel>}>
        <Visitors />
      </Suspense>
      <Divider />
      <Panel title="Proxmox Guests" action={guests && <span className="font-mono text-xs text-muted-foreground">updated {guests.updated.toISOString().slice(0, 16).replace("T", " ")} UTC</span>}>
        {guests ? (
          <ul className="divide-y divide-line text-sm">
            {guests.rows.map(([vmid, type, name, status, mem]) => (
              <li key={vmid} className="grid grid-cols-[3.5rem_1fr_auto] items-center gap-3 p-3">
                <span className="font-mono text-xs text-muted-foreground">{type} {vmid}</span>
                <span className="font-medium">{name}</span>
                <span className="font-mono text-xs"><span className={`mr-2 inline-block size-2 rounded-full ${status === "running" ? "bg-emerald-500" : "bg-accent-2"}`} aria-hidden />{status} · {mem}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="p-4 text-sm text-muted-foreground">No Proxmox list yet. The host cron writes {PROXMOX}.</p>
        )}
      </Panel>
      <Divider />
      <Panel title="Containers" action={inventory && <span className="font-mono text-xs text-muted-foreground">updated {inventory.updated.toISOString().slice(0, 16).replace("T", " ")} UTC</span>}>
        {inventory ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-left font-mono text-xs text-muted-foreground uppercase">
                <tr className="border-b border-line"><th className="p-3">Name</th><th className="p-3">Image</th><th className="p-3">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-line">
                {inventory.rows.map(([name, image, state, status]) => ({ name, image, state, status })).map((r) => (
                  <tr key={r.name}>
                    <td className="p-3 font-medium">{r.name}</td>
                    <td className="p-3 font-mono text-xs text-muted-foreground">{r.image}</td>
                    <td className="p-3"><span className={`mr-2 inline-block size-2 rounded-full ${r.state === "running" ? "bg-emerald-500" : "bg-accent-2"}`} aria-hidden />{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="p-4 text-sm text-muted-foreground">No inventory yet. The host cron writes {INVENTORY}.</p>
        )}
      </Panel>
      <Divider />
      <Panel title="Add a Note"><NoteForm /></Panel>
      <Divider />
      <Notes title="Runbooks" notes={runbooks} />
      <Divider />
      <Notes title="Changelog" notes={changelog} />
    </>
  );
}

function Notes({ title, notes }: { title: string; notes: (typeof labNote.$inferSelect)[] }) {
  return (
    <Panel title={title}>
      {notes.length === 0 && <p className="p-4 text-sm text-muted-foreground">Nothing yet.</p>}
      <ul className="divide-y divide-line">
        {notes.map((n) => (
          <li key={n.id}>
            <details className="group p-4">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-3 [&::-webkit-details-marker]:hidden">
                <span className="font-medium">{n.title}</span>
                <time className="shrink-0 font-mono text-xs text-muted-foreground">{n.createdAt.toISOString().slice(0, 10)}</time>
              </summary>
              <pre className="mt-3 overflow-x-auto font-mono text-sm leading-relaxed whitespace-pre-wrap">{n.body}</pre>
              <form action={deleteNote} className="mt-3">
                <input type="hidden" name="id" value={n.id} />
                <button className="text-xs text-muted-foreground hover:text-accent-2">Delete</button>
              </form>
            </details>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function CatalogPanel({ catalog }: { catalog: Awaited<ReturnType<typeof readCatalog>> }) {
  const action = <a href={DASHBOARD} className="font-mono text-xs underline underline-offset-4 hover:text-accent-2">live status ↗</a>;
  if (!catalog) return <Panel title="Catalog" action={action}><p className="p-4 text-sm text-muted-foreground">No catalog yet. Run python catalog/deploy.py in the homelab repo; it writes {CATALOG}.</p></Panel>;
  const names = new Map(catalog.data.groups.flatMap((g) => g.items.map((i) => [i.id, i.name] as const)));
  return (
    <Panel title="Catalog" action={<span className="flex gap-3 font-mono text-xs text-muted-foreground">updated {catalog.updated.toISOString().slice(0, 10)} {action}</span>}>
      {catalog.data.groups.map((g) => (
        <div key={g.name} className="border-b border-line last:border-b-0">
          <h3 className="px-4 pt-4 font-mono text-xs text-muted-foreground uppercase">{g.name} · {g.items.length}</h3>
          <ul className="divide-y divide-line">
            {g.items.map((e) => (
              <li key={e.id}>
                <details className="p-4">
                  <summary className="flex cursor-pointer list-none items-baseline justify-between gap-3 [&::-webkit-details-marker]:hidden">
                    <span><span className={`mr-2 inline-block size-2 rounded-full ${!e.status || e.status === "ok" ? "bg-emerald-500" : "bg-accent-2"}`} aria-hidden />
                      <span className="font-medium">{e.name}</span> <span className="text-sm text-muted-foreground">{e.function}</span></span>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">{e.status && e.status !== "ok" ? `${e.status} · ` : ""}{e.host ?? e.location}</span>
                  </summary>
                  <dl className="mt-3 grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[8rem_1fr]">
                    {([
                      ["Purpose", e.purpose], ["Tech", e.tech?.join(", ")], ["Internal", e.internal], ["Access", e.access],
                      ["Public", e.public && <a href={e.public} className="underline underline-offset-4">{e.public}</a>],
                      ["Depends on", e.depends_on?.map((d) => names.get(d) ?? d).join(", ")], ["Method", e.method], ["Docs", e.docs?.join(", ")], ["Note", e.note],
                    ] as const).filter(([, v]) => v).map(([k, v]) => (
                      <div key={k} className="contents"><dt className="font-mono text-xs text-muted-foreground uppercase">{k}</dt><dd className="break-words">{v}</dd></div>
                    ))}
                  </dl>
                </details>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Panel>
  );
}

async function readCatalog() {
  try {
    const [text, info] = await Promise.all([readFile(/* turbopackIgnore: true */ CATALOG, "utf8"), stat(/* turbopackIgnore: true */ CATALOG)]);
    return { data: JSON.parse(text) as Catalog, updated: info.mtime };
  } catch {
    return null; // no file yet, or unreadable
  }
}

async function readTsv(path: string) {
  try {
    const [text, info] = await Promise.all([readFile(/* turbopackIgnore: true */ path, "utf8"), stat(/* turbopackIgnore: true */ path)]);
    const rows = text.trim().split("\n").filter(Boolean).map((line) => line.split("\t"));
    return { rows, updated: info.mtime };
  } catch {
    return null; // no file yet
  }
}

// Last 30 days from Umami, read server-side with a view-only account.
async function Visitors() {
  const data = await siteStats(30);
  if (!data) return <Panel title="Visitors"><p className="p-4 text-sm text-muted-foreground">Umami is not reachable. Check the stack at /opt/stacks/umami.</p></Panel>;
  const { stats, pages, referrers, countries } = data;
  const list = (title: string, rows: Metric[]) => (
    <div className="p-4">
      <h3 className="font-mono text-xs text-muted-foreground uppercase">{title}</h3>
      {rows.length === 0 ? <p className="mt-2 text-sm text-muted-foreground">Nothing yet.</p> : (
        <ul className="mt-2 space-y-1 text-sm">
          {rows.map((r) => <li key={r.x} className="flex justify-between gap-3"><span className="truncate">{r.x || "(direct)"}</span><span className="font-mono text-xs">{r.y}</span></li>)}
        </ul>
      )}
    </div>
  );
  return (
    <Panel title="Visitors" action={<span className="font-mono text-xs text-muted-foreground">last 30 days</span>}>
      <dl className="grid grid-cols-3 divide-x divide-line border-b border-line text-center">
        {([["Visitors", stats.visitors], ["Visits", stats.visits], ["Pageviews", stats.pageviews]] as const).map(([k, v]) => (
          <div key={k} className="p-4"><dt className="font-mono text-xs text-muted-foreground uppercase">{k}</dt><dd className="mt-1 text-2xl font-semibold">{v}</dd></div>
        ))}
      </dl>
      <div className="grid divide-line sm:grid-cols-3 sm:divide-x">
        {list("Top pages", pages)}
        {list("Referrers", referrers)}
        {list("Countries", countries)}
      </div>
    </Panel>
  );
}
