import type { Metadata } from "next";
import { Discussion } from "@/components/discussion";
import { Divider, PageTitle, Panel } from "@/components/panel";

export const metadata: Metadata = { title: "Now", description: "What Rezha Nugraha is building and focused on right now.", alternates: { canonical: "/now" } };

const updated = "December 2026";
const now = [
  ["At work", "Building a laboratory platform on ASP.NET Core and Next.js, integrated with ERP over REST and RabbitMQ."],
  ["Building with AI", "A human-approved AI pipeline for regulated software: agents draft, a checker gates, people sign. Now on stage 2, risk and design. Around it: an LLM gateway with per-app keys and model evaluation with confidence intervals."],
  ["Building", "This site, in public: portfolio, blog, comments, analytics and an AI assistant that answers questions about my work, shipped by AI agents under CI."],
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
