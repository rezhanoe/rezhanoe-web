"use client";
import Link from "next/link";
import { Divider, PageTitle, Panel } from "@/components/panel";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <>
      <PageTitle title="Something Went Wrong" lead="This page hit an error. Trying again usually fixes it." />
      <Divider />
      <Panel>
        <div className="flex flex-wrap gap-3 p-4">
          <button type="button" onClick={reset} className="rounded-md bg-accent px-4 py-2 font-medium text-navy transition hover:brightness-105 active:scale-95">Try again</button>
          <Link href="/" className="rounded-md border border-line px-4 py-2 transition hover:border-accent">Back to home</Link>
        </div>
      </Panel>
      <div className="h-6 border-x border-line" aria-hidden />
    </>
  );
}
