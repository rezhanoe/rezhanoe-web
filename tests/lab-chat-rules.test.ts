import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { cleanMessages, systemPrompt, CHAT_LIMITS } from "../src/lib/chat-rules.ts";
import { LAB_ANSWER_CHARS, labPrompt } from "../src/lib/lab-chat-rules.ts";

test("lab prompt carries every source, and says so when one is missing", () => {
  const full = labPrompt({ catalog: "CATALOG", knowledge: "AUDIT", notes: [{ kind: "runbook", title: "Restart NPM", body: "steps", createdAt: new Date("2026-12-12") }] });
  for (const s of ["CATALOG", "AUDIT", "runbook: Restart NPM (2026-12-12)", "steps"]) assert.ok(full.includes(s), s);
  assert.match(labPrompt({ catalog: null, knowledge: null, notes: [] }), /\(not available\)/);
});

test("long lab answers can be sent back, only with the lab limit", () => {
  const history = [{ role: "user", content: "a" }, { role: "assistant", content: "x".repeat(CHAT_LIMITS.chars * 5) }, { role: "user", content: "b" }];
  assert.equal(cleanMessages(history), null);
  assert.equal(cleanMessages(history, LAB_ANSWER_CHARS)?.length, 3);
});

test("the public assistant never touches private sources", () => {
  const route = readFileSync(new URL("../src/app/api/chat/route.ts", import.meta.url), "utf8");
  assert.doesNotMatch(route, /lab|readFile|@\/db/i);
  assert.doesNotMatch(systemPrompt, /192\.168\.|10\.20\.20\./);
});
