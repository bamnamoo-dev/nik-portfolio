import { STATIC_STATS } from "@/data/site";
import { getLiveStats } from "@/lib/liveStats";

const fmt = (n: number) => n.toLocaleString("ko-KR");

export default async function Stats() {
  const live = await getLiveStats();
  const liveItems = [
    live?.chatbotTotal != null && { value: fmt(live.chatbotTotal), unit: "건", label: "행정챗봇 누적 질의응답" },
    live?.travelTotal != null && { value: fmt(live.travelTotal), unit: "건", label: "출장여비 누적 계산" },
  ].filter(Boolean) as { value: string; unit: string; label: string }[];

  const items = [...STATIC_STATS, ...liveItems];

  return (
    <div className="reveal">
      <dl className={`grid grid-cols-2 ${items.length > 2 ? "lg:grid-cols-4" : ""} gap-3 sm:gap-4`}>
        {items.map((s, i) => (
          // 숫자를 위에 보이도록 화면에서만 순서를 뒤집습니다 (dl 규칙상 dt가 먼저).
          <div
            key={s.label}
            className="flex flex-col-reverse items-center justify-center text-center rounded-2xl bg-white/90 backdrop-blur-sm border border-black/[0.07] shadow-[0_8px_24px_-16px_rgb(15_23_42/0.16)] px-3.5 py-5 sm:px-5 sm:py-6"
          >
            <dt className="text-xs sm:text-[13px] text-body mt-2 flex items-center justify-center gap-1.5 leading-snug">
              {i >= STATIC_STATS.length && (
                <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-[#30d158] anim-pulse" aria-hidden="true"></span>
              )}
              <span>{s.label}</span>
            </dt>
            <dd className="text-[1.7rem] sm:text-4xl font-semibold tracking-tight text-ink tabular-nums whitespace-nowrap">
              {s.value}
              <span className="text-base sm:text-xl font-medium text-body ml-0.5">{s.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
      {liveItems.length > 0 && (
        <p className="text-xs text-body/80 mt-5 text-center">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#30d158] mr-1.5 align-middle" aria-hidden="true"></span>
          실시간 지표 · AI-SEN 집계 기준, 10분 간격 갱신
        </p>
      )}
    </div>
  );
}
