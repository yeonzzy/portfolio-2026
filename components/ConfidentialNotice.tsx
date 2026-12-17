// 대외비 안내 문구 (홈과 각 프로젝트 상단)
// callout 컴포넌트가 사내 UI 라이브러리에 없어서, 디자인 시스템의 yellow 팔레트(100 배경 · 400 테두리 · 800 글자)로 만든다.
// 글자는 노랑 배경 위에서 읽히도록 같은 yellow 계열의 가장 진한 단계(800)를 쓴다.
export function ConfidentialNotice() {
  return (
    <div
      role="note"
      className="flex items-start gap-8 rounded-8 border border-palette-yellow-400 bg-palette-yellow-100 px-16 py-12 font-body-md-regular text-palette-yellow-800"
    >
      <svg viewBox="0 0 20 20" className="mt-2 size-16 shrink-0" fill="none" aria-hidden>
        <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 9v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="10" cy="6.2" r="0.9" fill="currentColor" />
      </svg>
      <p>본 포트폴리오는 보안 정책(대외비)에 따라 데이터를 가공 또는 재구성하였습니다.</p>
    </div>
  );
}
