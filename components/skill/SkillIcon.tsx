import type { Skill } from "@/lib/skills";
import { skillLogos, type SkillLogoEntry } from "./logos";

// 칩 왼쪽 원형 아이콘 타일.
// 우선순위: 원본 로고(logo) → 단색 브랜드 아이콘(icon) → 두 글자 표시(monogram) → 없음(null)
export function SkillIcon({ skill }: { skill: Skill }) {
  const { logo, icon, iconColor, monogram } = skill;
  const tile = "flex size-24 shrink-0 items-center justify-center rounded-full";

  if (logo) {
    const { Logo, background }: SkillLogoEntry = skillLogos[logo];
    return (
      <span
        aria-hidden
        className={`${tile} ${background ? "" : "border border-border bg-white"}`}
        style={background ? { background } : undefined}
      >
        <Logo />
      </span>
    );
  }

  if (icon) {
    return (
      <span aria-hidden className={tile} style={{ background: `#${icon.hex}` }}>
        <svg viewBox="0 0 24 24" className="size-14" fill={iconColor ?? contrastOn(icon.hex)}>
          <path d={icon.path} />
        </svg>
      </span>
    );
  }

  if (monogram) {
    return (
      <span aria-hidden className={tile} style={{ background: monogram.background }}>
        <span className="text-[10px] font-bold leading-none" style={{ color: monogram.color }}>
          {monogram.text}
        </span>
      </span>
    );
  }

  return null;
}

/** 배경 hex 위에 올릴 아이콘 색(흰색/검정)을 밝기로 고른다 */
function contrastOn(hex: string): "#FFFFFF" | "#000000" {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.4 ? "#000000" : "#FFFFFF";
}
