import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { pageViews } from "@/lib/umami";
import { ArrowLeft } from "lucide-react";
import { profile } from "@/content/profile";
import { posts } from "@/content/posts";
import { Linkedin } from "@/components/brand-icons";
import { Divider, Panel, Tag } from "@/components/panel";
import { Discussion } from "@/components/discussion";

const find = (slug: string) => posts.find((p) => p.slug === slug);

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = find((await params).slug);
  if (!post) return {};
  return { title: post.title, description: post.summary, alternates: { canonical: `/blog/${post.slug}` }, robots: post.draft ? { index: false } : undefined, openGraph: { type: "article", title: post.title, description: post.summary, publishedTime: post.date } };
}

export default async function Post({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = find(slug);
  if (!post) notFound(); // only listed slugs reach the import below
  const { default: Body } = await import(`@/content/blog/${slug}.mdx`);
  const url = `${profile.siteUrl}/blog/${slug}`;
  return (
    <>
      <Panel>
        <div className="enter px-4 pt-10 pb-6">
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="size-4" />Blog</Link>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-balance sm:text-5xl">{post.title}</h1>
          <p className="mt-3 text-muted-foreground">{post.summary}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {post.draft && <span className="rounded-md bg-accent-2 px-1.5 py-0.5 font-mono text-xs font-medium text-white">Draft</span>}
            <time className="font-mono text-xs text-muted-foreground">{post.date}</time>
            <Suspense fallback={null}><Views path={`/blog/${slug}`} /></Suspense>
            {post.tags.map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
        </div>
      </Panel>
      <Divider />
      <Panel>
        <article className="px-4 py-6 sm:px-8">
          <Body />
        </article>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line p-4">
          <p className="text-sm text-muted-foreground">Found it useful? Share it with your network.</p>
          <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md bg-[#0a66c2] px-4 py-2 text-sm font-medium text-white transition hover:brightness-110 active:scale-95">
            <Linkedin className="size-4" />Share on LinkedIn
          </a>
        </div>
      </Panel>
      <Divider />
      <Discussion page={`/blog/${slug}`} />
      <div className="h-6 border-x border-line" aria-hidden />
    </>
  );
}

async function Views({ path }: { path: string }) {
  await connection();
  const n = await pageViews(path);
  return n === null ? null : <span className="font-mono text-xs text-muted-foreground">{n.toLocaleString("en")} {n === 1 ? "view" : "views"}</span>;
}
