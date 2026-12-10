import { Suspense } from "react";
import { and, asc, count, eq } from "drizzle-orm";
import { db } from "@/db";
import { comment, like } from "@/db/app-schema";
import { user } from "@/db/schema";
import { getSession, isOwner } from "@/lib/auth";
import { deleteComment, toggleLike } from "@/app/actions";
import { CommentForm } from "./comment-form";
import { SignInButtons } from "./sign-in";

// Likes and comments for one page. Dynamic, so it streams in after the static page.
export function Discussion({ page }: { page: string }) {
  return (
    <section className="mt-16 border-t border-line pt-8" aria-label="Discussion">
      <Suspense fallback={<p className="text-sm text-muted">Loading comments…</p>}>
        <DiscussionBody page={page} />
      </Suspense>
    </section>
  );
}

async function DiscussionBody({ page }: { page: string }) {
  const session = await getSession();
  const me = session?.user;
  const [[{ likes }], liked, comments] = await Promise.all([
    db.select({ likes: count() }).from(like).where(eq(like.page, page)),
    me ? db.select().from(like).where(and(eq(like.page, page), eq(like.userId, me.id))) : Promise.resolve([]),
    db
      .select({ id: comment.id, body: comment.body, createdAt: comment.createdAt, userId: comment.userId, name: user.name, email: user.email, emailVerified: user.emailVerified })
      .from(comment)
      .innerJoin(user, eq(comment.userId, user.id))
      .where(eq(comment.page, page))
      .orderBy(asc(comment.createdAt)),
  ]);
  const owner = isOwner(me);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <form action={toggleLike}>
          <input type="hidden" name="page" value={page} />
          <button disabled={!me} aria-pressed={liked.length > 0} className="rounded border border-line px-3 py-1.5 text-sm enabled:hover:border-accent disabled:opacity-60" title={me ? "Like" : "Sign in to like"}>
            {liked.length > 0 ? "♥" : "♡"} {likes}
          </button>
        </form>
        <h2 className="font-semibold">{`${comments.length} ${comments.length === 1 ? "comment" : "comments"}`}</h2>
      </div>

      <ul className="space-y-4">
        {comments.map((c) => (
          <li key={c.id} className="rounded border border-line bg-card p-4">
            <div className="flex items-baseline gap-2 text-sm">
              <span className="font-medium">{c.name}</span>
              {isOwner(c) && <span className="rounded bg-accent px-1.5 text-xs text-background">author</span>}
              <time className="mr-auto text-xs text-muted" dateTime={c.createdAt.toISOString()}>{c.createdAt.toISOString().slice(0, 10)}</time>
              {(owner || me?.id === c.userId) && (
                <form action={deleteComment}>
                  <input type="hidden" name="id" value={c.id} />
                  <button className="text-xs text-muted hover:text-accent">Delete</button>
                </form>
              )}
            </div>
            <p className="mt-2 whitespace-pre-line text-sm">{c.body}</p>
          </li>
        ))}
      </ul>

      {me ? <CommentForm page={page} /> : (
        <div className="space-y-2">
          <p className="text-sm text-muted">Sign in to like or comment. Only your name is shown.</p>
          <SignInButtons callbackURL={page} />
        </div>
      )}
    </div>
  );
}
