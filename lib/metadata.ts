import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

interface SeoOptions {
  title?: string;
  description?: string;
  path?: string;
}

export function createMetadata({
  title,
  description,
  path = "",
}: SeoOptions = {}): Metadata {
  const pageTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.title;

  const pageDescription =
    description || siteConfig.description;

  const url = `${siteConfig.url}${path}`;

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: siteConfig.keywords,

    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url,
      siteName: siteConfig.name,
      locale: "ko_KR",
      type: "website",
      images: [
        {
          url: siteConfig.ogImage,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [siteConfig.ogImage],
    },

    alternates: {
      canonical: url,
    },
  };
}