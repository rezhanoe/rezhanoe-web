"use client";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp, Sparkles, X } from "lucide-react";
import { profile } from "@/content/profile";
import { Linkedin, Whatsapp } from "./brand-icons";

type Message = { role: "user" | "assistant"; content: string };
const KEY = "rezha-chat";
const GREETING = "Hi, I'm Rezha's assistant. Ask me about his integration work, the GxP systems he has validated, or whether he is open to new roles.";
const STARTERS = ["What systems has Rezha integrated?", "Which GxP applications has he validated?", "Is he open to new roles?", "Apa pengalaman Rezha dengan Oracle ERP?"];

// Minimal markdown for chat replies: paragraphs, bullet or numbered lists, **bold** and bare links.
function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (/^https?:\/\//.test(part)) return <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="link break-all">{part.replace(/^https?:\/\//, "")}</a>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}
function Markdown({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  text.split(/\n{2,}/).forEach((block, b) => {
    const lines = block.split("\n").filter((l) => l.trim());
    if (lines.length && lines.every((l) => /^\s*([-*]|\d+\.)\s/.test(l))) {
      const ordered = /^\s*\d+\./.test(lines[0]);
      const List = ordered ? "ol" : "ul";
      blocks.push(<List key={b} className={`space-y-1 pl-5 ${ordered ? "list-decimal" : "list-disc marker:text-accent-2"}`}>{lines.map((l, i) => <li key={i}>{inline(l.replace(/^\s*([-*]|\d+\.)\s/, ""))}</li>)}</List>);
    } else if (lines.length) {
      blocks.push(<p key={b}>{lines.map((l, i) => <Fragment key={i}>{i > 0 && <br />}{inline(l.replace(/^#+\s/, ""))}</Fragment>)}</p>);
    }
  });
  return <div className="space-y-2">{blocks}</div>;
}

export function ChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const end = useRef<HTMLDivElement>(null);

  // Restore this tab's conversation; /#chat (where /ask redirects) opens the panel.
  useEffect(() => {
    const saved = sessionStorage.getItem(KEY);
    if (saved) setMessages(JSON.parse(saved)); // eslint-disable-line react-hooks/set-state-in-effect
    if (location.hash === "#chat") setOpen(true);
  }, []);
  useEffect(() => { if (!busy) sessionStorage.setItem(KEY, JSON.stringify(messages)); }, [messages, busy]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [messages, open]);
  useEffect(() => { if (open) input.current?.focus(); }, [open]);

  function close() {
    setOpen(false);
    requestAnimationFrame(() => launcher.current?.focus()); // the launcher is hidden on phones until the panel closes
    if (location.hash === "#chat") history.replaceState(null, "", location.pathname + location.search);
  }

  // Focus stays inside the open panel; Esc closes it.
  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") return close();
    if (e.key !== "Tab" || !panel.current) return;
    const items = [...panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled]), textarea")];
    const first = items[0], last = items.at(-1)!;
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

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
      for (let c = await reader.read(); !c.done; c = await reader.read()) show((answer += c.value));
      if (!answer) show("No answer came back. Please try again.");
    } catch (e) {
      show((e as Error).message || "The assistant is offline right now.");
    } finally {
      setBusy(false);
      input.current?.focus();
    }
  }

  if (pathname.startsWith("/lab")) return null;

  return (
    <>
      <button
        ref={launcher}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Close chat" : "Chat with Rezha's assistant"}
        className={`fixed right-4 bottom-4 z-50 grid size-14 place-items-center rounded-full bg-linear-to-br from-accent to-accent-2 text-navy shadow-lg ring-1 ring-white/10 transition hover:scale-105 active:scale-95 motion-reduce:transition-none ${open ? "max-sm:hidden" : ""}`}
      >
        {open ? <X className="size-6" /> : <Sparkles className="size-6" />}
        {!open && <span className="absolute top-0.5 right-0.5 size-3 rounded-full border-2 border-background bg-navy dark:bg-white" aria-hidden />}
      </button>

      <div
        ref={panel}
        id="chat-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="chat-title"
        inert={!open}
        onKeyDown={onKeyDown}
        className={`fixed z-50 flex flex-col overflow-hidden border-line bg-card text-foreground shadow-2xl transition duration-200 ease-out motion-reduce:transition-none max-sm:inset-x-0 max-sm:top-0 max-sm:h-dvh sm:right-4 sm:bottom-22 sm:h-[min(620px,calc(100dvh-7rem))] sm:w-[390px] sm:origin-bottom-right sm:rounded-2xl sm:border ${open ? "visible translate-y-0 opacity-100 sm:scale-100" : "invisible translate-y-4 opacity-0 sm:scale-95"}`}
      >
        <header className="flex items-center gap-3 border-b border-line bg-navy px-4 py-3 text-white">
          <span className="relative">
            <AiAvatar className="size-9" />
            <span className="absolute -right-0.5 -bottom-0.5 size-3 rounded-full border-2 border-navy bg-emerald-400" aria-hidden />
          </span>
          <div className="flex-1 leading-tight">
            <h2 id="chat-title" className="font-semibold">Rezha&apos;s Assistant</h2>
            <p className="text-xs text-white/70">Online · answers from this site</p>
          </div>
          <button type="button" onClick={close} aria-label="Close chat" className="grid size-10 place-items-center rounded-md text-white/80 transition hover:bg-white/10 hover:text-white"><X className="size-5" /></button>
        </header>

        <div className="flex-1 space-y-4 overflow-y-auto p-4 text-sm leading-relaxed" aria-live="polite">
          <Bubble role="assistant"><p>{GREETING}</p></Bubble>
          {messages.length === 0 && (
            <div className="flex flex-col items-start gap-2 pl-9">
              {STARTERS.map((s) => (
                <button key={s} type="button" onClick={() => ask(s)} className="rounded-full border border-line px-3 py-1.5 text-left text-[13px] text-muted-foreground transition hover:border-accent hover:bg-tint hover:text-foreground active:scale-95">{s}</button>
              ))}
            </div>
          )}
          {messages.map((m, i) => (
            <Bubble key={i} role={m.role}>
              {m.content ? (m.role === "assistant" ? <Markdown text={m.content} /> : m.content) : <Typing />}
            </Bubble>
          ))}
          <div ref={end} />
        </div>

        <div className="border-t border-line p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <form onSubmit={(e) => { e.preventDefault(); ask(input.current?.value ?? ""); }} className="flex items-end gap-2 rounded-xl border border-line bg-background p-1.5 focus-within:border-accent">
            <label htmlFor="chat-input" className="sr-only">Your question</label>
            <textarea id="chat-input" ref={input} rows={1} maxLength={1000} placeholder="Ask about Rezha's work…" className="max-h-32 min-h-10 flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none [field-sizing:content]"
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(e.currentTarget.value); } }} />
            <button type="submit" disabled={busy} aria-label="Send" className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent text-navy transition hover:brightness-105 active:scale-95 disabled:opacity-50"><ArrowUp className="size-5" /></button>
          </form>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1"><Sparkles className="size-3" aria-hidden />AI-generated, may be inaccurate.</span>
            <span className="inline-flex items-center gap-3">
              Prefer a person?
              <a href={profile.links.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Rezha" className="hover:text-foreground"><Whatsapp className="size-4" /></a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Rezha on LinkedIn" className="hover:text-foreground"><Linkedin className="size-4" /></a>
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

function AiAvatar({ className }: { className: string }) {
  return <span className={`grid place-items-center rounded-full bg-linear-to-br from-accent to-accent-2 text-navy ${className}`} aria-hidden><Sparkles className="size-1/2" /></span>;
}

function Bubble({ role, children }: { role: Message["role"]; children: ReactNode }) {
  if (role === "user") return <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-navy px-3.5 py-2 whitespace-pre-wrap text-white dark:bg-accent dark:text-navy">{children}</div>;
  return (
    <div className="flex items-start gap-2">
      <AiAvatar className="mt-0.5 size-7 shrink-0" />
      <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-tint px-3.5 py-2">{children}</div>
    </div>
  );
}

function Typing() {
  return (
    <span className="flex gap-1 py-1.5" role="img" aria-label="Typing">
      {[0, 150, 300].map((d) => <span key={d} className="size-1.5 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none" style={{ animationDelay: `${d}ms` }} />)}
    </span>
  );
}
