import { profile } from "@/content/profile";

// Read-only Umami client. UMAMI_URL/USER/PASSWORD live in .env on the server; unset means "no stats".
const { UMAMI_URL, UMAMI_USER, UMAMI_PASSWORD } = process.env;
let token: string | undefined;

async function login() {
  const r = await fetch(`${UMAMI_URL}/api/auth/login`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ username: UMAMI_USER, password: UMAMI_PASSWORD }), cache: "no-store" });
  if (!r.ok) throw new Error(`umami login ${r.status}`);
  return (await r.json()).token as string;
}

async function get<T>(path: string, query: Record<string, string>, retry = true): Promise<T | null> {
  if (!UMAMI_URL || !UMAMI_PASSWORD) return null;
  try {
    token ??= await login();
    const q = new URLSearchParams({ startAt: "0", endAt: String(Date.now()), ...query });
    const r = await fetch(`${UMAMI_URL}/api/websites/${profile.umamiSite}${path}?${q}`, { headers: { authorization: `Bearer ${token}` }, cache: "no-store", signal: AbortSignal.timeout(3000) });
    if (r.status === 401 && retry) { token = undefined; return get(path, query, false); }
    return r.ok ? ((await r.json()) as T) : null;
  } catch (e) {
    console.error("umami unavailable", e);
    return null;
  }
}

type Stats = { pageviews: number; visitors: number; visits: number };
export type Metric = { x: string; y: number };

export const pageViews = async (path: string) => (await get<Stats>("/stats", { path }))?.pageviews ?? null;

export async function siteStats(days = 30) {
  const since = { startAt: String(Date.now() - days * 864e5) };
  const [stats, pages, referrers, countries] = await Promise.all([
    get<Stats>("/stats", since),
    ...(["path", "referrer", "country"] as const).map((type) => get<Metric[]>("/metrics", { ...since, type, limit: "8" })),
  ]);
  return stats && { stats: stats as Stats, pages: (pages ?? []) as Metric[], referrers: (referrers ?? []) as Metric[], countries: (countries ?? []) as Metric[] };
}
