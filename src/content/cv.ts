// Source: master CV (cv.html, 2026-11-30). The CV is shown as a page only; PDFs go out on request.
export const experience = [
  {
    title: "IT System Development Officer",
    org: "PT Hexpharm Jaya Laboratories · assigned to Kalbe IT Pharma Manufacturing",
    period: "Jan 2025 – Present",
    points: [
      "System owner and full-stack developer for the electronic weighing system (eWS) at two manufacturing sites; developer on the laboratory testing platform (eTesting).",
      "Delivered eWS Check Weighing Phase 2 with SPC control limits and a moving-average warning line; deployed Feb 2026 and passed PQ within two weeks.",
      "Delivered eWS Dispensing Phase 2 ahead of plan: digital line clearance, system-generated labels, calibration master data and two-weight scale verification. Presented it at PMSC XI (Sep 2026).",
      "Integrated eWS with Oracle ERP (XML to JSON interface migration) and a 2D-barcode serialization vendor, with monitoring and recovery for failed transfers.",
      "Re-architected the dispensing service layer with poka-yoke cross-row validation and atomic rollback in one SQL transaction.",
      "Built eTesting Phase 1 on the planned date (May 2026); developing Phase 2 on ASP.NET Core and Next.js with REST and RabbitMQ integration to Oracle.",
      "Coached the development team and set standards for development, GitLab repository structure, release management and client auto-update.",
    ],
  },
  {
    title: "IT System Development Officer",
    org: "PT Hexpharm Jaya Laboratories (a Kalbe company)",
    period: "Jan 2022 – Dec 2024",
    points: [
      "Owned HexIS, the site ERP (VB.NET, SQL Server), and its ETL integrations with Oracle ERP, Blue Yonder and the group's partner procurement portal.",
      "Supported the site's Oracle ERP implementation through go-live in March 2024, ahead of target.",
      "Tuned and migrated the production SQL Server database in 27 days: query plans, indexes, fragmentation and automatic deadlock release.",
      "Built a CoA verification system, a document management system and a digital weekly production-scheduling tool.",
      "Built a VR operator-training module (Unity, 360° video, pre/post-test scoring).",
    ],
  },
  {
    title: "IT Application & System Development Officer",
    org: "PT Kalbe Farma Tbk · Corporate IT",
    period: "Jan 2016 – Dec 2021",
    points: [
      "Delivered six GxP in-house applications through the full validation lifecycle (URS, development, UAT, IQ/OQ/PQ).",
      "Built the HexIS–Orlansoft integration for purchase orders, receiving, transfers, shipments and returns.",
      "Prioritised the IT project portfolio and planned the annual CSV master schedule (2019–2021).",
    ],
  },
  {
    title: "IT Business Analyst",
    org: "PT Hexpharm Jaya Laboratories (a Kalbe company)",
    period: "Jul 2015 – Dec 2015",
    points: [
      "Analysed manufacturing business problems, turned them into IT solutions and advised on hardware and software procurement.",
    ],
  },
];

export const education = {
  degree: "Bachelor's degree, Informatics Engineering",
  school: "Universitas Majalengka, Indonesia",
  period: "2010 – 2014",
};

export const skills: Record<string, string[]> = {
  "Languages & frameworks": ["C#", "VB.NET", "ASP.NET Core 8", "EF Core", "Dapper", "Next.js / React", "Python"],
  Data: ["SQL Server", "T-SQL", "Stored procedures", "ETL", "Performance tuning", "Pentaho"],
  Integration: ["REST APIs", "XML / JSON", "RabbitMQ", "Oracle ERP", "Blue Yonder", "WSO2 / Kong"],
  Regulatory: ["GAMP 5", "CSV", "IQ / OQ / PQ", "URS / FSDS", "ALCOA+", "GMP (CPOB)", "SPC"],
  "AI & infra": ["Agentic engineering", "LLM orchestration", "MCP", "LiteLLM", "Docker", "Postgres", "GitHub Actions"],
};

export const recognition = [
  "Presenter, PMSC XI, Kalbe Pharma Manufacturing Sharing Conference, 2026",
  "Presenter, Kalbe Group Innovation Convention, 2022",
  "19 improvement innovations registered in 2025–2026, above target both years",
  "Training: API gateways, WSO2 and Kong (Oct 2026)",
];
