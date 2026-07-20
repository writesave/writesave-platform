export default function TermsPage() {
    return (
      <main className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="text-4xl font-bold text-slate-900">
          이용약관
        </h1>
  
        <p className="mt-8 leading-8 text-slate-600">
          WriteSave는 이용자에게 생활정보를 제공하는 정보 포털입니다.
          본 사이트를 이용하는 경우 아래 약관에 동의한 것으로 간주합니다.
        </p>
  
        <section className="mt-14">
          <h2 className="text-2xl font-bold">
            서비스 이용
          </h2>
  
          <p className="mt-4 leading-8 text-slate-600">
            이용자는 관련 법령을 준수하며 사이트를 이용해야 합니다.
          </p>
        </section>
  
        <section className="mt-14">
          <h2 className="text-2xl font-bold">
            콘텐츠 이용
          </h2>
  
          <p className="mt-4 leading-8 text-slate-600">
            사이트에서 제공하는 콘텐츠는 정보 제공을 목적으로 하며,
            운영자의 허가 없이 무단 복제 또는 재배포할 수 없습니다.
          </p>
        </section>
  
        <section className="mt-14">
          <h2 className="text-2xl font-bold">
            서비스 변경
          </h2>
  
          <p className="mt-4 leading-8 text-slate-600">
            운영 정책에 따라 서비스 내용은 예고 없이 변경될 수 있습니다.
          </p>
        </section>
  
        <section className="mt-14">
          <h2 className="text-2xl font-bold">
            면책사항
          </h2>
  
          <p className="mt-4 leading-8 text-slate-600">
            제공되는 정보는 일반적인 생활정보를 목적으로 하며,
            개인의 상황에 따라 결과가 달라질 수 있습니다.
            중요한 사항은 반드시 관련 기관 또는 전문가에게 확인하시기 바랍니다.
          </p>
        </section>
      </main>
    );
  }