# tailwind/

사내 프론트엔드 플랫폼의 공통 Tailwind preset(`packages/config/tailwind`)을 그대로 옮겨 온 폴더입니다.
(원본: `D:\project\frontend\packages\config\tailwind`, 2026-11-27 복사)

- `preset.js` — 테마(색상·spacing·타이포·radius 등)와 플러그인
- `compat.js` — v4 → v3 호환 플러그인(`data-*` 변형, `inset-ring-*` 등)
- `styles/` — 토큰(`tokens.css`)·base 레이어(`base.css`)·유틸리티 CSS

파일 안 주석에 나오는 `apps/*`, `src/index.css`, `main.ts(x)`는 원본 모노레포 기준 경로입니다.
이 프로젝트에서는 각각 `tailwind.config.js`, `app/globals.css`, `app/layout.tsx`에 해당합니다.
원본이 바뀌면 이 폴더를 통째로 다시 복사해서 맞춥니다.
