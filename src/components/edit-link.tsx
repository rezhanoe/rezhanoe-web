"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Owner-only links that open a file in GitHub's web editor. Saving there starts a PR; CI ships it on merge.
const REPO = "https://github.com/rezhanoe/rezhanoe-web/edit/main/";
let owner: Promise<boolean> | undefined; // one request per page load, shared by every link

function useOwner() {
  const [is, setIs] = useState(false);
  useEffect(() => {
    owner ??= fetch("/api/owner").then((r) => (r.ok ? r.json() : { owner: false })).then((d) => d.owner === true, () => false);
    let live = true;
    owner.then((v) => live && setIs(v));
    return () => { live = false; };
  }, []);
  return is;
}

const cls = "font-mono text-xs text-muted-foreground underline underline-offset-4 hover:text-accent-2";

// One section's text: the content file it reads from.
export function EditLink({ file }: { file: string }) {
  return useOwner() ? <a href={REPO + file} target="_blank" rel="noopener noreferrer" className={cls} aria-label={`Edit ${file}`}>Edit</a> : null;
}

// The current page's file: section titles, layout and copy written in the page itself.
export function pageFile(path: string) {
  if (path === "/") return "src/app/page.tsx";
  const post = path.match(/^\/blog\/([a-z0-9-]+)$/);
  return post ? `src/content/blog/${post[1]}.mdx` : `src/app${path}/page.tsx`;
}

export function EditPage() {
  const path = usePathname();
  if (!useOwner()) return null;
  return (
    <a href={REPO + pageFile(path)} target="_blank" rel="noopener noreferrer" className="fixed bottom-4 left-4 z-50 rounded-md border border-line bg-card px-3 py-1.5 text-sm shadow hover:border-accent">
      Edit this page
    </a>
  );
}
