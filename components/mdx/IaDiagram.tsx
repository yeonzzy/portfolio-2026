/*
 * 01 프로젝트 정보 구조(IA) 다이어그램 — Figma `diagram` 프레임을 참고해 HTML/CSS로 그린 것.
 * 이미지가 아니라 실제 목록(ul)이라 글자가 선명하고, 화면 크기에 맞춰 배치가 바뀐다.
 *   - md 이상: 루트 → 가로 연결선 → 4개 그룹이 나란히
 *   - md 미만: 연결선 없이 그룹을 세로로 쌓는다
 *
 * 대외비: 메뉴명은 실제 화면의 영문 메뉴를 일반 명칭으로 바꾼 것이다.
 * 시스템명·고객사명·고객사 고유 기능명·차종 코드는 넣지 않는다.
 */

type IaItem = { label: string; children?: string[] };
type IaGroup = { title: string; core?: boolean; items: IaItem[] };

const ROOT = {
  title: "차량 사고 데이터 관리 시스템",
  scope: "다국가(미국 · 한국 · 유럽) · 다국어(KOR / ENG)",
};

const GROUPS: IaGroup[] = [
  {
    title: "사고 관리",
    core: true,
    items: [
      { label: "대시보드" },
      { label: "보고 대상 사고 이력" },
      { label: "비보고 사고 이력" },
      {
        label: "사고 상세",
        children: ["요약", "위치", "차량 상태", "운전석 제어 상태", "분석", "보고서"],
      },
    ],
  },
  {
    title: "안전 성과",
    items: [{ label: "대시보드" }, { label: "정기 보고서" }],
  },
  {
    title: "차량",
    items: [{ label: "차량 목록" }],
  },
  {
    title: "관리자",
    items: [
      { label: "권한 관리", children: ["역할", "사용자", "팀"] },
      { label: "신호 관리", children: ["신호 버전", "미매칭 신호", "메시지-신호 연결"] },
      { label: "알고리즘 관리", children: ["버전", "변경 이력"] },
      { label: "차량 · 보고서 관리" },
      { label: "시스템 설정", children: ["메뉴", "코드", "메시지"] },
    ],
  },
];

// 연결선 색 (라이트/다크 모드 대응 토큰)
const LINE = "bg-constant-base-400";

export function IaDiagram() {
  const last = GROUPS.length - 1;

  return (
    <figure className="my-24 rounded-12 border border-border bg-background p-20 md:p-32">
      {/* 상단: 제목 + 범례 */}
      <div className="flex flex-wrap items-center justify-between gap-8">
        <figcaption className="font-body-md-semibold text-muted-foreground">정보 구조 (IA)</figcaption>
        <p className="flex items-center gap-6 font-body-sm-regular text-muted-foreground">
          <span aria-hidden className="size-10 rounded-2 bg-primary" />
          핵심 업무 (사고 접수 → 검토 → 보고)
        </p>
      </div>

      {/* 루트 */}
      <div className="mt-32 flex flex-col items-center">
        <div className="rounded-10 bg-foreground px-28 py-14 text-center">
          <p className="font-body-lg-bold text-background">{ROOT.title}</p>
          <p className="mt-2 font-body-sm-regular text-background/70">{ROOT.scope}</p>
        </div>
        {/* 루트 아래 세로선 (md 이상) */}
        <span aria-hidden className={`hidden h-28 w-1 md:block ${LINE}`} />
      </div>

      {/* 그룹 */}
      <ul className="mt-24 grid gap-24 md:mt-0 md:grid-cols-4 md:gap-16">
        {GROUPS.map((group, i) => (
          <li key={group.title} className="relative md:pt-28">
            {/* 가로 연결선: 첫 열은 가운데→오른쪽, 마지막 열은 왼쪽→가운데, 나머지는 전체.
                gap만큼 옆 열까지 이어지도록 좌우를 늘린다. */}
            <span
              aria-hidden
              className={`absolute top-0 hidden h-1 md:block ${LINE} ${
                i === 0 ? "left-1/2 -right-8" : i === last ? "-left-8 right-1/2" : "-left-8 -right-8"
              }`}
            />
            {/* 그룹으로 내려가는 세로선 */}
            <span aria-hidden className={`absolute left-1/2 top-0 hidden h-28 w-1 md:block ${LINE}`} />

            <p
              className={`rounded-8 px-14 py-10 font-body-md-semibold ${
                group.core ? "bg-primary text-primary-foreground" : "bg-primary-100 text-primary-700"
              }`}
            >
              {group.title}
            </p>

            <ul className={`ml-8 mt-10 space-y-8 border-l pl-12 border-constant-base-400`}>
              {group.items.map((item) => (
                <li
                  key={item.label}
                  className="rounded-8 border border-border bg-background px-12 py-8"
                >
                  <span className="font-body-md-medium text-foreground">{item.label}</span>
                  {item.children && (
                    <ul className="mt-6 flex flex-wrap gap-4">
                      {item.children.map((child) => (
                        <li
                          key={child}
                          className="rounded-4 bg-muted px-6 py-1 font-body-xs-regular text-muted-foreground"
                        >
                          {child}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </figure>
  );
}
