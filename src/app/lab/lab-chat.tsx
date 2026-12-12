"use client";
import { ArrowUp } from "lucide-react";
import { Bubble, Markdown, Typing, useChat } from "@/components/chat-parts";

const STARTERS = ["Apa yang berubah di server minggu ini?", "Kalau server utama mati, layanan apa yang ikut mati?", "Bagaimana cara rollback situs ini?"];

// Nothing is stored: the conversation is gone when the page closes.
export function LabChat() {
  const { input, messages, setMessages, busy, ask } = useChat("/lab/chat");
  return (
    <div className="space-y-4 p-4 text-sm leading-relaxed">
      {messages.length === 0 ? (
        <div className="flex flex-wrap gap-2">
          {STARTERS.map((s) => (
            <button key={s} type="button" onClick={() => ask(s)} className="rounded-full border border-line px-3 py-1.5 text-left text-[13px] text-muted-foreground transition hover:border-accent hover:bg-tint hover:text-foreground">{s}</button>
          ))}
        </div>
      ) : (
        <div className="max-h-[32rem] space-y-4 overflow-y-auto" role="log" aria-label="Conversation" aria-busy={busy} tabIndex={0}>
          {messages.map((m, i) => (
            <Bubble key={i} role={m.role}>{m.content ? (m.role === "assistant" ? <Markdown text={m.content} /> : m.content) : <Typing />}</Bubble>
          ))}
        </div>
      )}
      <form onSubmit={(e) => { e.preventDefault(); ask(input.current?.value ?? ""); }} className="flex items-end gap-2 rounded-xl border border-line bg-background p-1.5 focus-within:border-accent">
        <label htmlFor="lab-chat-input" className="sr-only">Question about the homelab</label>
        <textarea id="lab-chat-input" ref={input} rows={1} maxLength={1000} placeholder="Ask about the homelab…" className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 outline-none [field-sizing:content]"
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); ask(e.currentTarget.value); } }} />
        <button type="submit" disabled={busy} aria-label="Send" className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-navy transition hover:brightness-105 active:scale-95 disabled:opacity-50"><ArrowUp className="size-5" /></button>
      </form>
      <p className="flex flex-wrap justify-between gap-2 text-xs text-muted-foreground">
        <span>AI-generated from the catalog, audit log, docs and notes. Answers can take a minute; check before running commands.</span>
        {messages.length > 0 && <button type="button" disabled={busy} onClick={() => setMessages([])} className="underline underline-offset-4 hover:text-foreground disabled:opacity-50">New chat</button>}
      </p>
    </div>
  );
}
