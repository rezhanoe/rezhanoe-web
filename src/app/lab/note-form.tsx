"use client";

import { useActionState } from "react";
import { addNote, type NoteState } from "./actions";

const field = "w-full rounded-lg border border-line bg-card p-2.5 text-sm outline-none focus:border-accent";

export function NoteForm() {
  const [state, action, pending] = useActionState<NoteState, FormData>(addNote, {});
  return (
    <form action={action} key={state.savedAt ?? 0} className="space-y-3 p-4">
      <div className="grid gap-3 sm:grid-cols-[10rem_1fr]">
        <label className="space-y-1 text-sm">
          <span className="text-muted-foreground">Kind</span>
          <select name="kind" className={field} defaultValue="changelog">
            <option value="changelog">Changelog</option>
            <option value="runbook">Runbook</option>
          </select>
        </label>
        <label className="space-y-1 text-sm">
          <span className="text-muted-foreground">Title</span>
          <input name="title" required maxLength={120} className={field} />
        </label>
      </div>
      <label className="block space-y-1 text-sm">
        <span className="text-muted-foreground">Body: say where a secret lives, never the secret</span>
        <textarea name="body" required rows={6} maxLength={20000} className={`${field} font-mono`} />
      </label>
      <div className="flex items-center gap-3">
        <button disabled={pending} className="rounded-md bg-accent px-4 py-1.5 text-sm font-medium text-navy transition hover:brightness-105 active:scale-95 disabled:opacity-50">{pending ? "Saving…" : "Save note"}</button>
        {state.error && <p role="alert" className="text-sm text-accent-2">{state.error}</p>}
      </div>
    </form>
  );
}
