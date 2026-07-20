import Link from "next/link";

import { categories } from "@/data/categories";
import { Card, Container, SectionTitle } from "@/components/ui";

export default function CategorySection() {
  return (
    <section className="py-20">
      <Container>
        <SectionTitle
          title="📂 카테고리"
          description="원하는 분야를 선택해 생활정보를 확인해 보세요."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
            >
              <Card className="p-10 text-center">
                <div className="text-5xl">📘</div>

                <h3 className="mt-6 text-lg font-bold text-slate-900">
                  {category.name}
                </h3>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}