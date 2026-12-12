import { test } from "node:test";
import assert from "node:assert/strict";
import { cleanComment, cleanPage, commentNotification, MAX_COMMENT_LENGTH } from "../src/lib/comment-rules.ts";

test("comment is trimmed and blank runs collapsed", () => {
  assert.deepEqual(cleanComment("  hi\r\n\r\n\r\n\r\nthere  "), { ok: true, body: "hi\n\nthere" });
});

test("empty, non-string and too-long comments are rejected", () => {
  assert.equal(cleanComment("   ").ok, false);
  assert.equal(cleanComment(null).ok, false);
  assert.equal(cleanComment("x".repeat(MAX_COMMENT_LENGTH + 1)).ok, false);
  assert.equal(cleanComment("x".repeat(MAX_COMMENT_LENGTH)).ok, true);
});

test("only site paths are accepted as pages", () => {
  assert.equal(cleanPage("/portfolio"), "/portfolio");
  assert.equal(cleanPage("/blog/my-post-1"), "/blog/my-post-1");
  assert.equal(cleanPage("/portfolio#ews"), "/portfolio#ews");
  for (const bad of ["portfolio", "https://evil.com", "/a b", "/<script>", "/portfolio#", "/p#a#b", "/p#<x>", null, "/" + "a".repeat(200)]) assert.equal(cleanPage(bad), null);
});

test("notification carries the title inside the body", () => {
  const msg = commentNotification({ author: "Ann", page: "/now", body: "y".repeat(400), siteUrl: "https://rezhanoe.com" });
  assert.match(msg, /^💬 New comment on rezhanoe.com\nAnn on \/now:/);
  assert.match(msg, /y{300}…/);
  assert.ok(msg.endsWith("https://rezhanoe.com/now"));
});
