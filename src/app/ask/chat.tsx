"use client";
import { useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };
const STARTERS = ["What systems has Rezha integrated?", "Which GxP applications has he validated?", "Is he open to new roles?", "Apa pengalaman Rezha dengan Oracle ERP?"];

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLTextAreaElement>(null);
  const end = useRef<HTMLDivElement>(null);

  async function ask(question: string) {
    question = question.trim();
    if (!question || busy) return;
    const history: Message[] = [...messages, { role: "user" as const, content: question }].slice(-12);
    setMessages([...history, { role: "assistant", content: "" }]);
    setBusy(true);
    if (input.current) input.current.value = "";
    let answer = "";
    const show = (content: string) => setMessages([...history, { role: "assistant", content }]);
    try {
      const r = await fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: history }) });
      if (!r.ok || !r.body) throw new Error(await r.text());
      const reader = r.body.pipeThrough(new TextDecoderStream()).getReader();
      for (let c = await reader.read(); !c.done; c = await reader.read()) {
        answer += c.value;
        show(answer);
        end.current?.scrollIntoView({ block: "nearest" });
      }
      if (!answer) show("No answer came back. Please try again.");
    } catch (e) {
      show((e as Error).message || "The assistant is offline right now.");
    } finally {
      setBusy(false);
      input.current?.focus();
    }
  }

  return (
    <div className="p-4">
      {messages.length === 0 ? (
        <div className="flex flex-wrap gap-2">
          {STARTERS.map((s) => (
            <button key={s} onClick={() => ask(s)} className="rounded-full border border-line px-3 py-1.5 text-sm text-muted-foreground transition hover:border-accent hover:text-foreground active:scale-95">{s}</button>
          ))}
        </div>
      ) : (
        <ol className="space-y-4" aria-live="polite">
          {messages.map((m, i) => (
            <li key={i} className={m.role === "user" ? "ml-auto w-fit max-w-[85%] rounded-lg bg-tint px-3 py-2" : "max-w-prose whitespace-pre-wrap leading-relaxed"}>
              {m.content || <span className="inline-block size-2 animate-pulse rounded-full bg-accent-2" aria-label="Thinking" />}
            </li>
          ))}
        </ol>
      )}
      <div ref={end} />
      <form onSubmit={(e) => { e.preventDefault(); ask(input.current?.value ?? ""); }} className="mt-4 flex items-end gap-2 rounded-lg border border-line bg-card p-2 focus-within:border-accent">
        <label htmlFor="ask" className="sr-only">Your question</label>
        <textarea id="ask" ref={input} rows={2} maxLength={1000} placeholder="Ask about Rezha's work, skills or availability…" className="flex-1 resize-none bg-transparent px-2 py-1 outline-none"
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(e.currentTarget.value); } }} />
        <button type="submit" disabled={busy} aria-label="Send" className="grid size-11 place-items-center rounded-md bg-accent text-navy transition hover:brightness-105 active:scale-95 disabled:opacity-50"><ArrowUp className="size-5" /></button>
      </form>
    </div>
  );
}
