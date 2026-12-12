import Link from "next/link";
import { Divider, PageTitle, Panel } from "@/components/panel";

export default function NotFound() {
  return (
    <>
      <PageTitle title="Page Not Found" lead="This page doesn't exist or has moved." />
      <Divider />
      <Panel>
        <div className="flex flex-wrap gap-3 p-4">
          <Link href="/" className="rounded-md bg-accent px-4 py-2 font-medium text-navy transition hover:brightness-105 active:scale-95">Back to home</Link>
          <Link href="/portfolio" className="rounded-md border border-line px-4 py-2 transition hover:border-accent">See the portfolio</Link>
        </div>
      </Panel>
      <div className="h-6 border-x border-line" aria-hidden />
    </>
  );
}
