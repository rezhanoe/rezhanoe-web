// Pure rules for the private lab notes, so tests run with plain `node --test`.
export const NOTE_KINDS = ["runbook", "changelog"] as const;
export type NoteKind = (typeof NOTE_KINDS)[number];

// shortcut: pattern check, not a full secret scanner; catches the usual paste mistakes.
const SECRET_PATTERNS: [RegExp, string][] = [
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "a private key"],
  [/(password|passwd|pwd|secret|token|api[_-]?key)\w*\s*[:=]\s*(?!\$\{)\S{4,}/i, "a credential assignment"],
  [/\b(ghp|gho|github_pat|sk|xox[bp])[-_][A-Za-z0-9_]{16,}/, "an API token"],
  [/\b[A-Za-z0-9+/_-]{40,}={0,2}(?![A-Za-z0-9+/_=-])/, "a long key-like string"],
  [/:\/\/[^\s:/@]+:(?!\$\{)[^\s@/]+@/, "a URL with a password"],
];

export function findSecret(text: string): string | null {
  for (const [re, what] of SECRET_PATTERNS) if (re.test(text)) return what;
  return null;
}

export function cleanNote(form: { kind: unknown; title: unknown; body: unknown }):
  | { ok: true; note: { kind: NoteKind; title: string; body: string } }
  | { ok: false; error: string } {
  const kind = NOTE_KINDS.find((k) => k === form.kind);
  const title = typeof form.title === "string" ? form.title.trim() : "";
  const body = typeof form.body === "string" ? form.body.replace(/\r\n/g, "\n").trim() : "";
  if (!kind) return { ok: false, error: "Pick runbook or changelog." };
  if (!title || title.length > 120) return { ok: false, error: "Title is required, up to 120 characters." };
  if (!body || body.length > 20000) return { ok: false, error: "Body is required, up to 20,000 characters." };
  const secret = findSecret(`${title}\n${body}`);
  if (secret) return { ok: false, error: `This looks like ${secret}. Write where the secret lives (e.g. "in .env on the Docker host"), not the secret.` };
  return { ok: true, note: { kind, title, body } };
}
