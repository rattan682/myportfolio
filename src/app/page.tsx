import { Folio } from "@/components/folio/folio";
import { getBlogPosts } from "@/data/blog";

async function loadPosts() {
  const posts = await getBlogPosts();
  return posts
    .sort(
      (a, b) =>
        +new Date(b.metadata.publishedAt) - +new Date(a.metadata.publishedAt)
    )
    .map((post) => ({
      slug: post.slug,
      title: post.metadata.title,
      date: post.metadata.publishedAt,
      summary: post.metadata.summary,
      html: post.source,
      image: post.metadata.image,
    }));
}

export default async function Page() {
  const posts = await loadPosts();
  return <Folio posts={posts} />;
}