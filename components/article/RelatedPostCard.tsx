import Link from "next/link";
import Image from "next/image";

import type { Post } from "@/types";

interface RelatedPostCardProps {
  post: Post;
  showTags?: boolean;
}

export default function RelatedPostCard({
  post,
  showTags = false,
}: RelatedPostCardProps) {
  return (
    <Link
      href={`/article/${post.slug}`}
      className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-blue-500 hover:shadow-lg"
    >
      <div className="grid md:grid-cols-[220px_1fr]">
        <div className="relative aspect-video md:aspect-auto md:h-full">
          <Image
            src={post.thumbnail}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width:768px) 100vw, 220px"
          />
        </div>

        <div className="p-6">
          <h3 className="text-xl font-bold transition group-hover:text-blue-600">
            {post.title}
          </h3>

          <p className="mt-3 line-clamp-2 text-slate-600">
            {post.description}
          </p>

          {showTags && (
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-5 flex gap-5 text-sm text-slate-500">
            <span>📅 {post.updatedAt.replaceAll("-", ".")}</span>
            <span>⏱ {post.readingTime}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}