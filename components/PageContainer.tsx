// 일반 페이지 본문 폭·여백. 홈 슬라이드처럼 화면 전체 폭을 쓰는 영역은 이 컨테이너 밖에 둔다.
// narrow: 글 위주 페이지(About, 프로젝트 상세)용 좁은 폭
export function PageContainer({
  narrow = false,
  className = "",
  children,
}: {
  narrow?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const width = narrow ? "max-w-816" : "max-w-1024";
  return <div className={`mx-auto w-full ${width} px-24 py-48 ${className}`}>{children}</div>;
}
