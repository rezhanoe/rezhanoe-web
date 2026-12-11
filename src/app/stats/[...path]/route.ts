// First-party proxy for Umami: only the tracker script and its event endpoint, nothing of the admin UI.
const ALLOWED = new Set(["script.js", "api/send"]);
const PASS = ["content-type", "user-agent", "accept-language", "cf-connecting-ip", "cf-ipcountry", "x-forwarded-for"];

async function proxy(req: Request, { params }: RouteContext<"/stats/[...path]">) {
  const path = (await params).path.join("/");
  if (!ALLOWED.has(path) || !process.env.UMAMI_URL) return new Response(null, { status: 404 });
  const headers = new Headers();
  for (const k of PASS) { const v = req.headers.get(k); if (v) headers.set(k, v); }
  try {
    const r = await fetch(`${process.env.UMAMI_URL}/${path}`, { method: req.method, headers, body: req.method === "POST" ? await req.text() : undefined, cache: "no-store", signal: AbortSignal.timeout(5000) });
    return new Response(r.body, { status: r.status, headers: { "content-type": r.headers.get("content-type") ?? "text/plain", "cache-control": path === "script.js" ? "public, max-age=3600" : "no-store" } });
  } catch {
    return new Response(null, { status: 502 });
  }
}

export { proxy as GET, proxy as POST };
