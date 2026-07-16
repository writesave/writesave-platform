import type { ComponentProps, ReactNode } from "react";

import { Container } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Article } from "@/types";

export interface LatestArticlesProps extends ComponentProps<"section"> {
  heading?: ReactNode;
  articles?: Article[];
  renderArticle?: (article: Article) => ReactNode;
}

export function LatestArticles({
  heading,
  articles = [],
  renderArticle,
  className,
  children,
  ...props
}: LatestArticlesProps) {
  return (
    <section className={cn("w-full", className)} {...props}>
      {children ?? (
        <Container className="flex flex-col gap-4 py-12">
          {heading ? <div>{heading}</div> : null}
          <ul className="flex flex-col gap-4">
            {articles.map((article) => (
              <li key={article.id}>
                {renderArticle ? renderArticle(article) : <span>{article.title}</span>}
              </li>
            ))}
          </ul>
        </Container>
      )}
    </section>
  );
}
