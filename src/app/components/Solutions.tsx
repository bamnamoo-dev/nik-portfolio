import Image from "next/image";
import { EXTRA_SERVICES, FEATURED_SOLUTIONS, OTHER_TOOLS, type Solution } from "@/data/solutions";
import { SITE } from "@/data/site";
import { Chevron, ChevronLink, SectionHeading } from "./ui";

// 타일별 배경 톤: 흰 바탕 위에서 각 솔루션이 뚜렷하게 구분되도록 대비를 줍니다.
const TILE_THEME: Record<
  string,
  { card: string; sub: string; link: string; frameRing: string }
> = {
  chatbot: {
    card: "bg-[#111827] text-white border border-white/10",
    sub: "text-slate-300",
    link: "text-[#67c6ff]",
    frameRing: "ring-white/15 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.65)]",
  },
  contract: {
    card: "bg-[#eef5ff] text-ink border border-[#d6e6ff]",
    sub: "text-[#475569]",
    link: "text-accent-strong",
    frameRing: "ring-black/[0.08] shadow-[0_20px_50px_-20px_rgb(15_23_42/0.2)]",
  },
  "cost-audit": {
    card: "bg-[#eff8f3] text-ink border border-[#d5ede0]",
    sub: "text-[#475569]",
    link: "text-accent-strong",
    frameRing: "ring-black/[0.08] shadow-[0_20px_50px_-20px_rgb(15_23_42/0.2)]",
  },
};

const EXTRA_THEME: Record<
  string,
  { card: string; badge: string; sub: string; link: string }
> = {
  school: {
    card: "bg-[#101c3d] text-white border border-white/10 hover:bg-[#17254d]",
    badge: "bg-white/15 text-sky-200",
    sub: "text-slate-300",
    link: "text-[#67c6ff]",
  },
  prismview: {
    card: "bg-[#fdf6ec] text-ink border border-[#f0dec2] hover:bg-[#faeedc]",
    badge: "bg-amber-900/10 text-amber-900",
    sub: "text-[#57534e]",
    link: "text-accent-strong",
  },
};

const DEFAULT_TILE_THEME = {
  card: "bg-paper text-ink border border-black/[0.06]",
  sub: "text-body",
  link: "text-accent-strong",
  frameRing: "ring-black/[0.06] shadow-[0_20px_50px_-20px_rgb(0_0_0/0.25)]",
};

// 애플 제품 타일처럼: 가운데 정렬 제목 + 설명 + 링크, 아래에 큰 화면 캡처
function Tile({ s, large = false }: { s: Solution; large?: boolean }) {
  const theme = TILE_THEME[s.id] ?? DEFAULT_TILE_THEME;

  return (
    <a
      href={s.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`reveal group flex flex-col rounded-3xl overflow-hidden text-center ${theme.card} ${large ? "md:col-span-2" : ""}`}
    >
      <div className={`flex-1 flex flex-col items-center px-5 sm:px-6 ${large ? "pt-10 sm:pt-12 md:pt-16" : "pt-8 sm:pt-10 md:pt-12"}`}>
        <h3 className={`font-semibold tracking-tight leading-snug ${large ? "text-[1.6rem] sm:text-3xl md:text-5xl" : "text-[1.4rem] sm:text-2xl md:text-3xl"}`}>{s.name}</h3>
        <p className={`mt-2.5 sm:mt-3 mx-auto max-w-xl leading-relaxed ${theme.sub} ${large ? "text-[15px] sm:text-lg md:text-xl" : "text-[14.5px] sm:text-base md:text-lg"}`}>{s.summary}</p>
        <span className={`inline-flex items-center gap-1.5 mt-4 text-[15px] sm:text-[17px] font-medium group-hover:underline underline-offset-4 ${theme.link}`}>
          열어 보기 <Chevron />
          <span className="sr-only">(새 창)</span>
        </span>
      </div>
      <div
        className={`relative mt-7 sm:mt-10 mx-auto w-[92%] sm:w-[88%] rounded-t-xl overflow-hidden ring-1 ${theme.frameRing} ${
          large ? "aspect-[935/460] max-w-4xl" : "aspect-[16/9]"
        }`}
      >
        <Image
          src={s.image}
          alt={s.imageAlt}
          fill
          sizes={large ? "(min-width: 1024px) 900px, 90vw" : "(min-width: 768px) 440px, 90vw"}
          className="tile-img object-cover object-top"
        />
      </div>
    </a>
  );
}

export default function Solutions() {
  const [main, ...rest] = FEATURED_SOLUTIONS;

  return (
    <section id="solutions" className="bg-white py-24 md:py-36">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading eyebrow="AI-SEN 운영" title="대표 솔루션" sub="동료 실무자들이 실제로 쓰는 도구입니다." center />

        <div className="grid md:grid-cols-2 gap-4">
          <Tile s={main} large />
          {rest.map((s) => (
            <Tile key={s.id} s={s} />
          ))}
        </div>

        {/* 그 밖의 도구 */}
        <div className="reveal mt-4 rounded-3xl bg-paper border border-black/[0.06] px-4 py-10 sm:px-6 sm:py-12 md:px-14 md:py-16">
          <div className="text-center mb-8 sm:mb-10">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight">그 밖의 업무 도구</h3>
            <ChevronLink href={SITE.portalUrl} external className="mt-2.5 sm:mt-3 text-[15px] sm:text-[17px]">
              전체 16종 보기
            </ChevronLink>
          </div>
          <ul className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5 max-w-4xl mx-auto">
            {OTHER_TOOLS.map((t) => (
              <li
                key={t.name}
                className="flex flex-col rounded-2xl bg-white border border-black/[0.06] px-3.5 py-3.5 sm:px-5 sm:py-4 shadow-[0_1px_2px_rgb(0_0_0/0.03)]"
              >
                <span className="text-[11px] font-medium text-body/80">{t.category}</span>
                <span className="block text-[14.5px] sm:text-base font-semibold text-ink mt-0.5">{t.name}</span>
                <span className="block text-xs sm:text-sm text-body mt-1 leading-snug">{t.summary}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 함께 운영하는 서비스 */}
        <div className="reveal mt-4 grid md:grid-cols-2 gap-4">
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
                className={`group flex flex-col justify-between rounded-3xl p-6 sm:p-8 md:p-10 transition-colors ${theme.card}`}
              >
                <div>
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${theme.badge}`}>
                    {s.badge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-semibold tracking-tight mt-3">{s.name}</h3>
                  <p className={`text-[14.5px] sm:text-base mt-2 leading-relaxed ${theme.sub}`}>{s.summary}</p>
                </div>
                <span className={`inline-flex items-center gap-1.5 mt-5 sm:mt-6 text-[15px] sm:text-[16px] font-medium group-hover:underline underline-offset-4 ${theme.link}`}>
                  {s.linkLabel} <Chevron />
                  <span className="sr-only">(새 창)</span>
                </span>
              </a>
            );
          })}
        </div>

        <p className="text-xs text-body text-center mt-8">{SITE.disclaimerAi}</p>
      </div>
    </section>
  );
}
