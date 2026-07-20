import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getAllTags,
  getPostsByTag,
} from "@/lib/posts";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getAllTags().map((tag) => ({
    slug: tag,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const tag = decodeURIComponent(slug);

  return {
    title: `${tag} | WriteSave`,
    description: `${tag} 관련 생활정보 모음`,
  };
}

export default async function TagPage({ params }: Props) {
  const { slug } = await params;
  const tag = decodeURIComponent(slug);

  const posts = getPostsByTag(tag);

  if (posts.length === 0) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold">
          #{tag}
        </h1>

        <p className="mt-4 text-slate-600">
          "{tag}" 태그가 포함된 글 {posts.length}개
        </p>

        <div className="mt-10 space-y-6">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/article/${post.slug}`}
              className="block rounded-2xl border p-6 transition hover:border-blue-500 hover:shadow-md"
            >
              <h2 className="text-2xl font-bold">
                {post.title}
              </h2>

              <p className="mt-3 text-slate-600">
                {post.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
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
      </div>
    </main>
  );
}