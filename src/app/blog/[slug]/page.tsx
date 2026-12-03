import { FolioArticle } from "@/components/folio/folio";
import { getBlogPosts, getPost } from "@/data/blog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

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
    <FolioArticle
      title={post.metadata.title}
      date={post.metadata.publishedAt}
      html={post.source}
    />
  );
}
