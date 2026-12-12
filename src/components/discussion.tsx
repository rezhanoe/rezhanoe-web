import { Suspense } from "react";
import { unstable_rethrow } from "next/navigation";
import { and, asc, count, eq } from "drizzle-orm";
import { db } from "@/db";
import { comment, like } from "@/db/app-schema";
import { user } from "@/db/schema";
import { getSession, isOwner } from "@/lib/auth";
import { deleteComment, toggleLike } from "@/app/actions";
import { CommentForm } from "./comment-form";
import { SignInButtons } from "./sign-in";
import { Scribble } from "./scribble";

// Likes and comments for one page. Dynamic, so it streams in after the static page.
// `inline` drops the ruled frame, for a discussion nested inside another section (one per project).
export function Discussion({ page, inline }: { page: string; inline?: boolean }) {
  return (
    <section className={inline ? "pt-4" : "screen-line-top screen-line-bottom border-x border-line p-4"} aria-label="Discussion">
      <Suspense fallback={<p className="text-sm text-muted-foreground">Loading comments…</p>}>
        <SafeBody page={page} />
      </Suspense>
    </section>
  );
}

// A database outage hides the comments, never the page they sit on.
async function SafeBody({ page }: { page: string }) {
  try {
    return await DiscussionBody({ page });
  } catch (e) {
    unstable_rethrow(e); // let Next.js prerender signals through
    console.error("discussion unavailable", e);
    return <p className="text-sm text-muted-foreground">Comments are unavailable right now.</p>;
  }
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
          <button disabled={!me} aria-pressed={liked.length > 0} className="rounded-md border border-line bg-card px-3 py-1.5 text-sm transition enabled:hover:border-accent enabled:active:scale-95 disabled:opacity-60 aria-pressed:border-accent-2 aria-pressed:text-accent-2" title={me ? "Like" : "Sign in to like"}>
            {liked.length > 0 ? "♥" : "♡"} {likes}
          </button>
        </form>
        <Scribble arrow="left">{liked.length > 0 ? "made my day!" : "keeps me going"}</Scribble>
        <h2 className="text-xl font-semibold tracking-tight">{`${comments.length} ${comments.length === 1 ? "comment" : "comments"}`}</h2>
      </div>

      <ul className="space-y-4">
        {comments.map((c) => (
          <li key={c.id} className="rounded-lg border border-line bg-card p-4">
            <div className="flex items-baseline gap-2 text-sm">
              <span className="font-medium">{c.name}</span>
              {isOwner(c) && <span className="rounded bg-accent px-1.5 text-xs font-medium text-navy">author</span>}
              <time className="mr-auto text-xs text-muted-foreground" dateTime={c.createdAt.toISOString()}>{c.createdAt.toISOString().slice(0, 10)}</time>
              {(owner || me?.id === c.userId) && (
                <form action={deleteComment}>
                  <input type="hidden" name="id" value={c.id} />
                  <button className="text-xs text-muted-foreground hover:text-accent-2">Delete</button>
                </form>
              )}
            </div>
            <p className="mt-2 whitespace-pre-line text-sm">{c.body}</p>
          </li>
        ))}
      </ul>

      {me ? <CommentForm page={page} /> : (
        <div className="space-y-2">
          <p className="text-sm text-muted-foreground">Sign in to like or comment. Only your name is shown.</p>
          <SignInButtons callbackURL={page} />
        </div>
      )}
    </div>
  );
}
