// 대외비 안내 문구 (홈과 각 프로젝트 상단)
export function ConfidentialNotice() {
  return (
    <p className="rounded-8 border border-border bg-muted px-16 py-12 font-body-md-regular text-muted-foreground">
      본 포트폴리오의 일부 화면은 보안 정책에 따라 데이터를 가공하거나 재구성했습니다. 상세
      내용은 면접에서 설명드릴 수 있습니다.
    </p>
  );
}
