import type { Metadata } from "next";
import { Divider, PageTitle, Panel } from "@/components/panel";
import { Chat } from "./chat";

export const metadata: Metadata = { title: "Ask", description: "Ask an AI assistant about Rezha's work, grounded in this site's content." };

export default function Ask() {
  return (
    <>
      <PageTitle title="Ask about Rezha" lead="An assistant that answers from this site's content, running on self-hosted infrastructure." />
      <Divider />
      <Panel>
        <Chat />
        <p className="border-t border-line px-4 py-3 text-xs text-muted-foreground">Answers can be wrong; the CV and projects pages are the source. Questions are not stored.</p>
      </Panel>
      <div className="h-6 border-x border-line" aria-hidden />
    </>
  );
}
