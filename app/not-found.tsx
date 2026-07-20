import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="max-w-xl text-center">
        <h1 className="text-7xl font-extrabold text-blue-600">
          404
        </h1>

        <h2 className="mt-6 text-3xl font-bold text-slate-900">
          페이지를 찾을 수 없습니다.
        </h2>

        <p className="mt-4 leading-8 text-slate-600">
          요청하신 페이지가 삭제되었거나 주소가 변경되었습니다.
          아래 버튼을 눌러 홈으로 이동해주세요.
        </p>

        <Link
          href="/"
          className="mt-10 inline-flex rounded-xl bg-blue-600 px-8 py-4 text-white transition hover:bg-blue-700"
        >
          홈으로 이동
        </Link>
      </div>
    </main>
  );
}