import { CHAT_LIMITS, cleanMessages, systemPrompt } from "@/lib/chat-rules";

// OpenAI-compatible endpoint on the self-hosted LiteLLM gateway. Unset means the chat is off.
const { LLM_URL, LLM_API_KEY, LLM_MODEL } = process.env;

// shortcut: per-process memory, resets on restart and is per container; move to Postgres if it ever runs as more than one replica.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(), since = now - CHAT_LIMITS.minutes * 60_000;
  const recent = (hits.get(ip) ?? []).filter((t) => t > since);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > CHAT_LIMITS.perIp;
}

const text = (body: string, status: number) => new Response(body, { status, headers: { "content-type": "text/plain; charset=utf-8" } });

export async function POST(req: Request) {
  if (!LLM_URL || !LLM_API_KEY || !LLM_MODEL) return text("The assistant is offline right now.", 503);
  const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (Number(req.headers.get("content-length") ?? 0) > 32_000) return text("That message is too long.", 413);
  if (limited(ip)) return text(`That's a lot of questions. Try again in ${CHAT_LIMITS.minutes} minutes.`, 429);
  const messages = cleanMessages(await req.json().then((b) => b?.messages, () => null));
  if (!messages) return text("That message couldn't be read.", 400);

  const upstream = await fetch(`${LLM_URL}/v1/chat/completions`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${LLM_API_KEY}` },
    body: JSON.stringify({ model: LLM_MODEL, stream: true, temperature: 0.2, max_tokens: 1500, messages: [{ role: "system", content: systemPrompt }, ...messages] }),
    signal: AbortSignal.timeout(60_000),
  }).catch((e) => (console.error("chat upstream", e), null));
  if (!upstream?.ok || !upstream.body) {
    if (upstream) console.error("chat upstream", upstream.status, (await upstream.text()).slice(0, 300));
    return text("The assistant is offline right now.", 502);
  }

  // Server-sent events in, plain text out.
  let buffer = "";
  const decoder = new TextDecoder(), encoder = new TextEncoder();
  const toText = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, out) {
      buffer += decoder.decode(chunk, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop()!;
      for (const line of lines) {
        if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
        try {
          const delta = JSON.parse(line.slice(6)).choices?.[0]?.delta?.content;
          if (delta) out.enqueue(encoder.encode(delta));
        } catch { /* keep-alive or partial frame */ }
      }
    },
  });
  return new Response(upstream.body.pipeThrough(toText), { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });
}
