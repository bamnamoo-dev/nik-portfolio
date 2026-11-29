import { LECTURES } from "@/data/lectures";
import { ChevronLink, SectionHeading } from "./ui";

export default function Lectures() {
  return (
    <section id="lectures" className="bg-white py-24 md:py-36">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading
          eyebrow="강의·연수"
          title="강의과정"
          sub="도구 사용법과 활용 방법을 나누는 강의·연수는 협의해서 진행합니다."
        />

        <ul className="grid md:grid-cols-3 gap-4">
          {LECTURES.map((lec) => (
            <li
              key={lec.id}
              className={`reveal flex flex-col rounded-3xl bg-paper border border-black/[0.06] p-6 sm:p-7 md:p-8 ${lec.weak ? "opacity-70" : ""}`}
            >
              <p className="text-sm font-semibold text-accent-strong">
                {lec.level} <span className="text-line mx-1">|</span> <span className="text-body">{lec.duration}</span>
              </p>
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight leading-snug mt-3">{lec.title}</h3>
              {lec.badge && <p className="text-sm text-body mt-2">{lec.badge}</p>}
              <ul className="mt-4 space-y-1.5 text-sm text-body leading-relaxed">
                {lec.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 w-1 h-1 shrink-0 rounded-full bg-body/60" aria-hidden="true"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-5">
                <p className="text-xs sm:text-sm text-body pt-4 pb-5 border-t border-line/70">
                  참고 사례{" "}
                  {lec.tools.map((t, i) => (
                    <span key={t.name}>
                      {i > 0 && ", "}
                      <a href={t.url} target="_blank" rel="noopener noreferrer" className="text-accent-strong hover:underline underline-offset-2">
                        {t.name}
                      </a>
                    </span>
                  ))}
                </p>
                <ChevronLink
                  href={`/?type=lecture&topic=${encodeURIComponent(`${lec.level} (${lec.duration}) - ${lec.title}`)}#contact`}
                  className="text-[15px]"
                >
                  문의하기
                </ChevronLink>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
