import { ConfidentialNotice } from "@/components/ConfidentialNotice";
import { PageContainer } from "@/components/PageContainer";
import { HomeSlider } from "@/components/home/HomeSlider";
import { homeSlides, homeStartIndex } from "@/lib/home-slides";

export default function HomePage() {
  return (
    <>
      {/* TODO: 한 줄 소개 문구 확정 */}
      <h1 className="sr-only">
        복잡한 업무 흐름을 직관적인 화면으로 설계하는 UI/UX 디자이너 김연지입니다.
      </h1>
      <HomeSlider slides={homeSlides} startIndex={homeStartIndex} />
      <PageContainer className="space-y-16">
        <p className="font-body-2xl-semibold">
          복잡한 업무 흐름을 직관적인 화면으로 설계하는 UI/UX 디자이너 김연지입니다.
        </p>
        <ConfidentialNotice />
      </PageContainer>
    </>
  );
}
