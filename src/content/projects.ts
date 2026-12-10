export const projects = [
  {
    name: "Electronic Weighing System (eWS)",
    tags: ["C#", "SQL Server", "Oracle ERP", "SPC", "GxP"],
    summary:
      "Weighing, dispensing and check-weighing for two pharma plants: digital line clearance, system-generated labels, SPC control limits and an Oracle ERP interface. Validated per GAMP 5.",
  },
  {
    name: "eTesting laboratory platform",
    tags: ["ASP.NET Core", "Next.js", "RabbitMQ", "REST"],
    summary: "Laboratory testing platform. Phase 1 shipped on plan in May 2026; Phase 2 integrates with Oracle over REST and RabbitMQ.",
  },
  {
    name: "Homelab AI gateway",
    tags: ["LiteLLM", "Docker", "Proxmox", "Postgres"],
    summary:
      "One OpenAI-compatible endpoint in front of several models, with JSON logs and usage tracking in Postgres, behind a zero-trust edge.",
  },
  {
    name: "labkit",
    tags: ["Python", "Testing", "Docker"],
    summary:
      "Python toolkit with 21 automated tests: a Docker Compose linter, a model-evaluation harness with 95% Wilson confidence intervals, network-zone policy probes and a readiness board.",
  },
  {
    name: "rezhanoe.com (this site)",
    tags: ["Next.js", "TypeScript", "GitHub Actions", "Docker"],
    summary: "Built in public: CI builds a container image, the homelab pulls it, and a Cloudflare Tunnel serves it.",
    href: "https://github.com/rezhanoe/rezhanoe-web",
  },
];
