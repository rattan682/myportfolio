import { Folio } from "@/components/folio/folio";
import { getBlogPosts } from "@/data/blog";

export const metadata = {
  title: "Blog — Rattan",
  description: "Notes on software, product, and craft.",
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <Folio
      startAt="notes"
      posts={posts
        .sort(
          (a, b) =>
            +new Date(b.metadata.publishedAt) - +new Date(a.metadata.publishedAt)
        )
        .map((post) => ({
          slug: post.slug,
          title: post.metadata.title,
          date: post.metadata.publishedAt,
          summary: post.metadata.summary,
        }))}
    />
  );
}