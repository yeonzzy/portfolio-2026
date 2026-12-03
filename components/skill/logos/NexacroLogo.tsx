// Nexacro 로고 (빨강·흰색 4조각, 검정 바탕) — 전달받은 이미지를 보고 다시 그린 근사치.
// 원본의 회색 조각은 검정 바탕에서 보이도록 흰색으로 바꿨다.
export function NexacroLogo() {
  return (
    <svg viewBox="0 0 512 512" className="size-14">
      <polygon fill="#FFFFFF" points="0,15 232,186 180,228 0,88" />
      <polygon fill="#E10717" points="0,388 190,240 218,240 218,338 0,500" />
      <polygon fill="#E10717" points="293,175 512,5 512,118 293,292" />
      <polygon fill="#FFFFFF" points="293,292 320,272 512,418 512,505 293,338" />
    </svg>
  );
}
