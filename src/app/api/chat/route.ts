import { CHAT_LIMITS, cleanMessages, systemPrompt } from "@/lib/chat-rules";
import { streamChat, text } from "@/lib/llm";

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

export async function POST(req: Request) {
  if (!LLM_URL || !LLM_API_KEY || !LLM_MODEL) return text("The assistant is offline right now.", 503);
  const ip = req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (Number(req.headers.get("content-length") ?? 0) > 32_000) return text("That message is too long.", 413);
  if (limited(ip)) return text(`That's a lot of questions. Try again in ${CHAT_LIMITS.minutes} minutes.`, 429);
  const messages = cleanMessages(await req.json().then((b) => b?.messages, () => null));
  if (!messages) return text("That message couldn't be read.", 400);

  return streamChat({ key: LLM_API_KEY, model: LLM_MODEL, system: systemPrompt, messages, maxTokens: 1500, timeoutMs: 60_000 });
}
