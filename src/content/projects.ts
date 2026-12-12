// Ordered by impact; the home page shows the first four. `result` is the outcome line, keep it measurable.
export const projects = [
  {
    art: "ews",
    name: "Electronic Weighing System (eWS)",
    result: "Validated and live at two plants",
    tags: ["C#", "SQL Server", "ERP", "SPC", "GxP"],
    summary:
      "System owner for weighing, dispensing and check-weighing at two pharma plants: digital line clearance, system-generated labels, SPC control limits, and one-transaction rollback in the dispensing layer.",
  },
  {
    art: "erp",
    name: "ERP and supply-chain integration",
    result: "Monitored, recoverable transfers",
    tags: ["ERP", "ETL", "XML / JSON", "Serialization"],
    summary:
      "Interfaces between plant systems and the ERP, supply-chain planning, serialization and procurement systems, with monitoring and recovery for failed transfers. Supported an ERP go-live from data migration to UAT.",
  },
  {
    art: "etesting",
    name: "Laboratory testing platform",
    result: "Results flow to ERP over a queue",
    tags: ["ASP.NET Core", "Next.js", "RabbitMQ", "REST"],
    summary: "Laboratory testing platform on ASP.NET Core and Next.js, integrated with the ERP over REST and RabbitMQ.",
  },
  {
    art: "pipeline",
    name: "AI drafting with human approval",
    result: "Every AI step approved by a person",
    tags: ["LangGraph", "FastAPI", "Postgres", "LiteLLM", "CSV / GAMP 5"],
    summary:
      "A personal-lab pipeline where AI agents draft requirements, risks and designs, and a person approves each step. A rule-based checker rejects incomplete drafts, every action lands in an append-only audit log, and models are reached only through my own gateway. Pilot on fictional data: partially proven. 229 automated tests, restore-tested database.",
  },
  {
    art: "gateway",
    name: "LLM gateway",
    result: "One endpoint for every model",
    tags: ["LiteLLM", "Docker", "Postgres"],
    summary:
      "An OpenAI-compatible endpoint in front of several models, including multimodal ones, with per-app keys limited to allowed models, data-class labels, rate limits, JSON logs and usage tracking, behind a zero-trust edge. Backups are restore-tested.",
  },
  {
    art: "database",
    name: "Production database migration",
    result: "Tuned and migrated with no data loss",
    tags: ["SQL Server", "T-SQL", "Performance"],
    summary: "Moved a production ERP database on SQL Server: query plans, indexes, fragmentation and automatic deadlock release.",
  },
  {
    art: "gxp",
    name: "Six validated GxP applications",
    result: "URS to IQ/OQ/PQ, six times",
    tags: ["CSV", "GAMP 5", ".NET"],
    summary: "In-house manufacturing applications, each taken through the full validation lifecycle.",
  },
  {
    art: "labkit",
    name: "labkit",
    result: "21 automated tests",
    tags: ["Python", "Testing", "Docker"],
    summary:
      "A Docker Compose linter, a model-evaluation harness with 95% Wilson confidence intervals, network-zone policy probes and a readiness board.",
  },
  {
    art: "site",
    name: "rezhanoe.com (this site)",
    result: "Every commit tested, then shipped",
    tags: ["Next.js", "TypeScript", "GitHub Actions", "Docker"],
    summary: "Built in public with AI agents: CI tests the container image against a real database, deploys are automated, and a zero-trust edge serves it.",
    href: "https://github.com/rezhanoe/rezhanoe-web",
  },
];
