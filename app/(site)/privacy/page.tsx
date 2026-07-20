export default function PrivacyPage() {
    return (
      <main className="mx-auto max-w-4xl px-6 py-20">
        <h1 className="text-4xl font-bold text-slate-900">
          개인정보처리방침
        </h1>
  
        <p className="mt-8 leading-8 text-slate-600">
          WriteSave는 이용자의 개인정보를 중요하게 생각하며,
          관련 법령을 준수합니다.
        </p>
  
        <section className="mt-14">
          <h2 className="text-2xl font-bold">
            개인정보 수집 여부
          </h2>
  
          <p className="mt-4 leading-8 text-slate-600">
            현재 WriteSave는 회원가입 기능을 제공하지 않으며,
            이용자의 이름, 주소, 전화번호 등의 개인정보를 직접
            수집하지 않습니다.
          </p>
        </section>
  
        <section className="mt-14">
          <h2 className="text-2xl font-bold">
            쿠키(Cookie) 사용
          </h2>
  
          <p className="mt-4 leading-8 text-slate-600">
            사이트 이용 과정에서 서비스 품질 향상을 위해
            브라우저의 쿠키가 사용될 수 있습니다.
          </p>
        </section>
  
        <section className="mt-14">
          <h2 className="text-2xl font-bold">
            광고 서비스
          </h2>
  
          <p className="mt-4 leading-8 text-slate-600">
            본 사이트는 Google AdSense 등의 광고 서비스를
            이용할 수 있으며, 광고 제공 과정에서 쿠키가
            사용될 수 있습니다.
          </p>
        </section>
  
        <section className="mt-14">
          <h2 className="text-2xl font-bold">
            문의
          </h2>
  
          <p className="mt-4 leading-8 text-slate-600">
            개인정보와 관련된 문의는 문의하기 페이지를
            이용해 주시기 바랍니다.
          </p>
        </section>
  
      </main>
    );
  }