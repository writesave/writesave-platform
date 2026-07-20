import { posts } from "@/data/posts";
import type { Post } from "@/types/post";

export function getAllPosts(): Post[] {
  return posts;
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getFeaturedPost(): Post | undefined {
  return posts.find((post) => post.featured);
}

export function getPopularPosts(): Post[] {
  return posts.filter((post) => post.popular);
}

export function getLatestPosts(): Post[] {
  return [...posts].sort((a, b) =>
    b.updatedAt.localeCompare(a.updatedAt)
  );
}

export function getPostsByCategory(category: string): Post[] {
  return posts.filter((post) => post.category === category);
}

/**
 * 모든 태그 목록 반환 (중복 제거 + 가나다순 정렬)
 */
export function getAllTags(): string[] {
  return [...new Set(posts.flatMap((post) => post.tags))].sort((a, b) =>
    a.localeCompare(b, "ko")
  );
}

/**
 * 특정 태그가 포함된 게시글 반환
 */
export function getPostsByTag(tag: string): Post[] {
  return posts.filter((post) => post.tags.includes(tag));
}