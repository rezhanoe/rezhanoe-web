import type { Metadata } from "next";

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
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Uses</h1>
      {Object.entries(uses).map(([group, items]) => (
        <section key={group}>
          <h2 className="mb-2 font-semibold">{group}</h2>
          <ul className="list-disc space-y-1 pl-5 text-sm marker:text-accent">
            {items.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </section>
      ))}
    </div>
  );
}
