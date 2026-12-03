import { siSass } from "simple-icons";

// SCSS — 분홍 바탕 위 흰 필기체. simple-icons의 Sass 아이콘은 "원 − 글자" 모양이라,
// 흰 원을 깔고 그 위에 분홍으로 칠하면 글자 부분만 흰색으로 남는다(타일 전체를 채움).
export function ScssLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-24">
      <circle cx="12" cy="12" r="11.5" fill="#FFFFFF" />
      <path fill="#CF649A" d={siSass.path} />
    </svg>
  );
}
