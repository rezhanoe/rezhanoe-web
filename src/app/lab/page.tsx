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
import { NoteForm } from "./note-form";

export const metadata: Metadata = { title: "Lab", robots: { index: false, follow: false } };

// Written every few minutes by a cron on the Docker host: name<TAB>image<TAB>state<TAB>status per line.
const LAB_DIR = process.env.LAB_DIR ?? "/app/lab";
const INVENTORY = `${LAB_DIR}/inventory.tsv`;
// Written by a cron on the Proxmox host: vmid<TAB>type<TAB>name<TAB>status<TAB>memory per line.
const PROXMOX = `${LAB_DIR}/proxmox.tsv`;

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
  const [notes, inventory, guests] = await Promise.all([db.select().from(labNote).orderBy(desc(labNote.createdAt)), readTsv(INVENTORY), readTsv(PROXMOX)]);
  const runbooks = notes.filter((n) => n.kind === "runbook");
  const changelog = notes.filter((n) => n.kind === "changelog");
  return (
    <>
      <Suspense fallback={<Panel title="Visitors"><p className="p-4 text-sm text-muted-foreground">Loading stats…</p></Panel>}>
        <Visitors />
      </Suspense>
      <Divider />
      <Panel title="Proxmox guests" action={guests && <span className="font-mono text-xs text-muted-foreground">updated {guests.updated.toISOString().slice(0, 16).replace("T", " ")} UTC</span>}>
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
      <Panel title="Add a note"><NoteForm /></Panel>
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
