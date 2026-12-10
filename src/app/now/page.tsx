import { Discussion } from "@/components/discussion";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Now" };

const updated = "December 2026";
const now = [
  "Building eTesting Phase 2 at work: ASP.NET Core and Next.js, with REST and RabbitMQ integration to Oracle ERP.",
  "Learning AI engineering in my homelab: an LLM gateway, retrieval over my own documents, and evaluation with real confidence intervals.",
  "Building this site in public, stage by stage: portfolio first, then comments, a blog and an assistant that answers questions about my work.",
];

export default function Now() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Now</h1>
      <p className="text-sm text-muted">What I am focused on. Updated {updated}.</p>
      <ul className="list-disc space-y-2 pl-5 marker:text-accent">
        {now.map((n) => <li key={n}>{n}</li>)}
      </ul>
      <Discussion page="/now" />
    </div>
  );
}
