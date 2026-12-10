"use client";

import { useActionState } from "react";
import { addComment, type FormState } from "@/app/actions";
import { MAX_COMMENT_LENGTH } from "@/lib/comment-rules";

export function CommentForm({ page }: { page: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(addComment, {});
  return (
    <form action={action} key={state.postedAt ?? 0} className="space-y-2">
      <input type="hidden" name="page" value={page} />
      <label htmlFor="comment-body" className="sr-only">Comment</label>
      <textarea id="comment-body" name="body" required maxLength={MAX_COMMENT_LENGTH} rows={3} placeholder="Write a comment…" className="w-full rounded border border-line bg-card p-3 text-sm" />
      <div className="flex items-center gap-3">
        <button disabled={pending} className="rounded bg-foreground px-4 py-1.5 text-sm text-background disabled:opacity-50">{pending ? "Posting…" : "Post"}</button>
        {state.error && <p role="alert" className="text-sm text-accent">{state.error}</p>}
      </div>
    </form>
  );
}
