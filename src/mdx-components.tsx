import type { MDXComponents } from "mdx/types";
import { ext } from "@/components/panel";

// Typography for blog posts, in the site's own tokens.
const components: MDXComponents = {
  h2: (p) => <h2 className="mt-10 mb-3 text-2xl font-semibold tracking-tight" {...p} />,
  h3: (p) => <h3 className="mt-8 mb-2 text-xl font-semibold" {...p} />,
  p: (p) => <p className="my-4 leading-relaxed" {...p} />,
  ul: (p) => <ul className="my-4 list-disc space-y-1.5 pl-6 marker:text-accent-2" {...p} />,
  ol: (p) => <ol className="my-4 list-decimal space-y-1.5 pl-6 marker:text-muted-foreground" {...p} />,
  a: ({ href = "", ...p }) => <a href={href} {...ext(href)} className="link" {...p} />,
  blockquote: (p) => <blockquote className="my-6 border-l-2 border-accent pl-4 text-muted-foreground" {...p} />,
  code: (p) => <code className="rounded bg-tint px-1 py-0.5 font-mono text-[0.9em]" {...p} />,
  pre: (p) => <pre className="my-6 overflow-x-auto rounded-lg border border-line bg-card p-4 font-mono text-sm [&_code]:bg-transparent [&_code]:p-0" {...p} />,
  hr: () => <hr className="my-10 border-line" />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
