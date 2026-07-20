import Link from "next/link";
import { notFound } from "next/navigation";

import { categories } from "@/data/categories";
import { getPostsByCategory } from "@/lib";
import { Container } from "@/components/ui";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;

  const category = categories.find(
    (item) => item.slug === slug
  );

  if (!category) {
    notFound();
  }

  const posts = getPostsByCategory(slug);

  return (
    <main className="py-20">
      <Container>
        <header className="mb-14">
          <h1 className="text-4xl font-bold text-slate-900">
            {category.name}
          </h1>

          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            {category.description}
          </p>
        </header>

        {posts.length === 0 ? (
          <div className="rounded-2xl border border-dashed p-10 text-center text-slate-500">
            아직 등록된 게시글이 없습니다.
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/article/${post.slug}`}
                className="block rounded-2xl border bg-white p-6 transition hover:border-blue-500 hover:shadow-md"
              >
                <h2 className="text-2xl font-bold text-slate-900">
                  {post.title}
                </h2>

                <p className="mt-3 leading-7 text-slate-600">
                  {post.description}
                </p>

                <div className="mt-6 flex gap-6 text-sm text-slate-400">
                  <span>
                    📅 {post.updatedAt.replaceAll("-", ".")}
                  </span>

                  <span>
                    ⏱ {post.readingTime}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}