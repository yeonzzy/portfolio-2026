// About 페이지 이력 데이터 (경력·학력·인턴·교육·자격·어학)
// 기간은 "YYYY.MM" 형식. 종료일이 없으면 진행 중으로 표시한다.
// 고객사명은 대외비 원칙에 따라 일반화한다(PORTFOLIO_PLAN.md 4장).

import type { BadgeVariantProps } from "@/components/ui/badge";

export type Period = { start: string; end?: string };

// 경력 태그 badge 색 — 여기 없는 태그는 기본색(TAG_DEFAULT_COLOR)
type BadgeColor = NonNullable<BadgeVariantProps["color"]>;
export const TAG_DEFAULT_COLOR: BadgeColor = "blue";
export const tagColors: Record<string, BadgeColor> = {
  반응형: "orange",
  결재: "green",
};

export type CareerProject = Period & {
  title: string;
  tags?: string[]; // 제목 오른쪽 badge로 표시하는 짧은 태그
  slug?: string; // 있으면 제목 옆 아이콘이 /projects/[slug] 상세로 연결된다
};

export type Career = Period & {
  company: string;
  projects: CareerProject[];
};

export type HistoryItem = Period & {
  title: string;
  issuer?: string; // 자격증 발급 기관 등
};

export const careers: Career[] = [
  {
    company: "(주)에이치앤웍스",
    start: "2020.11",
    projects: [
      {
        title: "출입보안 시스템 개선",
        start: "2020.12",
        end: "2021.12",
        tags: ["모바일", "반응형", "결재"],
      },
      {
        title: "사내 지출결의서 시스템 구축",
        start: "2022.01",
        end: "2022.04",
        tags: ["기획", "Design", "반응형"],
      },
      {
        title: "전자 부품 정보 시스템 구축",
        start: "2022.05",
        end: "2022.12",
        tags: ["결재"],
      },
      {
        title: "사내 주간 업무 보고서 시스템 구축",
        start: "2024.03",
        end: "2024.07",
        tags: ["기획", "Design", "반응형", "결재"],
      },
      {
        title: "글로벌 고객 안전 주행 데이터 체계 구축",
        slug: "driving-data",
        start: "2024.10",
        end: "2025.04",
        tags: ["반응형", "결재"],
      },
      {
        title: "사내 디자인 시스템 제작",
        start: "2025.09",
        end: "2025.12",
        tags: ["Figma", "JSON"],
      },
      {
        title: "2026년 사내 홈페이지 리뉴얼",
        slug: "company-homepage",
        start: "2026.01",
        end: "2026.04",
        tags: ["기획", "Design", "반응형"],
      },
      {
        title: "프로젝트 관리 시스템 구축",
        slug: "project-management",
        start: "2026.05",
        end: "2026.10",
        tags: ["반응형", "결재"],
      },
      {
        title: "사내 표준 디자인 개발 방법론 구축",
        slug: "design-system",
        start: "2026.11",
        tags: ["Design Token", "JSON"],
      },
    ],
  },
];

export const educations: HistoryItem[] = [
  { title: "남서울대학교 멀티미디어학과", start: "2014.03", end: "2019.02" },
];

export const internships: HistoryItem[] = [
  {
    title: "재단법인 한국우편사업진흥원 인턴",
    start: "2018.08",
    end: "2019.01",
  },
];

export const trainings: HistoryItem[] = [
  {
    title: "스마트기기 UI/UX 디자인 양성과정 교육 수료",
    start: "2020.03",
    end: "2020.09",
  },
];

// 자격·어학은 취득일만 있다 (start = 취득일)
export const certificates: HistoryItem[] = [
  { title: "MOS Excel", issuer: "Microsoft", start: "2014.12" },
  { title: "GTQ 1급", issuer: "한국생산성본부", start: "2015.09" },
  { title: "MOS PowerPoint", issuer: "Microsoft", start: "2016.06" },
  { title: "정보처리기사", issuer: "한국산업인력공단", start: "2019.11" },
];

/** 시작일 기준 최신순 정렬 */
export function latestFirst<T extends Period>(items: T[]): T[] {
  return [...items].sort((a, b) => b.start.localeCompare(a.start));
}

/** "2020.12 ~ 2021.12" / 진행 중이면 "2026.11 ~ 진행 중" */
export function formatPeriod(
  { start, end }: Period,
  ongoingLabel = "진행 중",
): string {
  return `${start} ~ ${end ?? ongoingLabel}`;
}
