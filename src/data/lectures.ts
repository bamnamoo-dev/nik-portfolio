import { SITE } from "./site";

export interface Lecture {
  id: "intro" | "mid" | "advanced";
  level: string;
  duration: string;
  title: string;
  highlights: string[];
  audience: string;
  tools: { name: string; url: string }[];
  badge?: string; // 있으면 카드에 약하게 표시
  weak?: boolean;
}

export const LECTURES: Lecture[] = [
  {
    id: "intro",
    level: "초급과정",
    duration: "1~2시간",
    title: "AI 기본개념 및 LLM 기초 사용법",
    highlights: [
      "AI 기본 개념 및 생성형 AI 핵심 이해",
      "업무에 바로 적용하는 LLM 기초 사용법",
      "실무 문서·규정 질문 프롬프트 작성 실습",
    ],
    audience: "AI를 처음 접하는 실무자",
    tools: [{ name: "AI-SEN 행정챗봇", url: SITE.chatbotUrl }],
  },
  {
    id: "mid",
    level: "중급과정",
    duration: "3~4시간",
    title: "AI 에이전트 활용 및 바이브코딩 기초",
    highlights: [
      "초급과정 핵심 내용 포함",
      "업무 자동화를 위한 AI 에이전트 활용",
      "직접 업무 도구를 만드는 바이브코딩 기초",
    ],
    audience: "AI 에이전트와 업무 도구 제작을 직접 해 보고 싶은 실무자",
    tools: [{ name: "AI-SEN 포털 사례", url: SITE.portalUrl }],
  },
  {
    id: "advanced",
    level: "심화과정",
    duration: "5~8시간",
    title: "바이브코딩 중급 (프론트엔드 · 백엔드 · DB · 배포)",
    highlights: [
      "중급과정 핵심 내용 포함",
      "프론트엔드 · 백엔드 · DB 연동 구현",
      "실제 웹 서비스 배포까지 전 과정 실습",
    ],
    audience: "운영 가능한 웹 업무 도구를 직접 완성·배포하고 싶은 실무자",
    tools: [
      { name: "AI-SEN 포털", url: SITE.portalUrl },
      { name: "AI-SEN 스쿨", url: SITE.schoolUrl },
    ],
  },
];
