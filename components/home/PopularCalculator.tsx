export function PopularCalculator() {
  const calculators = [
    {
      icon: "💰",
      title: "중위소득 계산기",
      description: "2026년 기준 중위소득 계산",
    },
    {
      icon: "📋",
      title: "실업급여 계산기",
      description: "예상 실업급여 계산",
    },
    {
      icon: "🏦",
      title: "퇴직금 계산기",
      description: "퇴직금 자동 계산",
    },
    {
      icon: "💵",
      title: "연봉 계산기",
      description: "세후 연봉 계산",
    },
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12">
          <p className="font-semibold text-blue-600">
            Popular Tools
          </p>

          <h2 className="mt-2 text-5xl font-bold text-slate-900">
            인기 계산기
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            사용자들이 가장 많이 사용하는 계산기입니다.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {calculators.map((item) => (

            <div
              key={item.title}
              className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl"
            >
              <div className="mb-6 text-5xl">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold">
                {item.title}
              </h3>

              <p className="mt-3 text-gray-600">
                {item.description}
              </p>

              <button className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition group-hover:bg-blue-700">
                계산하기 →
              </button>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}