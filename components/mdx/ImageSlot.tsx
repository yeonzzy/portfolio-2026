// 프로젝트 글 안의 이미지 자리 표시 — Figma 재구성 이미지가 나오기 전까지 레이아웃을 잡는 용도.
// 이미지가 준비되면 MDX에서 이 컴포넌트를 실제 이미지로 바꾼다.
export function ImageSlot({
  label,
  note,
  ratio = "16 / 9",
}: {
  label: string; // 무엇이 들어갈 자리인지
  note?: string; // 재구성할 때 주의할 점 등
  ratio?: string; // 가로 / 세로 비율
}) {
  return (
    <figure className="my-24">
      <div
        className="flex items-center justify-center rounded-12 border border-dashed border-border bg-muted p-24 text-center"
        style={{ aspectRatio: ratio }}
      >
        <div className="space-y-8">
          <p className="font-body-md-semibold text-muted-foreground">이미지 자리 · {label}</p>
          {note && <p className="font-body-sm-regular text-muted-foreground">{note}</p>}
        </div>
      </div>
    </figure>
  );
}
