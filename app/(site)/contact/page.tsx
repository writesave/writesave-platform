export default function ContactPage() {
    return (
      <main className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="text-4xl font-bold text-slate-900">
          문의하기
        </h1>
  
        <p className="mt-8 leading-8 text-slate-600">
          WriteSave를 이용해 주셔서 감사합니다.
        </p>
  
        <p className="mt-4 leading-8 text-slate-600">
          사이트 이용 중 문의사항이나 오류, 콘텐츠 수정 요청이 있으시면
          아래 이메일로 연락해 주세요.
        </p>
  
        <section className="mt-14 rounded-2xl border bg-slate-50 p-8">
  
          <h2 className="text-2xl font-bold">
            이메일 문의
          </h2>
  
          <p className="mt-6 text-lg font-medium text-blue-600">
            foodj1203@gmail.com
          </p>
  
          <p className="mt-4 leading-8 text-slate-600">
            문의 내용은 가능한 한 자세하게 작성해 주시면
            보다 빠르게 확인 후 답변드리겠습니다.
          </p>
  
        </section>
  
        <section className="mt-14">
  
          <h2 className="text-2xl font-bold">
            운영시간
          </h2>
  
          <p className="mt-4 leading-8 text-slate-600">
            문의는 연중 접수 가능합니다.
            순차적으로 확인 후 답변드립니다.
          </p>
  
        </section>
  
      </main>
    );
  }