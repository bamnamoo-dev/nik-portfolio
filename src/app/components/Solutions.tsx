import Image from "next/image";
import { EXTRA_SERVICES, FEATURED_SOLUTIONS, OTHER_TOOLS } from "@/data/solutions";
import { SITE } from "@/data/site";
import { Chevron, ChevronLink, SectionHeading } from "./ui";

const SUB_TILE_THEME: Record<string, { card: string; sub: string; badge: string; badgeLabel: string }> = {
  contract: {
    card: "bg-[#eef5ff] text-ink border border-[#d6e6ff]",
    sub: "text-[#475569]",
    badge: "bg-white/90 text-[#0055b3] border border-[#d6e6ff]",
    badgeLabel: "계약 · 지침",
  },
  "cost-audit": {
    card: "bg-[#eff8f3] text-ink border border-[#d5ede0]",
    sub: "text-[#475569]",
    badge: "bg-white/90 text-emerald-800 border border-[#d5ede0]",
    badgeLabel: "공사 · 검수",
  },
};

const CATEGORY_ORDER = [
  { key: "AI·지침", dot: "bg-indigo-500" },
  { key: "회계·예산", dot: "bg-[#0071e3]" },
  { key: "행정·엑셀", dot: "bg-emerald-600" },
  { key: "서식·공간", dot: "bg-amber-500" },
] as const;

const EXTRA_THEME: Record<
  string,
  { card: string; badge: string; sub: string; link: string }
> = {
  school: {
    card: "bg-[#101c3d] text-white border border-white/10 hover:bg-[#17254d]",
    badge: "bg-white/12 text-sky-200",
    sub: "text-slate-300",
    link: "text-sky-300",
  },
  prismview: {
    card: "bg-[#fdf6ec] text-ink border border-[#f0dec2] hover:bg-[#faeedc]",
    badge: "bg-amber-900/10 text-amber-900",
    sub: "text-[#57534e]",
    link: "text-accent-strong",
  },
};

export default function Solutions() {
  const [main, ...rest] = FEATURED_SOLUTIONS;

  return (
    <section id="solutions" className="bg-white py-16 sm:py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          eyebrow="AI-SEN 운영"
          title="대표 솔루션"
          sub="동료 실무자들이 현장에서 매일 쓰는 핵심 도구입니다."
          center
        />

        {/* 1. 대표 3종 컴팩트 벤토 (PC: 좌 1 대 + 우 2 가로형 / 모바일: 컴팩트 스택) */}
        <div className="grid lg:grid-cols-12 gap-4">
          {/* 메인 타일: AI-SEN 행정챗봇 & 출장여비 */}
          <a
            href={main.url}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal card-lift group lg:col-span-6 flex flex-col justify-between rounded-3xl overflow-hidden bg-[#101c3d] text-white border border-white/10"
          >
            <div className="p-6 sm:p-7 pb-0">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block rounded-full bg-white/12 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200">
                  대표 솔루션 · 3-Tier RAG
                </span>
                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-sky-300 group-hover:underline underline-offset-4">
                  열어 보기 <Chevron />
                  <span className="sr-only">(새 창)</span>
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug mt-3">
                {main.name}
              </h3>
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed mt-1.5">
                {main.summary}
              </p>
            </div>
            <div className="relative mt-6 mx-5 sm:mx-7 aspect-[16/10] rounded-t-xl overflow-hidden ring-1 ring-white/15 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.65)]">
              <Image
                src={main.image}
                alt={main.imageAlt}
                fill
                sizes="(min-width: 1024px) 520px, 92vw"
                className="tile-img object-cover object-top"
              />
            </div>
          </a>

          {/* 서브 2종: AI-SEN 계약 + AI-SEN 공사원가 */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 gap-4">
            {rest.map((s) => {
              const t = SUB_TILE_THEME[s.id] ?? {
                card: "bg-paper text-ink border border-black/[0.06]",
                sub: "text-body",
                badge: "bg-white text-body border border-black/[0.06]",
                badgeLabel: "업무 도구",
              };

              return (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`reveal card-lift group flex flex-col lg:flex-row lg:items-center gap-4 rounded-3xl overflow-hidden p-5 sm:p-6 ${t.card}`}
                >
                  <div className="flex-1 min-w-0 flex flex-col">
                    <span className={`self-start rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${t.badge}`}>
                      {t.badgeLabel}
                    </span>
                    <h3 className="text-lg sm:text-xl font-semibold tracking-tight leading-snug mt-2.5">
                      {s.name}
                    </h3>
                    <p className={`text-[13.5px] sm:text-sm leading-relaxed mt-1.5 ${t.sub}`}>
                      {s.summary}
                    </p>
                    <span className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-accent-strong group-hover:underline underline-offset-4">
                      열어 보기 <Chevron />
                      <span className="sr-only">(새 창)</span>
                    </span>
                  </div>
                  <div className="relative shrink-0 w-full lg:w-[44%] aspect-[16/10] rounded-xl overflow-hidden ring-1 ring-black/[0.08] shadow-sm bg-white">
                    <Image
                      src={s.image}
                      alt={s.imageAlt}
                      fill
                      sizes="(min-width: 1024px) 240px, (min-width: 640px) 44vw, 90vw"
                      className="tile-img object-cover object-top"
                    />
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* 2. 그 밖의 업무 도구 12종 — 4개 카테고리 컴팩트 요약 */}
        <div className="reveal mt-4 rounded-3xl bg-paper border border-black/[0.06] p-5 sm:p-6 md:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
            <div className="flex items-baseline gap-2.5">
              <h3 className="text-base sm:text-lg font-semibold tracking-tight text-ink">
                그 밖의 업무 도구 12종
              </h3>
              <span className="text-xs text-body">포털 전체 16종 운영</span>
            </div>
            <ChevronLink href={SITE.portalUrl} external className="text-sm font-medium">
              aisen.kr 전체 보기
            </ChevronLink>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {CATEGORY_ORDER.map((cat) => {
              const tools = OTHER_TOOLS.filter((t) => t.category === cat.key);
              return (
                <div
                  key={cat.key}
                  className="rounded-2xl bg-white border border-black/[0.06] p-3.5 sm:p-4"
                >
                  <p className="flex items-center gap-1.5 text-[11.5px] sm:text-xs font-semibold text-body mb-2 sm:mb-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${cat.dot}`} aria-hidden="true" />
                    {cat.key}
                  </p>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {tools.map((t) => (
                      <li key={t.name} className="leading-snug">
                        <span className="block text-[13px] sm:text-[13.5px] font-semibold text-ink">{t.name}</span>
                        <span className="block text-[11.5px] sm:text-xs text-body">{t.summary}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. 함께 운영하는 서비스 — 슬림 2열 배너 */}
        <div className="reveal mt-4 grid md:grid-cols-2 gap-3.5">
          {EXTRA_SERVICES.map((s) => {
            const theme = EXTRA_THEME[s.id] ?? {
              card: "bg-paper text-ink border border-black/[0.06] hover:bg-[#efeff4]",
              badge: "bg-black/5 text-body",
              sub: "text-body",
              link: "text-accent-strong",
            };

            return (
              <a
                key={s.id}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`card-lift group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl px-5 py-4 sm:px-6 sm:py-5 transition-colors ${theme.card}`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base sm:text-lg font-semibold tracking-tight">{s.name}</h3>
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${theme.badge}`}>
                      {s.badge}
                    </span>
                  </div>
                  <p className={`text-xs sm:text-[13.5px] mt-1 leading-relaxed ${theme.sub}`}>
                    {s.summary}
                  </p>
                </div>
                <span className={`shrink-0 inline-flex items-center gap-1 text-sm font-semibold group-hover:underline underline-offset-4 ${theme.link}`}>
                  {s.linkLabel} <Chevron />
                  <span className="sr-only">(새 창)</span>
                </span>
              </a>
            );
          })}
        </div>

        <p className="text-xs text-body text-center mt-6">{SITE.disclaimerAi}</p>
      </div>
    </section>
  );
}
