import SearchBox from "@/components/search/SearchBox";

export const metadata = {
  title: "검색 | WriteSave",
  description: "WriteSave 생활정보 검색",
};

export default function SearchPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold">검색</h1>

        <p className="mt-4 text-slate-600">
          제목, 설명, 태그를 검색할 수 있습니다.
        </p>

        <div className="mt-10">
          <SearchBox />
        </div>
      </div>
    </main>
  );
}