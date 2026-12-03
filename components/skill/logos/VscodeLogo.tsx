// VS Code 로고 (흰색 단색, 파랑 바탕) — 전달받은 이미지를 보고 다시 그린 근사치
export function VscodeLogo() {
  return (
    <svg viewBox="0 0 554 554" className="size-14">
      <path fill="#FFFFFF" d="M10 335L385 8L415 150L55 415Q30 435 12 410Q-8 375 10 335Z" />
      <path fill="#FFFFFF" d="M45 128L415 400L395 545L5 175Q-8 150 15 135Q30 118 45 128Z" />
      <path
        fill="#FFFFFF"
        d="M380 8Q400 -2 420 8L530 62Q550 72 550 95V460Q550 482 530 492L420 546Q400 556 388 545L415 400V150Z"
      />
    </svg>
  );
}
