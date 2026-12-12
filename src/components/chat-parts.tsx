"use client";
import { Fragment, useRef, useState, type ReactNode } from "react";
import { Sparkles } from "lucide-react";

type Message = { role: "user" | "assistant"; content: string };

// One conversation with a streaming plain-text endpoint; shared by the public widget and the lab panel.
export function useChat(endpoint: string) {
  const input = useRef<HTMLTextAreaElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);

  async function ask(question: string) {
    question = question.trim();
    if (!question || busy) return;
    // Turns alternate, so an odd count keeps the first one a question.
    const history: Message[] = [...messages, { role: "user" as const, content: question }].slice(-11);
    setMessages([...history, { role: "assistant", content: "" }]);
    setBusy(true);
    if (input.current) input.current.value = "";
    let answer = "";
    const show = (content: string) => setMessages([...history, { role: "assistant", content }]);
    try {
      const r = await fetch(endpoint, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: history }) });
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

  return { input, messages, setMessages, busy, ask };
}

// Minimal markdown for chat replies: paragraphs, bullet or numbered lists, **bold** and bare links.
function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (/^https?:\/\//.test(part)) return <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="link break-all">{part.replace(/^https?:\/\//, "")}</a>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}
export function Markdown({ text }: { text: string }) {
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

export function AiAvatar({ className }: { className: string }) {
  return <span className={`grid place-items-center rounded-full bg-linear-to-br from-accent to-accent-2 text-navy ${className}`} aria-hidden><Sparkles className="size-1/2" /></span>;
}

export function Bubble({ role, children }: { role: Message["role"]; children: ReactNode }) {
  if (role === "user") return <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-navy px-3.5 py-2 whitespace-pre-wrap text-white dark:bg-accent dark:text-navy">{children}</div>;
  return (
    <div className="flex items-start gap-2">
      <AiAvatar className="mt-0.5 size-7 shrink-0" />
      <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-tint px-3.5 py-2">{children}</div>
    </div>
  );
}

export function Typing() {
  return (
    <span className="flex gap-1 py-1.5" role="img" aria-label="Typing">
      {[0, 150, 300].map((d) => <span key={d} className="size-1.5 animate-bounce rounded-full bg-muted-foreground motion-reduce:animate-none" style={{ animationDelay: `${d}ms` }} />)}
    </span>
  );
}
