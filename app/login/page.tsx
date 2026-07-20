export default function LoginPage() {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
        <div className="w-full max-w-md rounded-3xl bg-white p-10 shadow-2xl">
  
          <div className="mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-blue-600">
              WriteSave
            </h1>
  
            <p className="mt-3 text-gray-500">
              AI 블로그 플랫폼 로그인
            </p>
          </div>
  
          <form className="space-y-6">
  
            <div>
              <label className="mb-2 block text-sm font-semibold">
                이메일
              </label>
  
              <input
                type="email"
                placeholder="example@email.com"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
              />
            </div>
  
            <div>
              <label className="mb-2 block text-sm font-semibold">
                비밀번호
              </label>
  
              <input
                type="password"
                placeholder="비밀번호"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
              />
            </div>
  
            <button
              className="w-full rounded-xl bg-blue-600 py-3 font-bold text-white transition hover:bg-blue-700"
            >
              로그인
            </button>
  
          </form>
  
          <div className="mt-8 flex justify-center gap-6 text-sm text-gray-500">
  
            <button className="hover:text-blue-600">
              회원가입
            </button>
  
            <button className="hover:text-blue-600">
              비밀번호 찾기
            </button>
  
          </div>
  
        </div>
      </main>
    );
  }