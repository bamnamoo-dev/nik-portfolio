// 이력·자격 데이터. 이 파일만 수정하면 메인 페이지와 /profile에 함께 반영됩니다.
// 확인되지 않은 자격·수상·직함은 추가하지 마세요. 인증서 원본 이미지는 사용하지 않습니다.
export type CredentialStatus = "수상" | "취득" | "수료" | "진행 중" | "예정";

export type CredentialImageKind = "badge" | "landscape" | "portrait";

export interface Credential {
  status: CredentialStatus;
  title: string;
  issuer?: string;
  detail?: string; // 수상 부문·경쟁률 등 부가 설명
  date?: string; // 화면에 표시되는 날짜 문구
  verifyUrl?: string; // 공식 인증 확인 링크 (직접 제공한 경우에만)
  badgeImage?: string; // 배지·상장·인증서 이미지 주소 (실명·인증번호 등 개인정보 제외)
  imageAlt?: string;
  imageKind?: CredentialImageKind;
  show?: boolean; // false면 화면에서 숨김
}

export const CREDENTIALS: Credential[] = [
  {
    status: "수상",
    title: "행정안전부 공공 AI 대전환 챌린지 우수상 (서무비서 부문 전국 2위)",
    issuer: "행정안전부 · 한국지능정보사회진흥원(NIA) 원장상",
    detail: "세션 2 AI 미션 경진(서무비서) 전국 2위 · 1,035개 출품작 중 결선 23팀(45:1), 전국 교육청 유일 진출·수상 (출품작: AI-SEN 서무비서)",
    date: "2026.11.25 수상",
    badgeImage: "/images/award-ai-challenge-2026.webp",
    imageAlt: "2026년 공공 AI 대전환 챌린지 우수상 (한국지능정보사회진흥원 원장상) 수상 보드",
    imageKind: "landscape",
  },
  {
    status: "취득",
    title: "행정안전부 AI 챔피언 블루 인증",
    issuer: "행정안전부 · 한국지능정보사회진흥원(NIA)",
    // 2026.10.28 시험 → 2026.11 인증 통보, 인증서 발급
    date: "2026.10.28 인증 취득",
    badgeImage: "/images/cert-ai-champion-blue.webp",
    imageAlt: "행정안전부 AI 챔피언 블루 인증서 (개인정보 제외)",
    imageKind: "portrait",
  },
  {
    status: "취득",
    title: "Gemini 공인 교육 전문가 (Gemini Certified Educator)",
    issuer: "Google for Education",
    // 인증서 기준: 발급 2026-04-10, 만료 2029-04-10
    date: "2026.04.10 취득 · 2029.04.10까지 유효",
    // 인증 페이지는 실명이 보이므로 링크하지 않습니다. 걸려면 verifyUrl에 주소를 넣으세요.
    verifyUrl: "",
    // Google for Education 공식 배지 (Accredible에서 받은 400px 이미지)
    badgeImage: "/images/badge-gemini-educator.png",
    imageAlt: "Gemini Certified Educator 배지",
    imageKind: "badge",
  },
  {
    status: "수료",
    title: "서울특별시교육청 및 통합노조 AI 혁신가 과정 1기 (10주)",
    date: "2026.12.11 수료",
  },
  {
    // TODO: 노출 여부는 직접 정하세요. 기본은 숨김입니다.
    status: "취득",
    title: "과거 C/C++·Windows API·웹 개발 경험, 현재는 AI 바이브 코딩으로 업무 도구 제작",
    show: false,
  },
];

export const VISIBLE_CREDENTIALS = CREDENTIALS.filter((c) => c.show !== false);
