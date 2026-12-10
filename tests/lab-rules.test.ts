import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanNote, findSecret } from "../src/lib/lab-rules.ts";

test("secrets are refused", () => {
  for (const s of [
    "DB_PASSWORD=hunter2hunter2",
    "token: abcd1234efgh",
    "ghp_" + "a".repeat(36),
    "-----BEGIN OPENSSH PRIVATE KEY-----",
    "postgres://web:s3cret@db:5432/web",
    "x".repeat(48),
  ]) assert.ok(findSecret(s), s);
});

test("pointers to secrets are fine", () => {
  for (const s of [
    "The DB password lives in /opt/stacks/rezhanoe-web/.env (chmod 600).",
    "Rotate the token in the GitHub settings, then restart the stack.",
    "docker compose pull && docker compose up -d",
    "postgres://web:${DB_PASSWORD}@db:5432/web",
  ]) assert.equal(findSecret(s), null, s);
});

test("note shape is checked", () => {
  assert.equal(cleanNote({ kind: "other", title: "t", body: "b" }).ok, false);
  assert.equal(cleanNote({ kind: "runbook", title: " ", body: "b" }).ok, false);
  const ok = cleanNote({ kind: "changelog", title: " Upgraded NPM ", body: "v2.12\r\n" });
  assert.deepEqual(ok, { ok: true, note: { kind: "changelog", title: "Upgraded NPM", body: "v2.12" } });
});
