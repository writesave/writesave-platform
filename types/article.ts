export interface Article {
  id: string;

  title: string;
  slug: string;

  description: string;
  excerpt?: string;

  thumbnail: string;

  category: string;

  tags: string[];

  content: string;

  date: string;
  updatedAt: string;

  readingTime: string;

  seoTitle: string;
  seoDescription: string;

  publishedAt?: string;
}