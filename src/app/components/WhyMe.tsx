import { SectionHeading } from "./ui";

// 현직 공무원 AI·AX 실무 강사로서의 차별점 — 4카드 비대칭 벤토 그리드
export default function WhyMe() {
  return (
    <section id="why" className="bg-paper py-16 sm:py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="공공·교육행정 AX"
          title="현직 실무자라 다릅니다."
          sub="화려한 이론보다 공공·교육 현장에서 실제로 통하는 업무 전환을 다룹니다."
        />

        <div className="grid grid-cols-1 md:grid-cols-6 gap-3.5 sm:gap-4">
          {/* 1. 메인 강점 카드 (다크 네이비 포인트) */}
          <div className="reveal card-lift relative overflow-hidden md:col-span-4 rounded-3xl bg-[#0f172a] text-white p-6 sm:p-9 md:p-10 border border-white/10">
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#38bdf8]/15 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/10 px-3 py-1 text-xs font-semibold text-sky-200">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" aria-hidden="true" />
                현직 공무원의 현장 언어
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-snug mt-4">
                어제 결재하고 오늘 쓰는
                <br className="hidden sm:inline" /> 행정 실무로 이야기합니다.
              </h3>
              <p className="text-[15px] sm:text-base text-slate-300 leading-relaxed mt-3 max-w-xl">
                단순 기능 소개나 막연한 유행어가 아닙니다. 공문·지침·계약·예산·여비·엑셀 취합처럼
                실제 현장에서 매일 부딪히는 업무를 기준으로, 내부 연수와 기관 특강에 꼭 맞게 풀어냅니다.
              </p>
              <div className="flex flex-wrap gap-2 mt-6">
                {["내부 연수 특화", "외부 특강 협의 가능", "공공·교육행정 실무 맥락"].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/[0.08] px-3 py-1 text-xs font-medium text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* 2. 보안·폐쇄망 원칙 */}
          <div className="reveal card-lift md:col-span-2 rounded-3xl bg-[#eef5ff] border border-[#d6e6ff] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="inline-grid place-items-center w-10 h-10 rounded-2xl bg-white text-[#0066cc] shadow-xs border border-[#d6e6ff]">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-3z" />
                  <path d="M9.5 12l1.8 1.8L15 10" />
                </svg>
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-ink mt-5">보안 · 폐쇄망 이해</h3>
              <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed mt-2.5">
                개인정보와 비공개 문서를 다루지 않는 안전한 실습 원칙, 망 분리와 브라우저 로컬 처리 구조를
                그대로 반영합니다.
              </p>
            </div>
            <p className="text-xs font-semibold text-[#0055b3] mt-6">비식별 샘플 · 로컬 처리 기준</p>
          </div>

          {/* 3. 직접 운영 중인 16종 실전 사례 */}
          <div className="reveal card-lift md:col-span-3 rounded-3xl bg-[#eff8f3] border border-[#d5ede0] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="inline-grid place-items-center w-10 h-10 rounded-2xl bg-white text-emerald-700 shadow-xs border border-[#d5ede0]">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-ink mt-5">직접 만든 16종 실전 사례</h3>
              <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed mt-2.5">
                남의 성공담을 옮기지 않습니다. 행정챗봇·계약·공사원가·엑셀수합 등 동료들이 지금 쓰는
                도구를 어떻게 기획하고 만들었는지 생생하게 공유합니다.
              </p>
            </div>
            <p className="text-xs font-semibold text-emerald-800 mt-6">AI-SEN 포털 · 스쿨 · PrismView 운영</p>
          </div>

          {/* 4. 비전공자 눈높이 · 맞춤 커리큘럼 */}
          <div className="reveal card-lift md:col-span-3 rounded-3xl bg-[#fdf6ec] border border-[#f0dec2] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="inline-grid place-items-center w-10 h-10 rounded-2xl bg-white text-amber-800 shadow-xs border border-[#f0dec2]">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 6v6l4 2" />
                  <circle cx="12" cy="12" r="9" />
                </svg>
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-ink mt-5">비전공자 눈높이 · 기관 맞춤</h3>
              <p className="text-sm sm:text-[15px] text-[#57534e] leading-relaxed mt-2.5">
                코딩 경험이 없는 직원도 바로 따라올 수 있게 눈높이를 맞춥니다. 2시간 전 직원 특강부터
                4시간 반일 워크숍, 1~2일 심화 과정까지 유연하게 설계합니다.
              </p>
            </div>
            <p className="text-xs font-semibold text-amber-900 mt-6">초급 · 중급 · 심화 모듈형 구성</p>
          </div>
        </div>
      </div>
    </section>
  );
}
