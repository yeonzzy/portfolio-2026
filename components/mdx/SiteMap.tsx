/*
 * 05 회사 홈페이지 리뉴얼 : 사이트맵 그림. HTML/CSS 로 그린 것.
 * 근거 : 대외 공개 사이트(https://www.hnworks.co.kr/)의 상단 메뉴와 각 페이지 하단 메뉴를 2026-12-16에 확인한 구조.
 */

const MAIN_SECTIONS = [
  "HNWorks",
  "사업분야",
  "고객사",
  "연혁",
  "채용정보",
  "소식",
];

const GNB = [
  {
    title: "회사소개",
    path: "/about",
    items: ["개요", "인사말", "비전&미션", "조직", "연혁", "CI", "사업장소개"],
  },
  {
    title: "사업분야",
    path: "/business",
    items: ["DT서비스", "IT컨설팅", "시스템통합", "IT아웃소싱"],
  },
  {
    title: "ESG",
    path: "/esg",
    items: ["ESG", "환경", "인권", "신문고"],
  },
  {
    title: "채용정보",
    path: "/career",
    items: ["채용정보", "인재상", "복리후생", "채용안내"],
  },
  {
    title: "미디어센터",
    path: "/media",
    items: ["미디어센터", "고객소통"],
  },
];

const COMMON = [
  "챗봇",
  "회사소개서 다운로드",
  "개인정보처리방침",
  "이메일무단수집거부",
];

function Line() {
  return <div className="mx-auto h-16 w-px bg-constant-base-400" aria-hidden />;
}

export function SiteMap() {
  return (
    <figure className="my-24 rounded-12 border border-border bg-muted/30 p-16 md:p-24">
      <figcaption className="mb-16 font-body-md-semibold text-constant-black">
        사이트맵
      </figcaption>

      <div className="rounded-12 border border-palette-blue-300 bg-palette-blue-100/40 p-12 text-center">
        <p className="font-body-md-semibold text-constant-black">
          메인 (root )
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {MAIN_SECTIONS.map((name) => (
            <span
              key={name}
              className="rounded-6 border border-border bg-background px-8 py-4 font-body-xs-medium text-constant-base-800"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <Line />

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-5">
        {GNB.map((menu) => (
          <div key={menu.path} className="flex flex-col gap-4">
            <div className="rounded-8 bg-primary px-8 py-8 text-center">
              <p className="font-body-sm-semibold text-constant-white">
                {menu.title}
              </p>
              <p className="font-body-xs-regular text-constant-white">
                {menu.path}
              </p>
            </div>
            {menu.items.map((item) => (
              <p
                key={item}
                className="rounded-6 border border-border bg-background px-8 py-6 text-center font-body-xs-medium text-constant-base-800"
              >
                {item}
              </p>
            ))}
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-12 border border-dashed border-constant-base-400 bg-background p-12 text-center">
        <p className="font-body-sm-semibold text-constant-black">공통 요소</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {COMMON.map((name) => (
            <span
              key={name}
              className="rounded-6 bg-constant-base-800 px-8 py-4 font-body-xs-medium text-constant-white"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </figure>
  );
}
