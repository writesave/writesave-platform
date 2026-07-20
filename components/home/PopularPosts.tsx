import Link from "next/link";

import { posts } from "@/data/posts";
import { categories } from "@/data/categories";
import { Container, SectionTitle } from "@/components/ui";

export default function PopularPosts() {
  const popularPosts = posts.filter((post) => post.popular);

  return (
    <section className="py-20 bg-slate-50">
      <Container>
        <SectionTitle
          title="🔥 많이 찾는 생활정보"
          description="많은 이용자가 자주 찾는 콘텐츠입니다."
        />

        <div className="space-y-4">
          {popularPosts.map((post) => {
            const category = categories.find(
              (item) => item.slug === post.category
            );

            return (
              <Link
                key={post.id}
                href={`/article/${post.slug}`}
                className="flex items-center justify-between rounded-2xl border bg-white p-6 transition hover:border-blue-500 hover:shadow-md"
              >
                <div>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                    {category?.name}
                  </span>

                  <h3 className="mt-3 text-lg font-semibold">
                    {post.title}
                  </h3>
                </div>

                <span className="text-sm text-slate-400">
                  {post.readingTime}
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}