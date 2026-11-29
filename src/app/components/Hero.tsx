import Image from "next/image";
import { SITE, TRUST_CHIPS } from "@/data/site";
import Stats from "./Stats";
import { ChevronLink, btnPrimary } from "./ui";

export default function Hero() {
  return (
    <section className="bg-white pt-32 md:pt-44 pb-20 md:pb-28">
      <div className="hero-in max-w-5xl mx-auto px-6 text-center">
        <div className="relative mx-auto w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden mb-6 bg-paper">
          <Image
            src="/images/brand-profile.png"
            alt="안경을 쓰고 목걸이 명찰을 한 곰 캐릭터, 닉아저씨"
            fill
            sizes="80px"
            className="object-cover"
            priority
          />
        </div>

        <p className="text-sm sm:text-base md:text-xl font-semibold text-body mb-3">교육행정직 · AI-SEN 운영</p>

        <h1 className="text-[2.15rem] leading-[1.15] sm:text-6xl md:text-7xl lg:text-[5.5rem] font-semibold tracking-tight">
          교육행정,
          <br className="sm:hidden" /> AI로 다시 만들다.
        </h1>

        <p className="text-base sm:text-lg md:text-2xl text-body leading-relaxed sm:leading-snug mt-4 sm:mt-5 md:mt-6 max-w-2xl mx-auto">
          현직 실무자가 직접 만들고 나누는 업무 도구.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-7 mt-8 sm:mt-9">
          <a href={SITE.portalUrl} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} w-full sm:w-auto max-w-[260px]`}>
            AI-SEN 둘러보기
            <span className="sr-only">(새 창)</span>
          </a>
          <ChevronLink href="#contact" className="text-[16px] sm:text-[17px] py-1">연락하기</ChevronLink>
        </div>

        <ul className="flex flex-wrap justify-center gap-2 mt-8 sm:mt-10 max-w-2xl mx-auto">
          {TRUST_CHIPS.map((c, i) => (
            <li
              key={c}
              className={`rounded-full px-3.5 py-1.5 text-xs sm:text-[13px] leading-snug text-center border ${
                i === 0
                  ? "bg-[#eef5ff] text-[#0055b3] border-[#d6e6ff] font-medium"
                  : "bg-paper text-body border-black/[0.05]"
              }`}
            >
              {c}
            </li>
          ))}
        </ul>
      </div>

      <div className="max-w-5xl mx-auto px-6 mt-20 md:mt-28">
        <Stats />
      </div>
    </section>
  );
}
