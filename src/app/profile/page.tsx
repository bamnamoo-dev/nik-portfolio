import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PrintButton from "../components/PrintButton";
import StatusBadge from "../components/StatusBadge";
import { SITE } from "@/data/site";
import { LECTURES } from "@/data/lectures";
import { EXTRA_SERVICES, FEATURED_SOLUTIONS } from "@/data/solutions";
import { VISIBLE_CREDENTIALS } from "@/data/credentials";

export const metadata: Metadata = {
  title: "프로필 | Nik · 교육행정 AI 업무혁신",
  description: "교육행정 AI 업무혁신 강의 주제, 대표 솔루션, 이력, 연락처 1페이지 프로필.",
};

const printCss = `
@page { size: A4; margin: 12mm; }
@media print {
  html, body { background: #fff !important; }
  .no-print { display: none !important; }
  .sheet { box-shadow: none !important; margin: 0 !important; width: auto !important; min-height: 0 !important; padding: 0 !important; }
  * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}
`;

const h2 = "text-[11.5pt] font-semibold tracking-tight text-[#1d1d1f] border-b border-[#d2d2d7] pb-1 mb-2";

export default function ProfilePage() {
  const name = SITE.displayName || "Nik";
  return (
    <main className="min-h-screen bg-paper py-6 px-4">
      <style>{printCss}</style>

      <div className="no-print max-w-[210mm] mx-auto mb-4 flex items-center justify-between">
        <Link href="/" className="text-sm text-accent-strong hover:underline">‹ 메인으로</Link>
        <PrintButton className="bg-accent text-white font-medium py-2 px-5 rounded-full hover:bg-[#0077ed]" />
      </div>

      <article className="sheet bg-white mx-auto shadow-sm rounded-xl sm:rounded-sm w-full max-w-[210mm] sm:min-h-[297mm] p-5 sm:p-[11mm] text-[#1d1d1f] text-[9.8pt] leading-snug">
        <header className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5 sm:gap-5 mb-5">
          <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-full overflow-hidden bg-paper shrink-0">
            <Image src="/images/brand-profile.png" alt="닉아저씨 마스코트" fill sizes="72px" className="object-cover" />
          </div>
          <div>
            <p className="text-[9pt] font-semibold text-[#6e6e73] mb-0.5">{SITE.affiliation} · {SITE.role}</p>
            <h1 className="text-[20pt] sm:text-[22pt] font-semibold tracking-tight text-[#1d1d1f] leading-none">{name}</h1>
            <p className="text-[10.5pt] font-medium text-[#1d1d1f] mt-1">{SITE.tagline}</p>
            <p className="mt-1">현직 교육행정직 실무자로 AI 업무 도구를 직접 개발·운영하고 있으며, 교육청·학교 내부 연수를 중심으로 공공·교육행정 AX 강의도 진행합니다.</p>
          </div>
        </header>

        <section className="mb-4">
          <h2 className={h2}>대표 솔루션</h2>
          <ul className="space-y-1.5">
            {FEATURED_SOLUTIONS.map((s) => (
              <li key={s.id}>
                <p>
                  <span className="font-bold">{s.name}</span> — {s.summary}{" "}
                  <span className="text-[#6e6e73]">({s.url.replace(/^https:\/\//, "")})</span>
                </p>
              </li>
            ))}
            <li>
              <p>
                <span className="font-bold">AI-SEN 포털</span> — 직접 운영 중인 업무 도구 16종{" "}
                <span className="text-[#6e6e73]">({SITE.portalUrl.replace(/^https:\/\//, "")})</span>
              </p>
            </li>
            {EXTRA_SERVICES.map((s) => (
              <li key={s.id}>
                <p>
                  <span className="font-bold">{s.name}</span> — {s.summary}{" "}
                  <span className="text-[#6e6e73]">({s.url.replace(/^https:\/\//, "")})</span>
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-1.5 text-[8.8pt] text-[#6e6e73]">{SITE.disclaimerAi}</p>
        </section>

        <section className="mb-4">
          <h2 className={h2}>수상·이력·자격</h2>
          <ul className="space-y-1.5">
            {VISIBLE_CREDENTIALS.map((c) => (
              <li key={c.title} className="flex items-start gap-2">
                <StatusBadge status={c.status} />
                <span>
                  <span className="font-bold">{c.title}</span>
                  {c.issuer && <span className="text-[#6e6e73]"> · {c.issuer}</span>}
                  {c.date && <span className="text-[#6e6e73]"> · {c.date}</span>}
                  {c.detail && <span className="block text-[9pt] text-[#6e6e73] mt-0.5">{c.detail}</span>}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-4">
          <h2 className={h2}>강의과정</h2>
          <ul className="space-y-2">
            {LECTURES.map((l) => (
              <li key={l.id}>
                <p className="font-bold">
                  [{l.level} · {l.duration} ({l.schedule})] {l.title}
                </p>
                <p className="text-[#6e6e73]">
                  {l.highlights.join(" · ")}
                </p>
                <p className="text-[#6e6e73] text-[9pt]">
                  대상: {l.audience} · 기대 결과: {l.outcome}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-4">
          <h2 className={h2}>연락처</h2>
          <p>이메일: {SITE.email}{SITE.phone ? ` · 전화: ${SITE.phone}` : ""}</p>
          <p>웹: {SITE.url.replace(/^https:\/\//, "")} · 디지털 명함: {SITE.url.replace(/^https:\/\//, "")}/card</p>
        </section>

        <footer className="mt-4 pt-2 border-t border-black/10 text-[8.5pt] text-[#6e6e73]">{SITE.disclaimerSite}</footer>
      </article>
    </main>
  );
}
