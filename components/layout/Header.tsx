import Link from "next/link";
import { menu } from "@/data/menu";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <Link
          href="/"
          className="text-2xl font-bold text-blue-600"
        >
          WriteSave
        </Link>

        <nav className="hidden gap-8 md:flex">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 hover:text-blue-600"
            >
              {item.title}
            </Link>
          ))}
        </nav>

        <Link
          href="/search"
          aria-label="검색"
          className="text-2xl transition hover:scale-110"
        >
          🔍
        </Link>

      </div>
    </header>
  );
}