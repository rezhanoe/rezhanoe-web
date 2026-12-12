// Ordered by impact; the home page shows the first four. `result` is the outcome line, keep it measurable.
export const projects = [
  {
    art: "ews",
    name: "Electronic Weighing System (eWS)",
    result: "Passed PQ two weeks after go-live",
    tags: ["C#", "SQL Server", "Oracle ERP", "SPC", "GxP"],
    summary:
      "System owner for weighing, dispensing and check-weighing at two pharma plants: digital line clearance, system-generated labels, SPC control limits, and one-transaction rollback in the dispensing layer. Presented at PMSC XI (2026).",
  },
  {
    art: "erp",
    name: "ERP and supply-chain integration",
    result: "Oracle ERP live ahead of target",
    tags: ["Oracle ERP", "Blue Yonder", "ETL", "XML / JSON"],
    summary:
      "Interfaces between plant systems and Oracle ERP, Blue Yonder, a serialization vendor and the group's procurement portal, with monitoring and recovery for failed transfers. Supported the site's Oracle ERP go-live in March 2024.",
  },
  {
    art: "etesting",
    name: "eTesting laboratory platform",
    result: "Phase 1 shipped on the planned date",
    tags: ["ASP.NET Core", "Next.js", "RabbitMQ", "REST"],
    summary: "Laboratory testing platform. Phase 1 went live in May 2026; Phase 2 integrates with Oracle over REST and RabbitMQ.",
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
    result: "Tuned and migrated in 27 days",
    tags: ["SQL Server", "T-SQL", "Performance"],
    summary: "Moved the site ERP's production SQL Server: query plans, indexes, fragmentation and automatic deadlock release.",
  },
  {
    art: "gxp",
    name: "Six validated GxP applications",
    result: "URS to IQ/OQ/PQ, six times",
    tags: ["CSV", "GAMP 5", ".NET"],
    summary: "In-house manufacturing applications at Kalbe Corporate IT, each taken through the full validation lifecycle.",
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
