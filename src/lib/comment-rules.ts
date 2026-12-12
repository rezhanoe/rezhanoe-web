// Pure rules, no imports, so tests run with plain `node --test`.
export const MAX_COMMENT_LENGTH = 2000;
export const RATE_LIMIT = { count: 5, minutes: 10 };

export function cleanComment(input: unknown): { ok: true; body: string } | { ok: false; error: string } {
  if (typeof input !== "string") return { ok: false, error: "Comment is empty." };
  const body = input.replace(/\r\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  if (!body) return { ok: false, error: "Comment is empty." };
  if (body.length > MAX_COMMENT_LENGTH) return { ok: false, error: `Keep it under ${MAX_COMMENT_LENGTH} characters.` };
  return { ok: true, body };
}

// Only site paths, optionally with a section anchor ("/portfolio#ews"), so a crafted form cannot attach comments to arbitrary strings.
export function cleanPage(input: unknown): string | null {
  return typeof input === "string" && /^\/[a-z0-9\-/]{0,120}(#[a-z0-9-]{1,40})?$/.test(input) ? input : null;
}

// Apprise drops the title field on this hub, so the title goes inside the body.
export function commentNotification(p: { author: string; page: string; body: string; siteUrl: string }) {
  const preview = p.body.length > 300 ? p.body.slice(0, 300) + "…" : p.body;
  return `💬 New comment on rezhanoe.com\n${p.author} on ${p.page}:\n\n${preview}\n\n${p.siteUrl}${p.page}`;
}
