import Image from "next/image";
import Link from "next/link";
import { SITE, TRUST_CHIPS } from "@/data/site";
import Stats from "./Stats";
import { Chevron, btnPrimary } from "./ui";

export default function Hero() {
  return (
    <section className="hero-surface relative overflow-hidden pt-28 sm:pt-32 md:pt-40 pb-20 md:pb-28 border-b border-black/[0.05]">
      <div className="hero-in relative max-w-5xl mx-auto px-5 sm:px-6 text-center">
        <a
          href="#credentials"
          className="group inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm border border-[#d6e6ff] shadow-[0_4px_16px_-8px_rgb(0_113_227/0.35)] px-3.5 sm:px-4 py-1.5 text-xs sm:text-[13px] leading-snug font-medium text-[#0055b3] hover:bg-[#eef5ff] transition-colors mb-7"
        >
          <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-[#0071e3]" aria-hidden="true"></span>
          <span>행정안전부 공공 AI 대전환 챌린지 우수상 · 서무비서 부문 전국 2위</span>
          <Chevron className="shrink-0 text-[#0071e3] transition-transform group-hover:translate-x-0.5" />
        </a>

        <div className="relative mx-auto w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden mb-5 bg-paper ring-4 ring-white shadow-[0_10px_28px_-10px_rgb(15_23_42/0.22)]">
          <Image
            src="/images/brand-profile.png"
            alt="안경을 쓰고 목걸이 명찰을 한 곰 캐릭터, 닉아저씨"
            fill
            sizes="80px"
            className="object-cover"
            priority
          />
        </div>

        <p className="text-sm sm:text-base md:text-lg font-semibold text-body mb-3">
          현직 교육행정직 · AI-SEN 운영 · 공공 AX 강의
        </p>

        <h1 className="text-[2.15rem] leading-[1.16] sm:text-6xl md:text-7xl lg:text-[4.85rem] font-semibold tracking-tight">
          교육행정,
          <br className="sm:hidden" />{" "}
          <span className="bg-gradient-to-r from-[#0f172a] via-[#1d4ed8] to-[#0284c7] bg-clip-text text-transparent">
            AI로 다시 만들다.
          </span>
        </h1>

        <p className="text-[15.5px] sm:text-lg md:text-[21px] text-body leading-relaxed mt-4 sm:mt-5 md:mt-6 max-w-2xl mx-auto">
          현직 실무자가 직접 만들고 운영하는 업무 도구,
          <br className="hidden sm:inline" /> 공공·교육 현장에 바로 쓰이는 실전 AI·AX를 나눕니다.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 mt-8 sm:mt-9">
          <a
            href={SITE.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnPrimary} w-full sm:w-auto max-w-[260px] shadow-[0_8px_24px_-10px_rgb(0_113_227/0.7)]`}
          >
            AI-SEN 둘러보기
            <span className="sr-only">(새 창)</span>
          </a>
          <a
            href="#lectures"
            className="inline-flex items-center justify-center gap-1.5 w-full sm:w-auto max-w-[260px] rounded-full bg-white border border-black/12 text-ink font-medium px-6 py-3 text-[15px] hover:bg-paper transition-colors"
          >
            강의과정 보기
          </a>
          <Link
            href="/profile"
            className="group/link inline-flex items-center gap-1.5 text-accent-strong text-[15px] font-medium px-2 py-2 hover:underline underline-offset-4"
          >
            1페이지 프로필
            <Chevron className="transition-transform group-hover/link:translate-x-0.5" />
          </Link>
        </div>

        <ul className="flex flex-wrap justify-center gap-2 mt-8 sm:mt-10 max-w-2xl mx-auto">
          {TRUST_CHIPS.map((c) => (
            <li
              key={c}
              className="rounded-full px-3.5 py-1.5 text-xs sm:text-[13px] leading-snug text-center bg-white/85 backdrop-blur-sm text-body border border-black/[0.07]"
            >
              {c}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative max-w-5xl mx-auto px-5 sm:px-6 mt-14 sm:mt-16 md:mt-20">
        <Stats />
      </div>
    </section>
  );
}
