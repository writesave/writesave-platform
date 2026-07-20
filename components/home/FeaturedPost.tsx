import Link from "next/link";
import { posts } from "@/data/posts";
import { categories } from "@/data/categories";
import { Container, SectionTitle, Card } from "@/components/ui";

export default function FeaturedPost() {
  const post = posts.find((item) => item.featured);

  if (!post) return null;

  const category = categories.find(
    (item) => item.slug === post.category
  );

  return (
    <section className="py-20">
      <Container>
        <SectionTitle
          title="⭐ 오늘의 추천 생활정보"
          description="오늘 가장 도움이 되는 생활정보를 소개합니다."
        />

        <Card>
          <div className="grid lg:grid-cols-2">

            <div className="flex min-h-[380px] items-center justify-center bg-slate-100">
              <span className="text-slate-400">
                대표 이미지
              </span>
            </div>

            <div className="flex flex-col justify-center p-10">

              <span className="mb-5 inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                {category?.name}
              </span>

              <h3 className="text-4xl font-bold leading-tight text-slate-900">
                {post.title}
              </h3>

              <p className="mt-6 text-lg leading-8 text-slate-600">
                {post.description}
              </p>

              <div className="mt-8 flex gap-6 text-sm text-slate-500">
                <span>📅 {post.updatedAt.replaceAll("-", ".")}</span>
                <span>⏱ {post.readingTime}</span>
              </div>

              <Link
                href={`/article/${post.slug}`}
                className="mt-10 inline-flex w-fit rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white transition hover:bg-blue-700"
              >
                자세히 보기 →
              </Link>

            </div>

          </div>
        </Card>

      </Container>
    </section>
  );
}