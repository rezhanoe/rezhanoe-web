import type { Metadata } from "next";
import Link from "next/link";
import { published } from "@/content/posts";
import { Divider, PageTitle, Panel, Tag } from "@/components/panel";

export const metadata: Metadata = { title: "Blog", description: "Notes on pharma manufacturing systems, integration and applied AI.", alternates: { canonical: "/blog" } };

export default function Blog() {
  return (
    <>
      <PageTitle title="Blog" lead="Notes on pharma manufacturing systems, integration and applied AI." />
      <Divider />
      <Panel>
        {published.length === 0 && <p className="p-4 text-muted-foreground">Posts on pharma systems integration and applied AI are published here.</p>}
        <ul className="divide-y divide-line">
          {published.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`} data-spotlight className="group block p-4">
                <time className="font-mono text-xs text-muted-foreground">{p.date}</time>
                <h2 className="mt-1 text-xl font-semibold tracking-tight group-hover:text-accent-strong">{p.title}</h2>
                <p className="mt-1 text-muted-foreground">{p.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</div>
              </Link>
            </li>
          ))}
        </ul>
      </Panel>
      <div className="h-6 border-x border-line" aria-hidden />
    </>
  );
}
