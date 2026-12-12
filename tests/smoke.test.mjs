// Smoke test against a running server: BASE_URL=http://localhost:3000 node --test tests/
import { test } from "node:test";
import assert from "node:assert/strict";

const base = process.env.BASE_URL ?? "http://localhost:3000";
const pages = ["/", "/portfolio", "/cv", "/blog", "/now", "/uses", "/contact", "/login", "/blog/building-rezhanoe-com", "/robots.txt", "/sitemap.xml"];
// Public pages show capabilities, never internals: tooling names, container ids, host:port or topology words.
const privateInfra = /\bWAHA\b|\bpct (exec|push)\b|\bCT ?1\d\d\b|\b(localhost|\d{1,3}(\.\d{1,3}){3}):\d{2,5}\b|homelab|proxmox|tailscale|claude|anthropic|\/opt\/stacks/i;
// The WhatsApp button goes through /wa; no page may print a phone number or a wa.me link with one.
const phone = /wa\.me\/\d|\+?62[\s-]?8\d{2}[\s-]?\d{3,4}[\s-]?\d{3,4}/;
const privateIp = /\b(10\.\d{1,3}|192\.168|172\.(1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b|\b100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d{1,3}\.\d{1,3}\b/;

for (const path of pages) {
  test(`GET ${path}`, async () => {
    const res = await fetch(base + path);
    assert.equal(res.status, 200);
    // The CDN prepends a list of blocked AI crawlers to robots.txt; bot names are not our content.
    const html = (await res.text()).replace(/^User-agent:.*$/gim, "");
    assert.doesNotMatch(html, privateIp, `private IP leaked on ${path}`);
    assert.doesNotMatch(html, privateInfra, `private infrastructure detail on ${path}`);
    assert.doesNotMatch(html, phone, `phone number shown on ${path}`);
  });
}

// Live, Cloudflare Access sends guests to its login first; the container itself shows the private notice.
test("lab is closed to guests", async () => {
  const res = await fetch(base + "/lab", { redirect: "manual" });
  if (res.status === 302) return assert.match(res.headers.get("location") ?? "", /^https:\/\/[\w-]+\.cloudflareaccess\.com\//);
  const html = await res.text();
  assert.match(html, /This area is private/);
  assert.doesNotMatch(html, /Containers|Add a note/);
});

test("lab assistant is closed to guests", async () => {
  const r = await fetch(base + "/lab/chat", { method: "POST", redirect: "manual", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: [{ role: "user", content: "hi" }] }) });
  assert.ok([302, 403].includes(r.status), String(r.status)); // 302 is Cloudflare Access, 403 the app itself
});

test("blog post renders with a LinkedIn share link", async () => {
  const html = await (await fetch(base + "/blog/building-rezhanoe-com")).text();
  assert.match(html, /linkedin\.com\/sharing\/share-offsite\/\?url=https%3A%2F%2Frezhanoe\.com%2Fblog%2Fbuilding-rezhanoe-com/);
});

// The first render of an unlisted slug streams, so the status can be 200; the page is still the 404 and noindex.
test("unknown blog post is the site's 404", async () => {
  const r = await fetch(base + "/blog/nope");
  const html = await r.text();
  assert.ok([200, 404].includes(r.status), String(r.status));
  assert.match(html, /Page Not Found/);
  assert.match(html, /noindex/);
});

test("stats proxy exposes only the tracker", async () => {
  assert.equal((await fetch(base + "/stats/api/auth/login", { method: "POST" })).status, 404);
});

test("www redirects to the apex", async () => {
  // fetch cannot set Host, so use node:http.
  const { request } = await import("node:http");
  const r = await new Promise((ok, fail) => request(base + "/blog?x=1", { headers: { host: "www.rezhanoe.com" } }, ok).on("error", fail).end());
  r.resume();
  assert.equal(r.statusCode, 308);
  assert.equal(r.headers.location, "https://rezhanoe.com/blog?x=1");
});

test("chat refuses bad input or is offline, never 500", async () => {
  const r = await fetch(base + "/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: [{ role: "system", content: "x" }] }) });
  assert.ok([400, 503].includes(r.status), String(r.status));
});

test("/ask opens the chat widget on the home page", async () => {
  const r = await fetch(base + "/ask", { redirect: "manual" });
  assert.equal(r.status, 307);
  assert.match(r.headers.get("location"), /\/#chat$/);
});

test("search engines get a sitemap, closed private paths and structured data", async () => {
  const robots = await (await fetch(base + "/robots.txt")).text();
  assert.match(robots, /Disallow: \/lab/);
  assert.match(robots, /Sitemap: https:\/\/rezhanoe\.com\/sitemap\.xml/);
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  assert.match(sitemap, /<loc>https:\/\/rezhanoe\.com\/cv<\/loc>/);
  assert.doesNotMatch(sitemap, /\/lab/); // no private pages
  assert.match(sitemap, /\/blog\/building-rezhanoe-com/); // published posts are listed
  const home = await (await fetch(base + "/")).text();
  assert.match(home, /"@type":"Person"/);
  assert.match(home, /rel="canonical" href="https:\/\/rezhanoe\.com"/);
});

test("security headers are set", async () => {
  const h = (await fetch(base + "/")).headers;
  assert.match(h.get("content-security-policy") ?? "", /frame-ancestors 'none'/);
  assert.equal(h.get("x-content-type-options"), "nosniff");
  assert.match(h.get("strict-transport-security") ?? "", /max-age=\d+/);
  assert.equal(h.get("x-powered-by"), null);
});

test("unknown pages get the site's 404", async () => {
  const r = await fetch(base + "/no-such-page");
  assert.equal(r.status, 404);
  assert.match(await r.text(), /Page Not Found/);
});

test("health", async () => {
  const res = await fetch(base + "/api/health");
  assert.deepEqual(await res.json(), { ok: true });
});

// Needs the database: proves migrations ran and the discussion query works.
for (const path of ["/portfolio", "/now"]) {
  test(`discussion renders on ${path}`, async () => {
    const html = await (await fetch(base + path)).text();
    assert.match(html, /0 comments/);
    assert.match(html, /Sign in to like or comment/);
  });
}

test("auth API answers with no session", async () => {
  const res = await fetch(base + "/api/auth/get-session");
  assert.equal(res.status, 200);
  assert.equal(await res.json(), null);
});

test("contact lists WhatsApp through /wa, never the number", async () => {
  assert.match(await (await fetch(base + "/contact")).text(), /href="\/wa"/);
});

test("/wa redirects to WhatsApp, or to /contact when the number is not set", async () => {
  const res = await fetch(base + "/wa", { redirect: "manual" });
  assert.equal(res.status, 302);
  assert.match(res.headers.get("location") ?? "", /^(https:\/\/wa\.me\/\d+|\/contact)$/);
});

test("CV is a page, not a public PDF", async () => {
  assert.equal((await fetch(base + "/cv.pdf")).status, 404);
});

test("unknown page is 404", async () => {
  assert.equal((await fetch(base + "/nope")).status, 404);
});

test("the infrastructure check itself catches leaks", () => {
  for (const leak of ["WAHA + Apprise", "pct exec <ctid>", "on CT 199", "10.0.0.5:3300", "localhost:4000", "my Homelab", "Proxmox VE", "/opt/stacks/x", "Claude Code", "by Anthropic"]) assert.match(leak, privateInfra, leak);
  for (const ok of ["Next.js 16.5.1", "at 12:30", "2026-12-11", "Zero-trust edge"]) assert.doesNotMatch(ok, privateInfra, ok);
});

test("the IP check itself catches leaks", () => {
  assert.match("host 10.0.0.5", privateIp);
  assert.match("lan 192.168.1.10", privateIp);
  assert.match("tailscale 100.64.1.2", privateIp);
  assert.doesNotMatch("version 16.5.1 and 2010.1.1", privateIp);
});
