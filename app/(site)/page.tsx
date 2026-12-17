import { HomeMobileList } from "@/components/home/HomeMobileList";
import { HomeSlider } from "@/components/home/HomeSlider";
import { homeSlides, homeStartIndex } from "@/lib/home-slides";

export default function HomePage() {
  return (
    <>
      {/* 화면에는 보이지 않는 페이지 제목(스크린 리더·검색용). TODO: 한 줄 소개 문구 확정 */}
      <h1 className="sr-only">
        복잡한 업무 흐름을 직관적인 화면으로 설계하는 UI/UX 디자이너 김연지입니다.
      </h1>
      {/* 데스크톱(md 이상)은 가로 원통 슬라이드, 모바일은 세로 카드 목록. 각자 CSS로 다른 쪽에서 숨는다 */}
      <HomeSlider slides={homeSlides} startIndex={homeStartIndex} />
      <HomeMobileList slides={homeSlides} />
    </>
  );
}
