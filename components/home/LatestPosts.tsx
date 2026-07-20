import Link from "next/link";

import { posts } from "@/data/posts";
import { categories } from "@/data/categories";
import { Card, Container, SectionTitle } from "@/components/ui";

export default function LatestPosts() {
  const latestPosts = [...posts].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  return (
    <section className="py-20">
      <Container>
        <SectionTitle
          title="🆕 최신 생활정보"
          description="최근 등록된 생활정보를 확인해 보세요."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post) => {
            const category = categories.find(
              (item) => item.slug === post.category
            );

            return (
              <Link
                key={post.id}
                href={`/article/${post.slug}`}
              >
                <Card className="h-full">
                  <div className="aspect-video bg-slate-100 flex items-center justify-center text-slate-400">
                    썸네일
                  </div>

                  <div className="p-6">
                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                      {category?.name}
                    </span>

                    <h3 className="mt-4 text-xl font-bold text-slate-900">
                      {post.title}
                    </h3>

                    <p className="mt-3 line-clamp-2 text-sm leading-7 text-slate-600">
                      {post.description}
                    </p>

                    <div className="mt-6 flex justify-between text-sm text-slate-400">
                      <span>{post.updatedAt.replaceAll("-", ".")}</span>
                      <span>{post.readingTime}</span>
                    </div>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
);
}