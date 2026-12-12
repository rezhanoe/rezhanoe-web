// Edit this file to change what the home page shows. No code changes needed.
export const profile = {
  name: "Rezha Nugraha",
  role: "Software & Integration Engineer",
  headline: "Pharma manufacturing systems · Integration · Applied AI",
  tagline: ["Systems you can validate.", "Integrations you can trust."], // same as the LinkedIn banner
  motto: "Brewing, Coding, Living", // personal line, handwritten under the name
  location: "Bekasi (Greater Jakarta), Indonesia",
  employer: "a pharmaceutical manufacturer",
  openTo: "Open to Solution, Integration and AI engineering roles, including relocation",
  // One per theme, same pose; files in /public. The share image is src/app/opengraph-image.jpg.
  photo: { light: "/profile-light.jpg", dark: "/profile-dark.jpg" },
  email: "rezhanoe@yahoo.com",
  siteUrl: "https://rezhanoe.com",
  // Public Umami website id (it ships in the tracker tag anyway).
  umamiSite: "f1556d29-97e7-479e-a369-6fc6194de12f",
  links: {
    linkedin: "https://www.linkedin.com/in/rezhanoe",
    github: "https://github.com/rezhanoe",
    instagram: "https://www.instagram.com/rezhanoe",
    whatsapp: "/wa", // redirects to wa.me; the number is only in the server .env (WHATSAPP_NUMBER)
  },
  summary:
    "I build and validate GxP systems in pharmaceutical manufacturing: weighing, laboratory and ERP applications connected to ERP, supply-chain and serialization systems through APIs, ETL and message queues. Outside work I run self-hosted infrastructure with an LLM gateway and use AI agents to build, ship and operate software in production.",
  stack: [".NET (C#)", "SQL Server", "RabbitMQ", "REST APIs", "SPC", "CSV / GAMP 5"],
  // Systems I have shipped integrations with, shown as a band on the home page.
  integrates: ["ERP", "SQL Server", "RabbitMQ", "Supply-chain planning", "2D serialization", "LiteLLM"],
  stats: [
    { value: "11+ yrs", label: "pharma manufacturing IT" },
    { value: "6", label: "GxP apps taken from URS to PQ" },
    { value: "229", label: "automated tests in my AI pipeline" },
    { value: "100%", label: "AI steps approved by a person" },
  ],
};
