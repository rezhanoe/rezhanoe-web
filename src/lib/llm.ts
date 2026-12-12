import type { ChatMessage } from "./chat-rules";

export const text = (body: string, status: number) => new Response(body, { status, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" } });

// OpenAI-compatible endpoint on the self-hosted LiteLLM gateway: server-sent events in, plain text out.
export async function streamChat({ key, model, system, messages, maxTokens, timeoutMs }: { key: string; model: string; system: string; messages: ChatMessage[]; maxTokens: number; timeoutMs: number }) {
  const upstream = await fetch(`${process.env.LLM_URL}/v1/chat/completions`, {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    body: JSON.stringify({ model, stream: true, temperature: 0.2, max_tokens: maxTokens, messages: [{ role: "system", content: system }, ...messages] }),
    signal: AbortSignal.timeout(timeoutMs),
  }).catch((e) => (console.error("chat upstream", e), null));
  if (!upstream?.ok || !upstream.body) {
    if (upstream) console.error("chat upstream", upstream.status, (await upstream.text()).slice(0, 300));
    return text("The assistant is offline right now.", 502);
  }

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
