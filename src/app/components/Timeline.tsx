import Image from "next/image";
import { VISIBLE_CREDENTIALS } from "@/data/credentials";
import StatusBadge from "./StatusBadge";
import { ChevronLink } from "./ui";

export default function Timeline() {
  return (
    <section id="credentials" className="bg-paper py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal mb-8 md:mb-10 text-center md:text-left">
          <p className="text-sm sm:text-base font-semibold text-body mb-1.5">수상 · 학습과 인증</p>
          <h2 className="text-[1.875rem] leading-[1.18] sm:text-4xl md:text-5xl font-semibold tracking-tight">수상·이력·자격</h2>
        </div>

        <ol className="grid md:grid-cols-2 gap-3.5">
          {VISIBLE_CREDENTIALS.map((c) => {
            const isAward = c.status === "수상";
            return (
              <li
                key={c.title}
                className={`reveal card-lift flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl bg-white p-5 sm:p-6 ${
                  isAward
                    ? "border border-[#bfd8ff] ring-1 ring-[#0071e3]/10"
                    : "border border-black/[0.06]"
                }`}
              >
                <div className="flex-1 min-w-0">
                  <StatusBadge status={c.status} />
                  <h3 className="text-[16px] sm:text-[17px] font-semibold tracking-tight leading-snug mt-1.5">
                    {c.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-body mt-1 leading-relaxed">
                    {[c.issuer, c.date].filter(Boolean).join(" · ")}
                  </p>
                  {c.detail && (
                    <p className="text-xs sm:text-[13px] text-body/90 mt-1.5 leading-relaxed">{c.detail}</p>
                  )}
                  {c.verifyUrl && (
                    <ChevronLink href={c.verifyUrl} external className="text-xs sm:text-sm mt-2">
                      공식 인증 확인
                    </ChevronLink>
                  )}
                </div>

                {c.badgeImage && (
                  <div className="shrink-0 flex justify-center sm:w-32 md:w-36">
                    {c.imageKind === "landscape" && (
                      <div className="w-full max-w-[200px] sm:max-w-none aspect-[3/2] rounded-xl overflow-hidden border border-black/[0.08] shadow-xs bg-white">
                        <Image
                          src={c.badgeImage}
                          alt={c.imageAlt ?? c.title}
                          width={840}
                          height={560}
                          sizes="(min-width: 768px) 144px, 200px"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    {c.imageKind === "portrait" && (
                      <div className="w-24 sm:w-[88px] aspect-[578/806] rounded-xl overflow-hidden border border-black/[0.08] shadow-xs bg-white">
                        <Image
                          src={c.badgeImage}
                          alt={c.imageAlt ?? c.title}
                          width={578}
                          height={806}
                          sizes="96px"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    {(!c.imageKind || c.imageKind === "badge") && (
                      // 원본은 바깥 여백이 넓어서, 확대 후 가장자리를 잘라 배지 그림만 크게 보이게 합니다.
                      <div className="w-24 h-24 overflow-hidden">
                        <Image
                          src={c.badgeImage}
                          alt={c.imageAlt ?? c.title}
                          width={400}
                          height={400}
                          sizes="140px"
                          className="w-full h-full scale-[1.45]"
                        />
                      </div>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
