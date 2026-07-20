export default function AboutPage() {
    return (
      <main className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="text-4xl font-bold text-slate-900">
          WriteSave 소개
        </h1>
  
        <p className="mt-8 leading-8 text-slate-600">
          WriteSave는 생활 속에서 자주 발생하는 다양한 문제를
          쉽고 정확하게 해결할 수 있도록 실용적인 생활정보를
          제공하는 정보 포털입니다.
        </p>
  
        <section className="mt-14">
          <h2 className="text-2xl font-bold">
            운영 목적
          </h2>
  
          <p className="mt-4 leading-8 text-slate-600">
            누구나 생활 속 궁금한 내용을 쉽게 찾을 수 있도록
            신뢰할 수 있는 정보를 제공하는 것을 목표로 합니다.
          </p>
        </section>
  
        <section className="mt-14">
          <h2 className="text-2xl font-bold">
            콘텐츠 운영 원칙
          </h2>
  
          <ul className="mt-4 list-disc space-y-3 pl-6 text-slate-600">
            <li>정확한 정보를 제공하기 위해 지속적으로 검토합니다.</li>
            <li>사용자가 이해하기 쉬운 내용을 작성합니다.</li>
            <li>최신 정보를 반영하여 정기적으로 업데이트합니다.</li>
          </ul>
        </section>
  
        <section className="mt-14">
          <h2 className="text-2xl font-bold">
            운영 카테고리
          </h2>
  
          <ul className="mt-4 list-disc space-y-3 pl-6 text-slate-600">
            <li>의류 / 침구 / 기타</li>
            <li>음식 / 음료 / 식재료</li>
            <li>주택생활</li>
            <li>기타 주거생활</li>
          </ul>
        </section>
      </main>
    );
  }