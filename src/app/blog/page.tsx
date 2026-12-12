import { DATA } from "@/data/resume";
import { getBlogPosts } from "@/data/blog";
import Link from "next/link";
import "@/components/helix-site/helix-site.css";

export const metadata = {
  title: "Notes — Rattan",
  description: "Notes on software, product, and craft.",
};

export default async function BlogPage() {
  const posts = (await getBlogPosts()).sort(
    (a, b) =>
      +new Date(b.metadata.publishedAt) - +new Date(a.metadata.publishedAt)
  );

  return (
    <div className="hx-site hx-blog">
      <div className="hx-blog-inner">
        <nav className="hx-blog-nav" aria-label="Blog">
          <Link href="/">{DATA.name}</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <p className="hx-kicker">Notes</p>
        <h1>Writing</h1>
        <p className="hx-lead" style={{ marginBottom: 48 }}>
          Short notes on software, product, and craft.
        </p>
        <ul className="hx-list">
          {posts.map((post, i) => (
            <li key={post.slug} className="hx-row">
              <span className="hx-idx">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="hx-row-title">
                  <Link href={`/blog/${post.slug}`}>{post.metadata.title}</Link>
                </h2>
                <p className="hx-row-meta">
                  {post.metadata.publishedAt}
                  {post.metadata.summary ? ` · ${post.metadata.summary}` : ""}
                </p>
              </div>
              <Link className="hx-row-link" href={`/blog/${post.slug}`}>
                Read ↗
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <footer className="hx-footer">
        <span>
          © {new Date().getFullYear()} {DATA.name}
        </span>
        <Link href="/">Back home</Link>
      </footer>
    </div>
  );
}
