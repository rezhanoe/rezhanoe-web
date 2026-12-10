"use server";

import { eq } from "drizzle-orm";
import { refresh } from "next/cache";
import { db } from "@/db";
import { labNote } from "@/db/app-schema";
import { getSession, isOwner } from "@/lib/auth";
import { cleanNote } from "@/lib/lab-rules";

export type NoteState = { error?: string; savedAt?: number };

async function ownerOnly() {
  const session = await getSession();
  return isOwner(session?.user);
}

export async function addNote(_prev: NoteState, form: FormData): Promise<NoteState> {
  if (!(await ownerOnly())) return { error: "Owner only." };
  const parsed = cleanNote({ kind: form.get("kind"), title: form.get("title"), body: form.get("body") });
  if (!parsed.ok) return { error: parsed.error };
  await db.insert(labNote).values(parsed.note);
  refresh();
  return { savedAt: Date.now() };
}

export async function deleteNote(form: FormData) {
  const id = Number(form.get("id"));
  if (!(await ownerOnly()) || !Number.isInteger(id)) return;
  await db.delete(labNote).where(eq(labNote.id, id));
  refresh();
}
