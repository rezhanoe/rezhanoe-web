import type { Metadata } from "next";
import { Discussion } from "@/components/discussion";
import { Divider, PageTitle, Panel } from "@/components/panel";
import { Projects } from "@/components/projects";

export const metadata: Metadata = { title: "Portfolio", description: "Validated GxP systems, ERP and supply-chain integrations, and applied AI work, described by outcome.", alternates: { canonical: "/portfolio" } };

export default function Portfolio() {
  return (
    <>
      <PageTitle title="Portfolio" lead="Work systems are internal to my employer, so they are described here without code or screenshots. Personal and open-source work links to the source." />
      <Divider />
      <Panel title="Projects" src="src/content/projects.ts">
        <Projects discuss />
      </Panel>
      <Divider />
      <Discussion page="/portfolio" />
    </>
  );
}
