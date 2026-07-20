import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { getPostBySlug, getAllPosts } from "@/lib";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui";
import Breadcrumb from "@/components/common/Breadcrumb";
import ArticleContent from "@/components/article/ArticleContent";
import TableOfContents from "@/components/article/TableOfContents";
import ReadingProgress from "@/components/article/ReadingProgress";
import RelatedPostsSection from "@/components/article/RelatedPostsSection";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "페이지를 찾을 수 없습니다.",
    };
  }

  const siteUrl = "https://www.writesave.com";
  const url = `${siteUrl}/article/${post.slug}`;

  return {
    title: post.seoTitle,
    description: post.seoDescription,

    alternates: {
      canonical: url,
    },

    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      url,
      siteName: "WriteSave",
      locale: "ko_KR",
      type: "article",
      images: [
        {
          url: `${siteUrl}${post.thumbnail}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: post.seoTitle,
      description: post.seoDescription,
      images: [`${siteUrl}${post.thumbnail}`],
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;

  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const category = categories.find(
    (item) => item.slug === post.category
  );

  const allPosts = getAllPosts();

const relatedPosts = allPosts
  .filter(
    (item) =>
      item.category === post.category &&
      item.slug !== post.slug
  )
  .slice(0, 3);

const tagRelatedPosts = allPosts
  .filter(
    (item) =>
      item.slug !== post.slug &&
      !relatedPosts.some(
        (related) => related.slug === item.slug
      ) &&
      item.tags.some((tag) => post.tags.includes(tag))
  )
  .sort((a, b) => {
    const aScore = a.tags.filter((tag) =>
      post.tags.includes(tag)
    ).length;

    const bScore = b.tags.filter((tag) =>
      post.tags.includes(tag)
    ).length;

    return bScore - aScore;
  })
  .slice(0, 5);

  const siteUrl = "https://www.writesave.com";
  const articleUrl = `${siteUrl}/article/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription,
    image: [`${siteUrl}${post.thumbnail}`],
    datePublished: post.date,
    dateModified: post.updatedAt,
    author: {
      "@type": "Organization",
      name: "WriteSave",
    },
    publisher: {
      "@type": "Organization",
      name: "WriteSave",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };

  return (
    <>
      <ReadingProgress />

      <main className="py-20">
        <Container>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(jsonLd),
            }}
          />

          <Breadcrumb
            items={[
              {
                label: "홈",
                href: "/",
              },
              {
                label: category?.name ?? "카테고리",
                href: `/category/${post.category}`,
              },
              {
                label: post.title,
              },
            ]}
          />

          <article className="mx-auto max-w-4xl">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
              {category?.name}
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight">
              {post.title}
            </h1>

            <p className="mt-6 text-xl leading-9 text-slate-600">
              {post.description}
            </p>

            <div className="mt-8 flex gap-6 text-sm text-slate-500">
              <span>📅 {post.updatedAt.replaceAll("-", ".")}</span>
              <span>⏱ {post.readingTime}</span>
            </div>

            <div className="relative my-14 aspect-video overflow-hidden rounded-3xl shadow-lg">
              <Image
                src={post.thumbnail}
                alt={post.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width:768px) 100vw, 896px"
              />
            </div>

            <TableOfContents content={post.content} />

            <ArticleContent content={post.content} />

            {/* 태그 */}
            <section className="mt-12 border-t border-slate-200 pt-8">
              <h2 className="mb-4 text-xl font-bold">
                태그
              </h2>

              <div className="flex flex-wrap gap-3">
                {post.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/tag/${encodeURIComponent(tag)}`}
                    className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </section>
          </article>

<RelatedPostsSection
  title="관련 글"
  posts={relatedPosts}
/>

<RelatedPostsSection
  title="같은 태그의 다른 글"
  posts={tagRelatedPosts}
  showTags
/>
          

</Container>
</main>
</>
);
}