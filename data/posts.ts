import type { Post } from "@/types/post";

export const posts: Post[] = [
  {
    id: 1,
    slug: "remove-coffee-stain",
    category: "clothing",

    title: "커피 얼룩 제거 방법 | 옷에 묻은 커피 자국 쉽게 지우는 법",

    description:
      "옷에 묻은 커피 얼룩을 집에서도 쉽게 제거하는 방법을 단계별로 알려드립니다.",

    content: `
# 커피 얼룩 제거 방법

커피 얼룩은 시간이 지날수록 제거하기 어려워집니다.

## 준비물

- 미지근한 물
- 중성세제
- 식초

## 제거 방법

1. 물로 충분히 적셔줍니다.
2. 중성세제를 사용합니다.
3. 식초를 소량 사용합니다.
4. 자연건조합니다.

## 주의사항

뜨거운 물은 사용하지 않는 것이 좋습니다.
`,

    thumbnail: "/images/no-image.webp",

    date: "2026-07-17",

    updatedAt: "2026-07-17",

    readingTime: "3분",

    featured: true,

    popular: true,

    tags: [
      "커피얼룩",
      "세탁",
      "생활정보"
    ],

    seoTitle:
      "커피 얼룩 제거 방법 | 생활정보",

    seoDescription:
      "옷에 묻은 커피 얼룩 제거 방법을 쉽게 알려드립니다."
  },

  {
    id: 2,

    slug: "kimchi-storage",

    category: "food",

    title: "김치 오래 보관하는 방법",

    description:
      "김치를 오래 보관하는 방법을 소개합니다.",

    content:
      "김치를 오래 보관하는 다양한 방법을 설명합니다.",

    thumbnail: "/images/no-image.webp",

    date: "2026-07-17",

    updatedAt: "2026-07-17",

    readingTime: "4분",

    featured: false,

    popular: true,

    tags: ["김치", "보관"],

    seoTitle:
      "김치 오래 보관하는 방법",

    seoDescription:
      "김치 보관 노하우를 알려드립니다."
  }
];