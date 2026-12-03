// 홈 첫 화면 가로 슬라이드 구성 (PORTFOLIO_PLAN.md "홈 첫 화면" 참고)
import { projects } from "./projects";

export type HomeSlide = {
  no: string; // (01) ~ (05)
  category: string; // 상단 오른쪽 분류
  title: string; // 상단 큰 제목
  href: string; // 누르면 이동할 상세 페이지
  // TODO: 이미지 (Figma 재구성 화면). content/images 에 두고 import 해서 넣는다.
};

const pad = (n: number) => `(${String(n).padStart(2, "0")})`;

const aboutSlide = {
  category: "ABOUT ME",
  title: "ABOUT ME",
  href: "/about",
};

const projectSlides = projects.map((p) => ({
  category: p.category,
  title: p.title,
  href: `/projects/${p.slug}`,
}));

// ABOUT ME는 순서상 가운데(3번째)에 두고, 홈에 처음 들어오면 이 슬라이드에서 멈춘다.
const middle = Math.floor((projectSlides.length + 1) / 2);
const ordered = [
  ...projectSlides.slice(0, middle),
  aboutSlide,
  ...projectSlides.slice(middle),
];

export const homeSlides: HomeSlide[] = ordered.map((slide, i) => ({
  no: pad(i + 1),
  ...slide,
}));

// 처음 들어왔을 때 가운데에 세울 슬라이드 (ABOUT ME)
export const homeStartIndex = middle;
