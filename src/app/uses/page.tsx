import type { Metadata } from "next";
import { Divider, PageTitle, Panel } from "@/components/panel";

export const metadata: Metadata = { title: "Uses" };

// Public page: never list IPs, ports, hostnames or internal URLs here (tests/smoke.test.mjs checks).
const uses: Record<string, string[]> = {
  
  "Homelab platform": [
    "A self-managed container platform in separate network zones",
    "Docker with a compose manager",
    "Cloudflare Tunnel and Nginx Proxy Manager in front of everything public",
    
  ],
  "Self-hosted apps": ["LiteLLM (one OpenAI-compatible endpoint for several models)", "n8n", "Nextcloud", "Grafana, Prometheus, Uptime Kuma, Dozzle", "Apprise for notifications"],
  Development: ["C# / .NET, SQL Server, Next.js, Python", "GitHub Actions and GitHub Container Registry", "code-server (VS Code in the browser)"],
};

export default function Uses() {
  return (
    <>
      <PageTitle title="Uses" lead="The hardware and software behind my homelab and daily work." />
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
