// 글자형 로고 (JavaScript "JS", TypeScript "TS" 등). 바탕색은 레지스트리(logos/index.ts)가 칠한다.
export function LetterLogo({ text, color }: { text: string; color: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-16">
      <text
        x="12"
        y="16.5"
        textAnchor="middle"
        fontSize="12"
        fontWeight="800"
        fontFamily="Pretendard, Arial, sans-serif"
        letterSpacing="-0.5"
        fill={color}
      >
        {text}
      </text>
    </svg>
  );
}

// JavaScript (노랑 바탕 위 검정 "JS")
export function JavascriptLogo() {
  return <LetterLogo text="JS" color="#000000" />;
}

// TypeScript (하늘색 바탕 위 흰 "TS")
export function TypescriptLogo() {
  return <LetterLogo text="TS" color="#FFFFFF" />;
}
