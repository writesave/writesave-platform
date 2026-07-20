import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-20 border-t bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-12">

        <h2 className="text-2xl font-bold text-blue-600">
          WriteSave
        </h2>

        <nav className="mt-6 flex flex-wrap gap-6 text-sm text-slate-600">

          <Link href="/about">
            홈페이지 소개
          </Link>

          <Link href="/contact">
            문의하기
          </Link>

          <Link href="/privacy">
            개인정보처리방침
          </Link>

          <Link href="/terms">
            이용약관
          </Link>

        </nav>

        <p className="mt-8 max-w-2xl text-sm leading-7 text-slate-500">
          WriteSave는 생활 속 다양한 문제를 쉽고 정확하게 해결할 수 있도록
          실용적인 생활정보를 제공하는 정보 포털입니다.
        </p>

        <p className="mt-8 text-sm text-slate-400">
          © 2026 WriteSave. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}