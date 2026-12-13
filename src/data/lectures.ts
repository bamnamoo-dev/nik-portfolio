import { SITE } from "./site";

export interface Lecture {
  id: "intro" | "mid" | "advanced";
  step: string;
  level: string;
  duration: string;
  schedule: string; // 공공·기업 표준 편성 형태
  tagline: string;
  title: string;
  highlights: string[];
  outcome: string;
  audience: string;
  tools: { name: string; url: string }[];
  theme: "light" | "accent" | "dark";
  badge?: string; // 있으면 카드에 표시
  weak?: boolean;
}

export const LECTURES: Lecture[] = [
  {
    id: "intro",
    step: "01",
    level: "초급과정",
    duration: "2시간",
    schedule: "전 직원 특강 · 1~2H 조율",
    tagline: "리터러시 · 입문 특강",
    title: "AI 기본개념 및 LLM 기초 사용법",
    highlights: [
      "AI 기본 개념 및 생성형 AI 핵심 이해",
      "업무에 바로 적용하는 LLM 기초 사용법",
      "실무 문서·규정 질문 프롬프트 작성 실습",
    ],
    outcome: "내 업무에 바로 쓰는 프롬프트 습득",
    audience: "AI를 처음 접하는 실무자",
    tools: [{ name: "AI-SEN 행정챗봇", url: SITE.chatbotUrl }],
    theme: "light",
  },
  {
    id: "mid",
    step: "02",
    level: "중급과정",
    duration: "4시간",
    schedule: "반일 워크숍 · 2H×2회 분할 가능",
    tagline: "실무 워크숍 · 가장 많이 찾는 과정",
    title: "AI 에이전트 활용 및 바이브코딩 기초",
    highlights: [
      "초급과정 핵심 내용 포함",
      "업무 자동화를 위한 AI 에이전트 활용",
      "직접 업무 도구를 만드는 바이브코딩 기초",
    ],
    outcome: "나만의 미니 업무 도구 프로토타입 완성",
    audience: "AI 에이전트와 업무 도구 제작을 직접 해 보고 싶은 실무자",
    tools: [{ name: "AI-SEN 포털 사례", url: SITE.portalUrl }],
    theme: "accent",
    badge: "가장 많이 찾는 과정",
  },
  {
    id: "advanced",
    step: "03",
    level: "심화과정",
    duration: "8~16시간",
    schedule: "1~2일 집중 · 2~4주 다회차 가능",
    tagline: "풀스택 제작 · 배포 완성",
    title: "바이브코딩 중급 (프론트엔드 · 백엔드 · DB · 배포)",
    highlights: [
      "중급과정 핵심 내용 포함",
      "프론트엔드 · 백엔드 · DB 연동 구현",
      "실제 웹 서비스 배포까지 전 과정 실습",
    ],
    outcome: "실제 운영 가능한 웹 업무 도구 배포",
    audience: "운영 가능한 웹 업무 도구를 직접 완성·배포하고 싶은 실무자",
    tools: [
      { name: "AI-SEN 포털", url: SITE.portalUrl },
      { name: "AI-SEN 스쿨", url: SITE.schoolUrl },
    ],
    theme: "dark",
  },
];

export const LECTURE_PROCESS = [
  {
    step: "01",
    title: "사전 협의",
    desc: "참여 대상, 수준, 기관 보안 환경과 희망 일정을 확인합니다.",
  },
  {
    step: "02",
    title: "맞춤 설계",
    desc: "기관·부서 업무 사례와 배정 시간에 맞춰 실습 내용을 조정합니다.",
  },
  {
    step: "03",
    title: "실습 중심 진행",
    desc: "이론은 간결하게, 현직 실무 사례 시연과 단계별 실습 위주로 진행합니다.",
  },
  {
    step: "04",
    title: "사후 연계 활용",
    desc: "강의 후에도 AI-SEN 도구와 가이드를 업무에 계속 활용할 수 있습니다.",
  },
] as const;

export const LECTURE_FAQS = [
  {
    q: "현직 공무원인데 타 기관이나 외부 강의도 가능한가요?",
    a: "교육청·학교 등 내부 연수 위주로 진행하고 있으며, 공직 복무 규정(외부강의 신고 등 관련 절차) 범위 내에서 지자체·공공기관·외부 특강도 사전 협의를 통해 가능합니다.",
  },
  {
    q: "코딩을 전혀 모르는 직원이나 AI 입문자도 따라올 수 있나요?",
    a: "네, 가능합니다. 현직 행정 실무자의 시선에서 어려운 개발 용어 대신 실제 공문·규정·엑셀·계약 등 익숙한 업무 흐름에 맞춰 단계별로 진행합니다.",
  },
  {
    q: "공공기관 보안 규정이나 망 분리 환경에서도 실습이 가능한가요?",
    a: "내부 비공개 문서나 개인정보는 일절 다루지 않고 비식별·가상 샘플 데이터로 실습합니다. 기관의 허용 도구와 네트워크 환경에 맞춰 사전에 실습 방식을 조율합니다.",
  },
  {
    q: "강의 시간이나 주제를 기관 상황에 맞게 조정할 수 있나요?",
    a: "가능합니다. 2시간 전 직원 특강부터 4시간 반일 실무 워크숍, 8~16시간(1~2일 집중 또는 2~4주 다회차) 심화 제작 과정까지 인원과 일정에 맞춰 유연하게 구성하며, 결재·검토용 1페이지 프로필도 바로 출력하실 수 있습니다.",
  },
] as const;
