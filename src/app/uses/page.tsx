import type { Metadata } from "next";
import { Divider, PageTitle, Panel } from "@/components/panel";

export const metadata: Metadata = { title: "Uses", description: "The engineering stack, AI tooling and guardrails Rezha Nugraha uses to build and run production software.", alternates: { canonical: "/uses" } };

// Public page: capabilities and stack only. No hardware, hostnames, addresses, ports or topology (tests/smoke.test.mjs checks).
const uses: Record<string, string[]> = {
  "AI agents in production": [
    "Multi-agent AI workflows I design and run to ship this site end to end: code, tests, CI, deploys and documentation",
    "MCP integrations that give agents browser, GitHub and infrastructure tools",
    "Agent-driven operations: automated deployments, health checks, incident notifications and runbooks written from the change history",
    "An LLM gateway: one OpenAI-compatible endpoint across several models, with a scoped key, rate limits and usage tracking per app",
    "Ask about Rezha: an assistant on this site that answers only from its own content",
  ],
  Guardrails: [
    "Secret scanning before anything is published or stored",
    "Human-in-the-loop approval for destructive, outward-facing or credential actions",
    "Least privilege: fine-grained tokens, view-only service accounts and a separate key per app",
    "Every change tested by CI against a real database before it ships",
  ],
  "Engineering stack": [
    "C# / .NET and ASP.NET Core, SQL Server and T-SQL",
    "Next.js, React and TypeScript; PostgreSQL with Drizzle",
    "Python for tooling, testing and model evaluation",
    "Integration: REST, RabbitMQ, ETL, XML / JSON with ERP and supply-chain systems",
  ],
  "Delivery and platform": [
    "GitHub Actions to GitHub Container Registry, with the release image smoke-tested before publish",
    "A self-managed container platform with automated, pull-based deploys",
    "A zero-trust edge: no inbound ports, TLS end to end",
    "Observability and alerting: metrics, dashboards, uptime checks and cookieless analytics",
    "Workflow automation with n8n",
  ],
};

export default function Uses() {
  return (
    <>
      <PageTitle title="Uses" lead="The stack and AI tooling I use to build, ship and run production software." />
      {Object.entries(uses).map(([group, items]) => (
        <div key={group}>
          <Divider />
          <Panel title={group}>
            <ul className="divide-y divide-line text-sm">
              {items.map((i) => <li key={i} className="flex gap-3 px-4 py-3"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent-2" aria-hidden />{i}</li>)}
            </ul>
          </Panel>
        </div>
      ))}
      <div className="h-6 border-x border-line" aria-hidden />
    </>
  );
}
