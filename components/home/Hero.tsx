export default function Hero() {
  return (
    <section className="bg-slate-50">
      <div className="mx-auto max-w-5xl px-6 py-20">

        <h1 className="text-center text-5xl font-extrabold text-slate-900">
          생활정보를 쉽고 빠르게 찾으세요
        </h1>

        <p className="mt-6 text-center text-xl text-slate-600">
          궁금한 생활정보를 검색해보세요.
        </p>

        <div className="mx-auto mt-12 flex max-w-3xl overflow-hidden rounded-2xl border bg-white shadow">

          <input
            type="text"
            placeholder="검색어를 입력하세요"
            className="flex-1 px-6 py-5 outline-none"
          />

          <button
            className="bg-blue-600 px-8 text-white hover:bg-blue-700"
          >
            검색
          </button>

        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm">
            의류
          </span>

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm">
            음식
          </span>

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm">
            주택
          </span>

          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm">
            생활
          </span>

        </div>

      </div>
    </section>
  );
}