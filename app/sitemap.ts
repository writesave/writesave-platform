import type { MetadataRoute } from "next";

import { getAllPosts } from "@/lib";
import { categories } from "@/data/categories";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = "https://www.writesave.com";

  const posts = getAllPosts();

  const articleUrls = posts.map((post) => ({
    url: `${siteUrl}/article/${post.slug}`,
    lastModified: post.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const categoryUrls = categories.map((category) => ({
    url: `${siteUrl}/category/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },

    ...categoryUrls,

    ...articleUrls,
  ];
}