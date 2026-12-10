"use server";

import { and, count, eq, gt } from "drizzle-orm";
import { refresh } from "next/cache";
import { db } from "@/db";
import { comment, like } from "@/db/app-schema";
import { getSession, isOwner } from "@/lib/auth";
import { cleanComment, cleanPage, commentNotification, RATE_LIMIT } from "@/lib/comment-rules";

export type FormState = { error?: string; postedAt?: number };

export async function addComment(_prev: FormState, form: FormData): Promise<FormState> {
  const session = await getSession();
  if (!session) return { error: "Sign in to comment." };
  const page = cleanPage(form.get("page"));
  const parsed = cleanComment(form.get("body"));
  if (!page) return { error: "Unknown page." };
  if (!parsed.ok) return { error: parsed.error };

  const since = new Date(Date.now() - RATE_LIMIT.minutes * 60_000);
  const [{ n }] = await db.select({ n: count() }).from(comment).where(and(eq(comment.userId, session.user.id), gt(comment.createdAt, since)));
  if (n >= RATE_LIMIT.count && !isOwner(session.user)) return { error: "Too many comments. Try again in a few minutes." };

  await db.insert(comment).values({ page, userId: session.user.id, body: parsed.body });
  if (!isOwner(session.user)) void notify(commentNotification({ author: session.user.name, page, body: parsed.body, siteUrl: process.env.BETTER_AUTH_URL ?? "" }));
  refresh();
  return { postedAt: Date.now() }; // new key resets the form
}

export async function deleteComment(form: FormData) {
  const session = await getSession();
  const id = Number(form.get("id"));
  if (!session || !Number.isInteger(id)) return;
  // Authors delete their own; the owner can delete any.
  const where = isOwner(session.user) ? eq(comment.id, id) : and(eq(comment.id, id), eq(comment.userId, session.user.id));
  await db.delete(comment).where(where);
  refresh();
}

export async function toggleLike(form: FormData) {
  const session = await getSession();
  const page = cleanPage(form.get("page"));
  if (!session || !page) return;
  const key = and(eq(like.page, page), eq(like.userId, session.user.id));
  const removed = await db.delete(like).where(key).returning();
  if (removed.length === 0) await db.insert(like).values({ page, userId: session.user.id }).onConflictDoNothing();
  refresh();
}

async function notify(body: string) {
  const url = process.env.APPRISE_URL;
  if (!url) return;
  try {
    await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ body }), signal: AbortSignal.timeout(5000) });
  } catch (e) {
    console.error("notify failed", e); // a lost notification must never fail the comment
  }
}
