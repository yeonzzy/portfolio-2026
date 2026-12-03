/**
 * Tailwind 설정 — 이 사이트(포트폴리오) 전용 값만 둔다.
 *
 * 공통 테마·플러그인은 `./tailwind/preset.js`(사내 플랫폼 `@hwf-platform/config/tailwind`
 * 복사본)에 있다 — 설계 근거(색상 소유권, opacity modifier, v4 → v3 호환 등)도 그 파일 상단 주석에 있다.
 *
 * ⚠️ 사이트 전용 값은 반드시 `theme.extend` 안에 둘 것. `theme.colors`처럼 extend 밖에 쓰면
 * preset의 해당 키가 통째로 대체된다.
 *
 * ⚠️ spacing은 px 단위다: `p-16` = 16px, `gap-24` = 24px (Tailwind 기본의 4배수 스케일이 아님).
 */

import tailwindPreset from './tailwind/preset.js';

/** @type {import('tailwindcss').Config} */
export default {
  presets: [tailwindPreset],
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{md,mdx}',
    './mdx-components.tsx',
  ],
  theme: {
    extend: {},
  },
};
