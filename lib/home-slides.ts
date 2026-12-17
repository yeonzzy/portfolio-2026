// 홈 첫 화면 가로 슬라이드 구성 (PORTFOLIO_PLAN.md "홈 첫 화면" 참고)
import { asset } from "./asset";
import { projects } from "./projects";

export type HomeSlide = {
  no: string; // (01) ~ (05)
  category: string; // 상단 오른쪽 분류
  title: string; // 상단 큰 제목
  href: string; // 누르면 이동할 상세 페이지
  // 패널 이미지 (public 경로). 없으면 파스텔 배경만 보인다.
  // TODO: 01~04는 Figma 재구성 화면으로 채운다. 05만 대외 공개 사이트라 실제 캡처 사용.
  image?: string;
  // 이미지가 밝아서 글자를 어두운 색으로 써야 할 때 true
  imageIsLight?: boolean;
  // 이미지 위쪽에 글자가 있어 가운데 기준으로 자르면 잘리는 경우 true (위쪽을 더 보여 준다)
  // 데스크톱 패널(HomeSlider)과 모바일 카드(HomeMobileList)가 각자 맞는 위치를 쓴다.
  imageAlignTop?: boolean;
};

const lightImageHrefs = new Set<string>(); // 밝은 이미지를 쓰는 슬라이드의 href

// 이미지 위쪽에 글자(KIM YEONJI)가 있는 슬라이드
const topAlignedImageHrefs = new Set<string>(["/about"]);
const slideImages: Record<string, string> = {
  "/projects/driving-data": "/home/slide-data.jpg", // 추상 이미지 (무료 소스, 라이선스 확인 필요)
  "/projects/project-management": "/home/slide-project.jpg", // 추상 이미지 (라이선스 확인 필요)
  "/projects/design-system": "/home/slide-design.jpg", // 추상 이미지 (3D 도형 그리드, 라이선스 확인 필요)
  "/about": "/home/slide-about.png", // 추상 이미지 (라이선스 확인 필요)
  "/projects/company-homepage": "/home/slide-company.jpg", // 추상 이미지 (라이선스 확인 필요). 실제 캡처는 상세 페이지에서 사용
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
  image: slideImages[slide.href] ? asset(slideImages[slide.href]) : undefined,
  imageIsLight: lightImageHrefs.has(slide.href),
  imageAlignTop: topAlignedImageHrefs.has(slide.href),
}));

// 처음 들어왔을 때 가운데에 세울 슬라이드 (ABOUT ME)
export const homeStartIndex = middle;
