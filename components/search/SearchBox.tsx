"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { posts } from "@/data/posts";

export default function SearchBox() {
  const [keyword, setKeyword] = useState("");

  const results = useMemo(() => {
    const search = keyword.trim().toLowerCase();

    if (!search) return [];

    return posts.filter((post) => {
      const title = post.title.toLowerCase();
      const description = post.description.toLowerCase();
      const tags = post.tags.join(" ").toLowerCase();

      return (
        title.includes(search) ||
        description.includes(search) ||
        tags.includes(search)
      );
    });
  }, [keyword]);

  return (
    <div className="mx-auto max-w-3xl">
      <input
        type="text"
        placeholder="검색어를 입력하세요."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        className="w-full rounded-xl border border-slate-300 px-5 py-4 text-lg outline-none focus:border-blue-500"
      />

      {keyword && (
        <div className="mt-8">
          <h2 className="mb-4 text-lg font-bold">
            검색 결과 ({results.length})
          </h2>

          {results.length === 0 ? (
            <div className="rounded-xl border border-dashed p-10 text-center text-slate-500">
              검색 결과가 없습니다.
            </div>
          ) : (
            <div className="space-y-4">
              {results.map((post) => (
                <Link
                  key={post.id}
                  href={`/article/${post.slug}`}
                  className="block rounded-2xl border p-5 transition hover:border-blue-500 hover:shadow-md"
                >
                  <h3 className="text-xl font-bold">
                    {post.title}
                  </h3>

                  <p className="mt-2 text-slate-600">
                    {post.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}