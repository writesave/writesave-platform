import Link from "next/link";
import { Container, SectionTitle } from "@/components/ui";

export default function SiteIntro() {
  return (
    <section className="bg-slate-50 py-20">
      <Container>
        <SectionTitle
          title="WriteSave 소개"
          description="생활 속 문제를 해결하는 실용적인 생활정보를 제공합니다."
        />

        <div className="rounded-3xl border bg-white p-10 shadow-sm">
          <p className="text-lg leading-9 text-slate-700">
            WriteSave는 생활 속에서 자주 발생하는 다양한 문제를
            누구나 쉽고 빠르게 해결할 수 있도록 실용적인 정보를
            제공하는 생활정보 포털입니다.
          </p>

          <p className="mt-6 text-lg leading-9 text-slate-700">
            의류 관리, 음식 보관, 주택생활, 기타 생활정보까지
            일상생활에 필요한 정보를 지속적으로 업데이트합니다.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/about"
              className="rounded-xl bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              홈페이지 소개
            </Link>

            <Link
              href="/contact"
              className="rounded-xl border px-6 py-3 font-medium transition hover:bg-slate-100"
            >
              문의하기
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}