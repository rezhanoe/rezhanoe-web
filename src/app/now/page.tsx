import type { Metadata } from "next";
import { Discussion } from "@/components/discussion";
import { Divider, PageTitle, Panel } from "@/components/panel";

export const metadata: Metadata = { title: "Now" };

const updated = "December 2026";
const now = [
  ["At work", "Building eTesting Phase 2: ASP.NET Core and Next.js, with REST and RabbitMQ integration to Oracle ERP."],
  ["Learning", "AI engineering in my homelab: an LLM gateway, retrieval over my own documents, and evaluation with real confidence intervals."],
  ["Building", "This site, in public and stage by stage: portfolio first, then comments, a blog and an assistant that answers questions about my work."],
];

export default function Now() {
  return (
    <>
      <PageTitle title="Now" lead={`What I am focused on. Updated ${updated}.`} />
      <Divider />
      <Panel>
        <dl className="divide-y divide-line">
          {now.map(([label, text]) => (
            <div key={label} className="grid gap-1 p-4 sm:grid-cols-[8rem_1fr]">
              <dt className="font-mono text-xs font-semibold tracking-wider text-accent-strong uppercase sm:pt-1">{label}</dt>
              <dd className="leading-relaxed">{text}</dd>
            </div>
          ))}
        </dl>
      </Panel>
      <Divider />
      <Discussion page="/now" />
    </>
  );
}
