import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Props {
  content: string;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-가-힣]/g, "")
    .replace(/\s+/g, "-");
}

export default function ArticleContent({
  content,
}: Props) {
  return (
    <article
      className="
        prose
        prose-slate
        max-w-none

        prose-headings:scroll-mt-24

        prose-img:rounded-2xl
        prose-img:shadow-md

        prose-table:block
        prose-table:w-full
        prose-table:overflow-x-auto

        prose-th:bg-slate-100
        prose-th:text-center

        prose-td:text-center

        prose-blockquote:border-l-4
        prose-blockquote:border-blue-500
        prose-blockquote:bg-slate-50
        prose-blockquote:px-4
        prose-blockquote:py-2

        prose-code:rounded
        prose-code:bg-slate-100
        prose-code:px-1.5
        prose-code:py-1
        prose-code:before:content-none
        prose-code:after:content-none

        prose-pre:bg-slate-900
        prose-pre:text-slate-100

        prose-li:my-1
      "
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2({ children }) {
            const text = String(children);

            return (
              <h2 id={slugify(text)}>
                {children}
              </h2>
            );
          },

          h3({ children }) {
            const text = String(children);

            return (
              <h3 id={slugify(text)}>
                {children}
              </h3>
            );
          },

          a({ href = "", children }) {
            const isExternal =
              href.startsWith("http://") ||
              href.startsWith("https://");

            if (isExternal) {
              return (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {children}
                </a>
              );
            }

            return (
              <Link href={href}>
                {children}
              </Link>
            );
          },

          img({ src = "", alt = "" }) {
            return (
              <img
                src={src}
                alt={alt}
                loading="lazy"
                className="rounded-2xl"
              />
            );
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </article>
  );
}