// 프로젝트 목록 (홈 슬라이드 + 상세 페이지 메타데이터의 단일 출처)
// 본문은 content/projects/[slug].mdx 에 작성한다.

export type Project = {
  slug: string;
  title: string; // "\n"으로 줄을 나눌 수 있다 (메타데이터·aria-label에서는 공백으로 바뀜)
  category: string; // 홈 슬라이드 상단 오른쪽에 표시되는 분류
  summary: string; // 한 줄 설명
  skills: string[]; // 보여줄 역량
  hideConfidentialNotice?: boolean; // 대외비 안내 문구를 숨긴다 (공개 가능한 내용만 있는 글)
};

export const projects: Project[] = [
  {
    slug: "driving-data",
    title: "자율주행 차량 사고 데이터 체계 구축",
    category: "DATA VISUALIZATION",
    summary: "복잡한 제어기 데이터의 정보구조화와 시각화",
    skills: ["정보구조", "데이터 시각화", "진단 SW"],
  },
  {
    slug: "project-management",
    title: "프로젝트 관리 시스템 구축",
    category: "WORKFLOW DESIGN",
    summary:
      "간트 · 마일스톤 · 캘린더 등 복잡한 일정 정보의 시각화와 워크플로우 설계",
    skills: ["워크플로우", "정보 시각화", "B2B"],
  },
  {
    slug: "design-system",
    title: "사내 디자인 시스템\n표준 디자인 개발 방법론",
    category: "DESIGN SYSTEM",
    summary:
      "Figma Variables → JSON 토큰 → 코드, 컴포넌트 · 가이드라인과 핸드오프 기준",
    skills: ["디자인 시스템", "핸드오프", "AI 활용"],
    hideConfidentialNotice: true,
  },
  {
    slug: "company-homepage",
    title: "회사 홈페이지 리뉴얼",
    category: "WEB DESIGN",
    summary: "TODO: 한 줄 설명 (대외 공개 사이트, 2인 작업)",
    skills: ["TODO: 보여줄 역량"],
    hideConfidentialNotice: true,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
