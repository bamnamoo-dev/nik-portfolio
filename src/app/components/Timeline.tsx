import Image from "next/image";
import { VISIBLE_CREDENTIALS } from "@/data/credentials";
import StatusBadge from "./StatusBadge";
import { ChevronLink, SectionHeading } from "./ui";

export default function Timeline() {
  return (
    <section id="credentials" className="bg-paper py-24 md:py-36">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeading eyebrow="수상 · 학습과 인증" title="수상·이력·자격" />

        <ol className="reveal rounded-3xl bg-white border border-black/[0.06] shadow-[0_10px_32px_-20px_rgb(15_23_42/0.12)] px-5 sm:px-6 md:px-10">
          {VISIBLE_CREDENTIALS.map((c) => (
            <li
              key={c.title}
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 md:gap-8 py-6 sm:py-7 md:py-8 border-b border-line/70 last:border-b-0"
            >
              <div className="flex-1 min-w-0">
                <StatusBadge status={c.status} />
                <h3 className="text-[17px] sm:text-lg md:text-xl font-semibold tracking-tight leading-snug mt-1.5">{c.title}</h3>
                <p className="text-[13px] sm:text-sm text-body mt-1 leading-relaxed">
                  {[c.issuer, c.date].filter(Boolean).join(" · ")}
                </p>
                {c.detail && (
                  <p className="text-[13px] sm:text-sm text-body/90 mt-1.5 leading-relaxed">{c.detail}</p>
                )}
                {c.verifyUrl && (
                  <ChevronLink href={c.verifyUrl} external className="text-sm mt-2">
                    공식 인증 확인
                  </ChevronLink>
                )}
              </div>
              {c.badgeImage && (
                <div className="shrink-0 flex justify-center sm:w-44 md:w-52">
                  {c.imageKind === "landscape" && (
                    <div className="w-full max-w-[260px] sm:max-w-none aspect-[3/2] rounded-xl overflow-hidden border border-black/[0.08] shadow-sm bg-white">
                      <Image
                        src={c.badgeImage}
                        alt={c.imageAlt ?? c.title}
                        width={840}
                        height={560}
                        sizes="(min-width: 768px) 208px, 260px"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  {c.imageKind === "portrait" && (
                    <div className="w-36 sm:w-28 md:w-32 aspect-[578/806] rounded-xl overflow-hidden border border-black/[0.08] shadow-sm bg-white">
                      <Image
                        src={c.badgeImage}
                        alt={c.imageAlt ?? c.title}
                        width={578}
                        height={806}
                        sizes="(min-width: 768px) 128px, 144px"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  {(!c.imageKind || c.imageKind === "badge") && (
                    // 원본은 바깥 여백이 넓어서, 확대 후 가장자리를 잘라 배지 그림만 크게 보이게 합니다.
                    <div className="w-28 h-28 sm:w-28 sm:h-28 md:w-36 md:h-36 sm:-my-3 md:-my-4 overflow-hidden">
                      <Image
                        src={c.badgeImage}
                        alt={c.imageAlt ?? c.title}
                        width={400}
                        height={400}
                        sizes="(min-width: 768px) 210px, 162px"
                        className="w-full h-full scale-[1.45]"
                      />
                    </div>
                  )}
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
