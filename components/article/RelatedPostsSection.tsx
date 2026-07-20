import type { Post } from "@/types";

import RelatedPostCard from "./RelatedPostCard";

interface RelatedPostsSectionProps {
  title: string;
  posts: Post[];
  showTags?: boolean;
}

export default function RelatedPostsSection({
  title,
  posts,
  showTags = false,
}: RelatedPostsSectionProps) {
  if (posts.length === 0) return null;

  return (
    <section className="mx-auto mt-16 max-w-4xl">
      <h2 className="mb-8 text-3xl font-bold">{title}</h2>

      <div className="space-y-6">
        {posts.map((post) => (
          <RelatedPostCard
            key={post.id}
            post={post}
            showTags={showTags}
          />
        ))}
      </div>
    </section>
  );
}