import { readFile } from "node:fs/promises";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { labNote } from "@/db/app-schema";
import { getSession, isOwner } from "@/lib/auth";
import { cleanMessages } from "@/lib/chat-rules";
import { LAB_ANSWER_CHARS, labPrompt } from "@/lib/lab-chat-rules";
import { streamChat, text } from "@/lib/llm";

// Its own key and model, never the public assistant's: separate budget, separate revocation.
const { LLM_URL, LAB_LLM_API_KEY, LAB_LLM_MODEL } = process.env;
const LAB_DIR = process.env.LAB_DIR ?? "/app/lab";
const read = (name: string) => readFile(/* turbopackIgnore: true */ `${LAB_DIR}/${name}`, "utf8").catch(() => null);

// Under /lab so Cloudflare Access covers it too; the owner check here is the one that counts.
export async function POST(req: Request) {
  const session = await getSession();
  if (!isOwner(session?.user)) return text("Owner only.", 403);
  if (!LLM_URL || !LAB_LLM_API_KEY || !LAB_LLM_MODEL) return text("The lab assistant is not configured yet. See docs/lab.md.", 503);
  if (Number(req.headers.get("content-length") ?? 0) > 200_000) return text("That message is too long.", 413);
  const messages = cleanMessages(await req.json().then((b) => b?.messages, () => null), LAB_ANSWER_CHARS);
  if (!messages) return text("That message couldn't be read. Start a new chat.", 400);

  const [catalog, knowledge, notes] = await Promise.all([read("catalog.json"), read("knowledge.md"), db.select().from(labNote).orderBy(desc(labNote.createdAt))]);
  // Reasoning models think inside max_tokens; 2,500 was measured to run out before the first word.
  return streamChat({ key: LAB_LLM_API_KEY, model: LAB_LLM_MODEL, system: labPrompt({ catalog, knowledge, notes }), messages, maxTokens: 8000, timeoutMs: 120_000 });
}
