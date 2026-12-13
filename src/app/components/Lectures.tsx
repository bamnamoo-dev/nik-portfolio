import Link from "next/link";
import { LECTURES, LECTURE_FAQS, LECTURE_PROCESS, type Lecture } from "@/data/lectures";
import { Chevron, SectionHeading } from "./ui";

const CARD_THEME: Record<
  Lecture["theme"],
  {
    card: string;
    step: string;
    duration: string;
    title: string;
    tagline: string;
    check: string;
    item: string;
    outcomeBox: string;
    outcomeLabel: string;
    outcomeText: string;
    divider: string;
    meta: string;
    toolLink: string;
    cta: string;
  }
> = {
  light: {
    card: "bg-paper border border-black/[0.06] text-ink",
    step: "text-accent-strong",
    duration: "bg-white text-body border border-black/[0.07]",
    title: "text-ink",
    tagline: "text-body",
    check: "text-accent-strong",
    item: "text-body",
    outcomeBox: "bg-white border border-black/[0.06]",
    outcomeLabel: "text-body",
    outcomeText: "text-ink",
    divider: "border-line/70",
    meta: "text-body",
    toolLink: "text-accent-strong",
    cta: "text-accent-strong",
  },
  accent: {
    card: "bg-gradient-to-b from-[#eef5ff] via-[#f7faff] to-white border border-[#bfd8ff] ring-1 ring-[#0071e3]/10 text-ink",
    step: "text-[#0055b3]",
    duration: "bg-[#0071e3] text-white border border-transparent",
    title: "text-ink",
    tagline: "text-[#0055b3]",
    check: "text-[#0071e3]",
    item: "text-[#334155]",
    outcomeBox: "bg-white/90 border border-[#d6e6ff]",
    outcomeLabel: "text-[#0055b3]",
    outcomeText: "text-ink",
    divider: "border-[#d6e6ff]",
    meta: "text-[#475569]",
    toolLink: "text-[#0055b3]",
    cta: "text-[#0055b3]",
  },
  dark: {
    card: "bg-[#101c3d] border border-white/10 text-white",
    step: "text-sky-300",
    duration: "bg-white/12 text-sky-100 border border-white/10",
    title: "text-white",
    tagline: "text-sky-200/80",
    check: "text-sky-400",
    item: "text-slate-300",
    outcomeBox: "bg-white/[0.07] border border-white/10",
    outcomeLabel: "text-sky-300",
    outcomeText: "text-white",
    divider: "border-white/12",
    meta: "text-slate-300",
    toolLink: "text-sky-300",
    cta: "text-sky-300",
  },
};

export default function Lectures() {
  return (
    <section id="lectures" className="bg-white py-16 sm:py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="내부 연수 · 기관 특강"
          title="강의과정"
          sub="교육청·학교 내부 강의를 중심으로, 공공기관·외부 특강까지 기관 상황에 맞춰 유연하게 진행합니다."
        />

        {/* 3개 트랙 카드 */}
        <ul className="grid md:grid-cols-3 gap-4">
          {LECTURES.map((lec) => {
            const t = CARD_THEME[lec.theme];
            return (
              <li
                key={lec.id}
                className={`reveal card-lift flex flex-col rounded-3xl p-5 sm:p-7 md:p-8 ${t.card}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-sm font-semibold ${t.step}`}>
                    {lec.step} · {lec.level}
                  </span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${t.duration}`}>
                    {lec.duration}
                  </span>
                </div>

                <p className={`text-xs font-medium mt-2 ${t.tagline}`}>{lec.schedule}</p>
                <h3 className={`text-lg sm:text-xl font-semibold tracking-tight leading-snug mt-2 ${t.title}`}>
                  {lec.title}
                </h3>

                <ul className={`mt-5 space-y-2 text-sm leading-relaxed ${t.item}`}>
                  {lec.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <svg
                        viewBox="0 0 16 16"
                        className={`w-4 h-4 mt-0.5 shrink-0 ${t.check}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3.5 8.5l3 3 6-6.5" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className={`mt-5 rounded-2xl px-4 py-3 ${t.outcomeBox}`}>
                  <p className={`text-[11px] font-semibold ${t.outcomeLabel}`}>기대 결과</p>
                  <p className={`text-[13.5px] font-medium mt-0.5 ${t.outcomeText}`}>{lec.outcome}</p>
                </div>

                <div className="mt-auto pt-5">
                  <p className={`text-xs sm:text-[13px] pt-4 pb-4 border-t ${t.divider} ${t.meta}`}>
                    참고 사례{" "}
                    {lec.tools.map((tool, i) => (
                      <span key={tool.name}>
                        {i > 0 && ", "}
                        <a
                          href={tool.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`hover:underline underline-offset-2 font-medium ${t.toolLink}`}
                        >
                          {tool.name}
                        </a>
                      </span>
                    ))}
                  </p>
                  <Link
                    href={`/?type=lecture&topic=${encodeURIComponent(`${lec.level} (${lec.duration}) - ${lec.title}`)}#contact`}
                    className={`group/link inline-flex items-center gap-1.5 text-[15px] font-semibold hover:underline underline-offset-4 ${t.cta}`}
                  >
                    이 과정으로 문의하기
                    <Chevron className="transition-transform group-hover/link:translate-x-0.5" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>

        {/* 4단계 진행 프로세스 */}
        <div className="reveal mt-5 sm:mt-6 rounded-3xl bg-paper border border-black/[0.06] p-5 sm:p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 mb-5 sm:mb-6">
            <div>
              <p className="text-xs font-semibold text-accent-strong">진행 흐름</p>
              <h3 className="text-lg sm:text-2xl font-semibold tracking-tight mt-1">
                기관 상황에 맞춰 이렇게 준비합니다
              </h3>
            </div>
            <Link
              href="/profile"
              className="group/link self-start md:self-auto inline-flex items-center gap-1.5 rounded-full bg-white border border-black/[0.08] px-4 py-2 text-xs sm:text-sm font-semibold text-ink hover:border-accent/40 hover:text-accent-strong transition-colors"
            >
              결재·검토용 1페이지 프로필 보기
              <Chevron className="transition-transform group-hover/link:translate-x-0.5" />
            </Link>
          </div>

          <ol className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
            {LECTURE_PROCESS.map((p) => (
              <li key={p.step} className="rounded-2xl bg-white border border-black/[0.06] p-4 sm:p-5">
                <span className="text-xs font-bold text-accent-strong tabular-nums">{p.step}</span>
                <h4 className="text-[15px] sm:text-base font-semibold tracking-tight text-ink mt-1.5">{p.title}</h4>
                <p className="text-xs sm:text-sm text-body leading-relaxed mt-1.5">{p.desc}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* 교육담당자 자주 묻는 질문 (FAQ) */}
        <div className="reveal mt-5 sm:mt-6 rounded-3xl bg-paper border border-black/[0.06] p-5 sm:p-8 md:p-10">
          <div className="mb-4 sm:mb-5">
            <p className="text-xs font-semibold text-accent-strong">FAQ</p>
            <h3 className="text-lg sm:text-2xl font-semibold tracking-tight mt-1">
              강의·연수 담당자분들이 자주 묻는 질문
            </h3>
          </div>
          <div className="divide-y divide-line/80 rounded-2xl bg-white border border-black/[0.06] px-4 sm:px-6">
            {LECTURE_FAQS.map((faq) => (
              <details key={faq.q} className="group py-4 sm:py-5">
                <summary className="flex items-center justify-between gap-3 sm:gap-4 cursor-pointer list-none font-semibold text-[14.5px] sm:text-base text-ink leading-snug [&::-webkit-details-marker]:hidden">
                  <span>{faq.q}</span>
                  <Chevron className="faq-chevron shrink-0 text-body" />
                </summary>
                <p className="text-[13.5px] sm:text-[15px] text-body leading-relaxed mt-2.5 sm:mt-3 sm:pr-6">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
