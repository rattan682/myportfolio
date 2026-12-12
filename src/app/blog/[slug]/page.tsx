import { DATA } from "@/data/resume";
import { getBlogPosts, getPost } from "@/data/blog";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import "@/components/helix-site/helix-site.css";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata | undefined> {
  const post = await getPost(params.slug);
  if (!post) return;
  return {
    title: `${post.metadata.title} — Rattan`,
    description: post.metadata.summary,
  };
}

export default async function Blog({
  params,
}: {
  params: { slug: string };
}) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  return (
    <div className="hx-site hx-blog">
      <div className="hx-blog-inner">
        <nav className="hx-blog-nav" aria-label="Article">
          <Link href="/blog">← Notes</Link>
          <Link href="/">{DATA.name}</Link>
        </nav>
        <p className="hx-kicker">{post.metadata.publishedAt}</p>
        <h1>{post.metadata.title}</h1>
        {post.metadata.summary ? (
          <p className="hx-lead">{post.metadata.summary}</p>
        ) : null}
        <article
          className="hx-body prose prose-invert max-w-none"
          style={{ color: "rgba(247,243,238,0.85)", marginTop: 40 }}
          dangerouslySetInnerHTML={{ __html: post.source }}
        />
      </div>
      <footer className="hx-footer">
        <Link href="/blog">All notes</Link>
        <Link href="/#contact">Contact</Link>
      </footer>
    </div>
  );
}
