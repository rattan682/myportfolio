"use client";

import { SpatialNav } from "@/components/spatial/navbar";
import { SpatialWindow } from "@/components/spatial/spatial-window";
import Link from "next/link";

export function SpatialBlog({
  posts,
}: {
  posts: { slug: string; title: string; date: string }[];
}) {
  return (
    <SpatialWindow sidebar={<SpatialNav active="blog" />}>
      <div className="grid min-h-0 flex-1 md:grid-cols-[minmax(240px,32%)_1fr]">
        <aside className="min-h-0 border-white/10 md:border-r">
          <div className="px-5 pb-3 pt-5">
            <h1 className="text-[22px] font-semibold tracking-tight text-white">
              Blog
            </h1>
          </div>
          <ul className="space-y-1 px-2 pb-4">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block rounded-[20px] px-3 py-2.5 hover:bg-white/[0.06]"
                >
                  <p className="text-[15px] font-medium text-white">
                    {post.title}
                  </p>
                  <p className="mt-0.5 text-[11px] tracking-wide text-white/45">
                    {post.date}
                  </p>
                </Link>
              </li>
            ))}
            {posts.length === 0 ? (
              <li className="px-4 py-8 text-sm text-white/45">
                Nothing published yet.
              </li>
            ) : null}
          </ul>
        </aside>
        <section className="flex flex-col items-center justify-center px-8 text-center">
          <h2 className="text-[28px] font-semibold text-white">Blog</h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/55">
            {posts.length === 0
              ? "No posts yet."
              : "Pick one from the list."}
          </p>
        </section>
      </div>
    </SpatialWindow>
  );
}
