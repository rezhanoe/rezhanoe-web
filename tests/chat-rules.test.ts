import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanMessages, systemPrompt, CHAT_LIMITS } from "../src/lib/chat-rules.ts";

test("cleanMessages accepts a normal history and trims", () => {
  assert.deepEqual(cleanMessages([{ role: "user", content: " hi " }]), [{ role: "user", content: "hi" }]);
});

test("cleanMessages rejects bad input", () => {
  assert.equal(cleanMessages([]), null);
  assert.equal(cleanMessages([{ role: "system", content: "x" }]), null);
  assert.equal(cleanMessages([{ role: "user", content: "x".repeat(CHAT_LIMITS.chars + 1) }]), null);
  assert.equal(cleanMessages([{ role: "user", content: "a" }, { role: "assistant", content: "b" }]), null);
  assert.equal(cleanMessages(Array(CHAT_LIMITS.messages + 1).fill({ role: "user", content: "a" })), null);
});

test("system prompt keeps the vendor private", () => {
  assert.match(systemPrompt, /Never name the company, vendor or model/);
});

test("system prompt carries the site's facts but no draft posts", () => {
  assert.match(systemPrompt, /Oracle ERP/);
  assert.doesNotMatch(systemPrompt, /building-rezhanoe-com/);
});
