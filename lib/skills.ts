// About 페이지 스킬 목록 (분류별)
// 출처: 잡코리아 이력서·기존 포트폴리오 PDF의 스킬 항목. 없는 스킬을 더하지 않는다.
//
// 아이콘 표시 방식 (화면 컴포넌트: components/skill/)
//   logo     — 직접 그린 원본 로고. components/skill/logos/에 컴포넌트와 바탕색이 있다.
//   icon     — simple-icons(CC0) 단색 브랜드 아이콘
//   monogram — 아이콘이 없을 때 두 글자 표시 (상표 문제로 simple-icons에서 빠진 Adobe 등)
import type { SkillLogoName } from "@/components/skill/logos";
import {
  siBootstrap,
  siGit,
  siGitlab,
  siHtml5,
  siJira,
  siJquery,
  siNextdotjs,
  siNodedotjs,
  siNotion,
  siReact,
  siSpringboot,
  siTailwindcss,
  type SimpleIcon,
} from "simple-icons";

export type Skill = {
  name: string;
  logo?: SkillLogoName; // 직접 그린 원본 로고 — icon보다 우선
  icon?: SimpleIcon; // 단색 브랜드 아이콘
  iconColor?: string; // 단색 아이콘 색을 직접 지정 (없으면 배경 밝기에 따라 흰색/검정 자동)
  monogram?: { text: string; color: string; background: string }; // 아이콘이 없을 때
};

export type SkillGroup = { label: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    label: "Design",
    skills: [
      { name: "Figma", logo: "figma" },
      {
        name: "Photoshop",
        monogram: { text: "Ps", color: "#31A8FF", background: "#001E36" },
      },
      {
        name: "Illustrator",
        monogram: { text: "Ai", color: "#FF9A00", background: "#330000" },
      },
      { name: "UI/UX 디자인" },
      { name: "반응형 웹 디자인" },
      { name: "모바일 앱 디자인" },
    ],
  },
  {
    label: "Frontend",
    skills: [
      { name: "HTML", icon: siHtml5 },
      { name: "CSS", logo: "css" },
      { name: "SCSS", logo: "scss" },
      { name: "Tailwind CSS", icon: siTailwindcss }, // 사이트·사내 디자인 시스템에서 사용 (사용자 확인)
      { name: "JavaScript", logo: "javascript" },
      { name: "TypeScript", logo: "typescript" },
      { name: "React", icon: siReact, iconColor: "#FFFFFF" },
      { name: "Next.js", icon: siNextdotjs },
      { name: "Vue", logo: "vue" },
      { name: "Vuetify", logo: "vuetify" },
      { name: "jQuery", icon: siJquery },
      { name: "Bootstrap", icon: siBootstrap },
    ],
  },
  {
    label: "Backend · Platform",
    skills: [
      { name: "Node.js", icon: siNodedotjs },
      { name: "Spring Boot", icon: siSpringboot },
      { name: "Thymeleaf", logo: "thymeleaf" },
      { name: "Nexacro", logo: "nexacro" },
    ],
  },
  {
    label: "Collaboration · Tools",
    skills: [
      { name: "Git", icon: siGit },
      { name: "GitLab", icon: siGitlab },
      { name: "Jira", icon: siJira },
      { name: "Notion", icon: siNotion },
      { name: "VS Code", logo: "vscode" },
    ],
  },
];
