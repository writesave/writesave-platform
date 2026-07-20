interface Props {
    content: string;
  }
  
  export default function TableOfContents({
    content,
  }: Props) {
    const headings = content
      .split("\n")
      .filter((line) => line.startsWith("## "));
  
    if (headings.length === 0) {
      return null;
    }
  
    return (
      <aside className="mb-12 rounded-2xl border bg-slate-50 p-6">
        <h2 className="mb-4 text-lg font-bold">
          📑 목차
        </h2>
  
        <ul className="space-y-2">
          {headings.map((heading) => {
            const title = heading.replace("## ", "");
  
            const id = title
              .toLowerCase()
              .replaceAll(" ", "-");
  
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="text-slate-600 hover:text-blue-600"
                >
                  {title}
                </a>
              </li>
            );
          })}
        </ul>
      </aside>
    );
  }