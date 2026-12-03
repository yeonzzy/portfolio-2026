/**
 * ============================================================================
 * Tailwind CSS v3 설정 (2026-08-13 작성 · 2026-08-14 활성화)
 * ============================================================================
 *
 * ▶ 공통 preset (2026-10-16, apps/*의 tailwind.config.js에서 옮김)
 *   모든 시스템(apps/*)이 공유하는 테마·플러그인이다. 앱은 이렇게 쓴다.
 *
 *     import tailwindPreset from '@hwf-platform/config/tailwind';
 *     export default {
 *       presets: [tailwindPreset],
 *       content: [...],                 // 앱마다 지정(preset에는 없다)
 *       theme: { extend: { ... } },     // 시스템 전용 값만 — `theme.colors` 등을
 *     };                                //  extend 밖에 쓰면 preset 값이 통째로 사라진다
 *
 *   CSS 쪽 공통 파일은 `./styles/`에 있다(tokens.css → 앱 토큰 → base.css 순서로
 *   import — 앱 `src/index.css` 참고). 여러 시스템에 필요한 값만 여기에 둔다.
 *
 * 이 프로젝트는 Tailwind v3로 동작한다. v4(CSS-first) 시절의 `@theme`/`@utility`/
 * `@custom-variant`는 전부 걷어냈고, 유틸리티 정의는 이 파일이 갖는다.
 *
 * 값의 소유권은 두 갈래로 나뉜다 — 헷갈리기 쉬우니 먼저 읽을 것:
 *
 *   · **색상**은 이 파일이 hex 리터럴로 갖는다(`theme.colors`).
 *     opacity modifier(`bg-primary/10`)가 동작하려면 hex이거나
 *     `rgb(var(--x) / <alpha-value>)` 형태여야 하기 때문이다. 아래 "색상 설계" 참고.
 *   · **그 외(타이포·radius·border-width·shadow)**는 `@hwf-platform/config/tailwind/styles/tokens/*.css`가
 *     `:root` 변수로 갖고, 이 파일은 `var(--text-14)`처럼 **참조만** 한다.
 *     Figma 매핑 파일을 단일 소스로 유지하기 위해서다.
 *
 * ---------------------------------------------------------------------------
 * 다운그레이드로 함께 바뀐 것들 (이 파일 밖)
 * ---------------------------------------------------------------------------
 * · `postcss.config.js` 신설 · `vite.config.ts`에서 `@tailwindcss/vite` 제거
 *   (+ CSS minifier를 esbuild로 지정 — 이유는 그 파일 주석 참고)
 * · `src/index.css` — `@tailwind` 3-directive, `@theme inline`/`@custom-variant`
 *   제거, `:root`/`.dark` 색 변수를 **RGB 채널 3값**으로 변경
 * · `src/app/styles/utilities/typography.css` 삭제 — `@utility` 42개는 아래
 *   텍스트 스타일 플러그인이 대신 생성한다
 * · `tailwind.compat.js` 신설 — v4에서 `tw-animate-css`가 주던 `data-*` 변형과
 *   v4 코어의 `inset-ring-*`를 이식했다
 *
 * ---------------------------------------------------------------------------
 * 검증 방법 (같은 작업을 다시 할 때 재현할 것)
 * ---------------------------------------------------------------------------
 * 다운그레이드 직전 v4 빌드의 CSS를 기준선으로 잡고 두 단계로 대조했다.
 *   1) 소스에서 쓰는 모든 클래스(변형 포함)가 v3 산출물에도 규칙으로 존재하는가
 *      → 처음 123건 누락에서 0건까지 좁혔다.
 *   2) headless Chrome으로 클래스별 computed style 비교(라이트/다크 각각)
 *      → 남은 차이는 표기/구현 방식 차이뿐이다(oklab vs rgba, box-shadow 슬롯
 *        개수, v4의 translate/rotate/scale 개별 속성 vs v3의 transform 등).
 * **v3는 인식하지 못하는 클래스를 에러 없이 버린다** — 빌드 성공만으로는 아무것도
 * 보장되지 않으므로, 이 종류의 작업에는 반드시 산출물 대조가 필요하다.
 *
 * ---------------------------------------------------------------------------
 * 색상 설계 — 왜 primitive는 hex이고 semantic만 CSS 변수인가
 * ---------------------------------------------------------------------------
 * v3에서 `bg-primary/10` 같은 **opacity modifier**가 동작하려면 색상 정의에
 * `<alpha-value>` 플레이스홀더가 있어야 한다. 없으면 Tailwind가 opacity를 **조용히
 * 무시**한다(에러도 경고도 없다 — 현재 `ring-ring/50`이 45곳에 쓰이고 있어 전부
 * 불투명해진다).
 *
 * 그래서 두 갈래로 나눴다:
 *
 *   (a) Mode-aware / semantic 토큰 → `rgb(var(--x) / <alpha-value>)`
 *       라이트/다크에서 값이 뒤바뀌어야 하므로 CSS 변수가 필수다. 그래서
 *       index.css 쪽 변수를 **채널 3값**(`9 123 237`)으로 정의한다.
 *
 *   (b) Primitive 토큰(brand-primary-*, palette-*, constant-*-light/dark)
 *       → **hex 리터럴 그대로**. 모드와 무관한 고정값이라 CSS 변수가 필요 없고,
 *       v3는 hex에 대해 opacity modifier를 네이티브로 처리한다. 채널값으로 바꿀
 *       이유가 없으므로 160개를 그대로 옮겼다 — 변환 대상을 (a)로만 좁혀서
 *       실수 여지를 줄이는 것이 이 분리의 목적이다.
 *
 *       ⚠️ 그 대가로 색 primitive는 **여기와 `tokens/colors.css` 두 곳**에 있다
 *       (colors.css 쪽은 그라디언트와 스크롤바가 `var(--color-*)`로 참조한다).
 *       또 (a)가 참조하는 46개는 `index.css`의 `--rgb-*` 채널 미러로도 존재한다.
 *       **색 값을 고칠 때는 세 곳을 함께 고칠 것.**
 *
 * `constant-alpha-*`는 이미 알파가 포함된 색(`#ffffff1a`)이라 `<alpha-value>`를
 * 붙이지 않고 `var()`를 그대로 노출한다. 여기에 opacity modifier를 쓰지 말 것.
 *
 * ---------------------------------------------------------------------------
 * 토큰 이름은 Figma Variables 계층을 1:1로 따른다 — 이름을 바꾸거나 계층을
 * 평탄화하지 말 것(루트 CLAUDE.md의 "토큰 네이밍 컨벤션" 참고).
 * ============================================================================
 */

import plugin from 'tailwindcss/plugin';
import tailwindcssAnimate from 'tailwindcss-animate';
import containerQueries from '@tailwindcss/container-queries';
import v4Compat from './compat.js';

/*
 * spacing — v4의 `--spacing: 1px` 기준값 재정의에 대응하는 v3 표현.
 *
 * v4는 모든 숫자 유틸리티를 `calc(var(--spacing) * n)`으로 유도하므로 기준값
 * 한 줄만 바꾸면 됐지만, v3에는 그런 기준 배수가 없어 **스케일을 열거해야 한다.**
 * 0~2000을 프로그래매틱으로 생성해 `p-16` = 16px, `gap-34` = 34px, `w-331` = 331px가
 * v4와 동일하게 나오도록 맞춘다(JIT라 실제로 쓰인 값만 CSS로 출력되므로 번들에는
 * 영향 없음).
 *
 * 실제 소스에서 쓰이는 최댓값은 1800(`max-w-1800`)이며, 여유를 두어 2000까지 만든다.
 * padding/margin/gap에 쓸 수 있는 값은 Figma spacing 스케일로 제한된다는 규칙은
 * 그대로다(루트 CLAUDE.md 참고) — 여기서 생성한다고 아무 숫자나 써도 된다는 뜻이 아니다.
 */
const spacing = {
  px: '1px',
  ...Object.fromEntries(Array.from({ length: 2001 }, (_, i) => [String(i), `${i}px`])),
  /*
   * 0.5 단위 — v4는 `calc(var(--spacing) * 5.5)`로 소수를 그냥 받아줬다. v3는
   * 열거된 키만 인식하므로 실제 쓰이는 범위(`gap-0.5`, `size-5.5`/`7.5`/`9.5` 등
   * shared/components의 아이콘·간격 미세조정)를 덮도록 0~100까지 만든다.
   */
  ...Object.fromEntries(Array.from({ length: 101 }, (_, i) => [`${i}.5`, `${i + 0.5}px`])),
};

/*
 * 텍스트 스타일 스펙 — Figma Text Styles(`font/body/{size}/{weight}`, `font/heading/{n}`).
 *
 * v4에서는 `utilities/typography.css`의 `@utility` 42개가 이 역할을 했다. v3에는
 * `@utility`가 없으므로 플러그인의 `addUtilities`로 동일한 클래스를 생성한다.
 *
 * 값을 42번 나열하는 대신 스펙 테이블에서 생성한다 — 원본이 규칙적인 격자(사이즈 ×
 * 굵기 4종)라 손으로 펼쳐 쓰면 오타 지점만 42배로 늘어난다.
 *
 * 접두어가 `text-`가 아니라 `font-`인 이유(tailwind-merge가 `text-*`를 색상으로
 * 오인해 클래스를 조용히 드롭하는 문제)는 루트 CLAUDE.md의 "텍스트 스타일 규칙" 참고.
 * **v3로 옮긴다고 이 이름을 바꾸지 말 것** — tailwind-merge의 동작은 그대로다.
 */
const BODY_TEXT_STYLES = {
  // [font-size 토큰(px), line-height 토큰(px), letter-spacing 토큰명]
  xs: [11, 17, 'tracking-0'],
  sm: [12, 18, 'tracking-n32'],
  md: [14, 21, 'tracking-n32'],
  lg: [16, 24, 'tracking-n32'],
  xl: [18, 27, 'tracking-n32'],
  '2xl': [20, 30, 'tracking-n32'],
  '3xl': [22, 33, 'tracking-n32'],
  '4xl': [24, 36, 'tracking-n32'],
  '5xl': [26, 39, 'tracking-n32'],
};

const TEXT_WEIGHT_KEYS = ['regular', 'medium', 'semibold', 'bold'];

// heading/1..6 — 전부 bold, tracking/n48 고정. [font-size 토큰, line-height 토큰]
const HEADING_TEXT_STYLES = {
  1: [38, 57],
  2: [36, 54],
  3: [34, 51],
  4: [32, 48],
  5: [30, 45],
  6: [28, 42],
};

/*
 * 값은 전부 `@hwf-platform/config/tailwind/styles/tokens/*.css`의 CSS 변수를 참조한다 — 색상과 달리
 * 타이포/radius/border-width에는 opacity modifier 문제가 없어 config가 값을
 * 복제할 이유가 없다. 토큰 파일이 Figma 매핑의 단일 소스로 남고, 컴파일된 CSS도
 * v4가 내던 것과 동일한 형태(`font-size:var(--text-14)`)가 된다.
 */
const cssVar = (name) => `var(--${name})`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // v4의 `@custom-variant dark (&:is(.dark *))` 대응
  // `content`는 두지 않는다 — 앱 config의 값이 preset 값을 대체하므로 앱마다 지정한다.
  theme: {
    spacing,

    colors: {
      // ---------------------------------------------------------------------
      // Tailwind 기본 팔레트를 상속하지 않는다 — `theme.extend`가 아니라
      // `theme.colors`로 **덮어쓴다.** 이 프로젝트는 `bg-blue-500` 같은 기본
      // 팔레트 사용을 금지하고 있으므로(루트 CLAUDE.md "금지 사항"), 아예 존재하지
      // 않게 만들어 실수를 빌드 단계에서 드러낸다.
      // ---------------------------------------------------------------------
      transparent: 'transparent',
      current: 'currentColor',
      inherit: 'inherit',

      /*
       * constant/black, constant/white (raw) — 모드 무관 고정 리터럴.
       * 파란 버튼 위의 흰 텍스트처럼 **항상** 흰색/검정이어야 하는 곳에 쓴다.
       * 아래 `constant-black`/`constant-white`(모드 인식)와 혼동하지 말 것.
       */
      black: '#212121',
      white: '#ffffff',

      // ===== (b) Primitive — 모드 무관 고정 hex. opacity modifier 네이티브 동작 =====

      // brand/primary
      'brand-primary': {
        100: '#e7f2fd',
        200: '#cfe5fc',
        300: '#9eccfa',
        400: '#4fa3f8',
        500: '#097bed',
        600: '#0766c5',
        700: '#08529b',
        800: '#08335e',
        900: '#061f37',
      },

      /*
       * brand/primary/dark — Light 스케일의 단순 반전이 아니다. 밝기가 반대
       * 방향으로 진행한다("옅은 배경" 역할은 Dark에서 어두운 틴트가, "강한
       * 텍스트/강조" 역할은 밝은 틴트가 필요하기 때문). /500만 Light와 동일한데,
       * 이 선명한 액센트는 밝은/어두운 표면 모두에서 잘 읽혀 분기하지 않았다.
       */
      'brand-primary-dark': {
        100: '#12293f',
        200: '#183d62',
        300: '#1d5287',
        400: '#1f66ad',
        500: '#097bed',
        600: '#4994df',
        700: '#78ade2',
        800: '#adcceb',
        900: '#dfebf6',
      },

      // constant/base/{scale}/{light,dark} — 모드 고정 이스케이프 해치.
      // 평소에는 아래 모드 인식 `constant-base-*`를 쓴다.
      'constant-base-100-light': '#f6f7f8',
      'constant-base-200-light': '#f2f3f5',
      'constant-base-300-light': '#e6e9ef',
      'constant-base-400-light': '#cfd3dd',
      'constant-base-500-light': '#b7becd',
      'constant-base-600-light': '#9ca3af',
      'constant-base-700-light': '#949daf',
      'constant-base-800-light': '#6b768c',
      'constant-base-900-light': '#1f2023',
      'constant-base-100-dark': '#2e3542',
      'constant-base-200-dark': '#3c4453',
      'constant-base-300-dark': '#4e576a',
      'constant-base-400-dark': '#667085',
      'constant-base-500-dark': '#8790a1',
      'constant-base-600-dark': '#a4aab7',
      'constant-base-700-dark': '#c1c5cd',
      'constant-base-800-dark': '#dee0e3',
      'constant-base-900-dark': '#f2f2f3',

      'constant-black-light': '#212121',
      'constant-black-dark': '#ffffff',
      'constant-white-light': '#ffffff',
      'constant-white-dark': '#212121',

      // constant/alpha/{light,dark} — 이미 알파가 포함된 색. opacity modifier 금지.
      'constant-alpha-100-light': '#ffffff1a',
      'constant-alpha-200-light': '#ffffff33',
      'constant-alpha-300-light': '#ffffff4d',
      'constant-alpha-400-light': '#ffffff66',
      'constant-alpha-500-light': '#ffffff80',
      'constant-alpha-600-light': '#ffffff99',
      'constant-alpha-700-light': '#ffffffb2',
      'constant-alpha-800-light': '#ffffffcc',
      'constant-alpha-900-light': '#ffffffe5',
      'constant-alpha-dark-100': '#0000001a',
      'constant-alpha-dark-200': '#00000033',
      'constant-alpha-dark-300': '#0000004d',
      'constant-alpha-dark-400': '#00000066',
      'constant-alpha-dark-500': '#00000080',
      'constant-alpha-dark-600': '#00000099',
      'constant-alpha-dark-700': '#000000b2',
      'constant-alpha-dark-800': '#000000cc',
      'constant-alpha-dark-900': '#000000e5',

      // palette/* — 10종 × 9단계
      'palette-blue': {
        100: '#cfe2ff',
        200: '#9ec5fe',
        300: '#6ea8fe',
        400: '#3d8bfd',
        500: '#0d6efd',
        600: '#0a58ca',
        700: '#084298',
        800: '#052c65',
        900: '#031633',
      },
      'palette-cyan': {
        100: '#cff4fc',
        200: '#9eeaf9',
        300: '#6edff6',
        400: '#3dd5f3',
        500: '#0dcaf0',
        600: '#0aa2c0',
        700: '#087990',
        800: '#055160',
        900: '#032830',
      },
      'palette-gray': {
        100: '#f9f9f9',
        200: '#f2f2f2',
        300: '#e6e6e6',
        400: '#a6a6a6',
        500: '#6b6b6b',
        600: '#3b3b3b',
        700: '#303030',
        800: '#262626',
        900: '#000000',
      },
      'palette-green': {
        100: '#dbefdc',
        200: '#b7dfb9',
        300: '#94cf96',
        400: '#70bf73',
        500: '#4caf50',
        600: '#3d8c40',
        700: '#2e6930',
        800: '#1e4620',
        900: '#0f2310',
      },
      'palette-indigo': {
        100: '#e7e3ff',
        200: '#efc7fe',
        300: '#b6aafe',
        400: '#9e8efd',
        500: '#8672fd',
        600: '#6b5bca',
        700: '#504498',
        800: '#362e65',
        900: '#1b1733',
      },
      'palette-orange': {
        100: '#fee8cc',
        200: '#fdd199',
        300: '#fdba66',
        400: '#fca333',
        500: '#fb8c00',
        600: '#c97000',
        700: '#975400',
        800: '#643800',
        900: '#321c00',
      },
      'palette-pink': {
        100: '#f7d6e6',
        200: '#efadce',
        300: '#e685b5',
        400: '#de5c9d',
        500: '#d63384',
        600: '#ab296a',
        700: '#801f4f',
        800: '#561435',
        900: '#2b0a1a',
      },
      'palette-purple': {
        100: '#e2d9f3',
        200: '#c5b3e6',
        300: '#a98eda',
        400: '#8c68cd',
        500: '#6f42c1',
        600: '#59359a',
        700: '#432874',
        800: '#2d1a4f',
        900: '#160d27',
      },
      'palette-red': {
        100: '#ffdcdc',
        200: '#ffbaba',
        300: '#ff9797',
        400: '#ff7575',
        500: '#ff5252',
        600: '#cc4242',
        700: '#993131',
        800: '#662121',
        900: '#331010',
      },
      'palette-teal': {
        100: '#d2f4ea',
        200: '#a6e9d5',
        300: '#79dfc1',
        400: '#4dd4ac',
        500: '#20c997',
        600: '#1aa179',
        700: '#13795b',
        800: '#0d503c',
        900: '#06281e',
      },
      'palette-yellow': {
        100: '#fff3cd',
        200: '#ffe69c',
        300: '#ffda6a',
        400: '#ffcd39',
        500: '#ffc107',
        600: '#cc9a06',
        700: '#997404',
        800: '#664d03',
        900: '#332701',
      },

      // ===== (a) Mode-aware — Figma "Mode (HNW)" collection =====
      // 라이트/다크에서 값이 뒤바뀐다. index.css의 CSS 변수를 **채널 3값**으로
      // 정의해야 아래 <alpha-value>가 동작한다(파일 상단 "색상 설계" 참고).
      'constant-base': {
        100: 'rgb(var(--constant-base-100) / <alpha-value>)',
        200: 'rgb(var(--constant-base-200) / <alpha-value>)',
        300: 'rgb(var(--constant-base-300) / <alpha-value>)',
        400: 'rgb(var(--constant-base-400) / <alpha-value>)',
        500: 'rgb(var(--constant-base-500) / <alpha-value>)',
        600: 'rgb(var(--constant-base-600) / <alpha-value>)',
        700: 'rgb(var(--constant-base-700) / <alpha-value>)',
        800: 'rgb(var(--constant-base-800) / <alpha-value>)',
        900: 'rgb(var(--constant-base-900) / <alpha-value>)',
      },
      'constant-black': 'rgb(var(--constant-black) / <alpha-value>)',
      'constant-white': 'rgb(var(--constant-white) / <alpha-value>)',

      // constant/alpha (모드 인식) — 알파 내장이라 <alpha-value>를 붙이지 않는다.
      'constant-alpha': {
        100: 'var(--constant-alpha-100)',
        200: 'var(--constant-alpha-200)',
        300: 'var(--constant-alpha-300)',
        400: 'var(--constant-alpha-400)',
        500: 'var(--constant-alpha-500)',
        600: 'var(--constant-alpha-600)',
        700: 'var(--constant-alpha-700)',
        800: 'var(--constant-alpha-800)',
        900: 'var(--constant-alpha-900)',
      },

      'menu-hover': 'rgb(var(--menu-hover) / <alpha-value>)',
      'menu-font': 'rgb(var(--menu-font) / <alpha-value>)',

      // ===== (a) Semantic — shadcn 컴포넌트가 소비하는 계층 =====
      /*
       * `primary`는 DEFAULT(= `bg-primary`)와 100~900 스케일을 함께 갖는다.
       * v4에서 `--color-primary`(semantic)와 `--color-primary-{n}`(Mode (HNW))이
       * 공존하던 구조를 v3의 DEFAULT 키로 재현한 것이다 — 둘을 별도 키로 쪼개면
       * `bg-primary`와 `bg-primary-100`이 서로 다른 네임스페이스가 되어버린다.
       */
      primary: {
        DEFAULT: 'rgb(var(--primary) / <alpha-value>)',
        foreground: 'rgb(var(--primary-foreground) / <alpha-value>)',
        100: 'rgb(var(--primary-100) / <alpha-value>)',
        200: 'rgb(var(--primary-200) / <alpha-value>)',
        300: 'rgb(var(--primary-300) / <alpha-value>)',
        400: 'rgb(var(--primary-400) / <alpha-value>)',
        500: 'rgb(var(--primary-500) / <alpha-value>)',
        600: 'rgb(var(--primary-600) / <alpha-value>)',
        700: 'rgb(var(--primary-700) / <alpha-value>)',
        800: 'rgb(var(--primary-800) / <alpha-value>)',
        900: 'rgb(var(--primary-900) / <alpha-value>)',
      },
      background: 'rgb(var(--background) / <alpha-value>)',
      foreground: 'rgb(var(--foreground) / <alpha-value>)',
      card: {
        DEFAULT: 'rgb(var(--card) / <alpha-value>)',
        foreground: 'rgb(var(--card-foreground) / <alpha-value>)',
      },
      popover: {
        DEFAULT: 'rgb(var(--popover) / <alpha-value>)',
        foreground: 'rgb(var(--popover-foreground) / <alpha-value>)',
      },
      secondary: {
        DEFAULT: 'rgb(var(--secondary) / <alpha-value>)',
        foreground: 'rgb(var(--secondary-foreground) / <alpha-value>)',
      },
      muted: {
        DEFAULT: 'rgb(var(--muted) / <alpha-value>)',
        foreground: 'rgb(var(--muted-foreground) / <alpha-value>)',
      },
      accent: {
        DEFAULT: 'rgb(var(--accent) / <alpha-value>)',
        foreground: 'rgb(var(--accent-foreground) / <alpha-value>)',
      },
      destructive: 'rgb(var(--destructive) / <alpha-value>)',
      border: 'rgb(var(--border) / <alpha-value>)',
      input: 'rgb(var(--input) / <alpha-value>)',
      ring: 'rgb(var(--ring) / <alpha-value>)',
      chart: {
        1: 'rgb(var(--chart-1) / <alpha-value>)',
        2: 'rgb(var(--chart-2) / <alpha-value>)',
        3: 'rgb(var(--chart-3) / <alpha-value>)',
        4: 'rgb(var(--chart-4) / <alpha-value>)',
        5: 'rgb(var(--chart-5) / <alpha-value>)',
      },
      sidebar: {
        DEFAULT: 'rgb(var(--sidebar) / <alpha-value>)',
        foreground: 'rgb(var(--sidebar-foreground) / <alpha-value>)',
        primary: 'rgb(var(--sidebar-primary) / <alpha-value>)',
        'primary-foreground': 'rgb(var(--sidebar-primary-foreground) / <alpha-value>)',
        accent: 'rgb(var(--sidebar-accent) / <alpha-value>)',
        'accent-foreground': 'rgb(var(--sidebar-accent-foreground) / <alpha-value>)',
        border: 'rgb(var(--sidebar-border) / <alpha-value>)',
        ring: 'rgb(var(--sidebar-ring) / <alpha-value>)',
      },
    },

    /*
     * -----------------------------------------------------------------------
     * 아래 스케일은 `theme`이 아니라 `theme.extend`에 둔다 — 색상과 반대다.
     * -----------------------------------------------------------------------
     * `colors`는 Tailwind 기본 팔레트를 **덮어써서** `bg-blue-500` 사용을 빌드
     * 단계에서 드러내는 것이 목적이었다(위 `colors` 주석). 반면 타이포/radius는
     * v4에서도 Figma 토큰과 Tailwind 기본값이 **공존**했고, 실제로 shadcn 유래
     * 컴포넌트가 `text-sm`(label/progress/field), `leading-none`, `leading-snug`,
     * `font-normal`, `rounded`를 쓰고 있다. 여기서 덮어쓰면 그 클래스들이 에러
     * 없이 사라지므로, 다운그레이드로 인한 시각 변화를 만들지 않기 위해 기본값을
     * 남기고 Figma 토큰을 얹는다.
     *
     * 키 충돌은 없다: fontSize는 숫자(11~38) vs 기본값 xs~9xl, lineHeight는
     * 17~57 vs 기본값 3~10, letterSpacing은 0/n32/n48 vs tighter~widest.
     * fontWeight의 medium/semibold/bold는 기본값과 이름도 값도 같고, `regular`만
     * 새로 추가된다(기본값 쪽 같은 굵기의 이름은 `normal`).
     */
    extend: {
      /*
       * fontSize — Figma font-size는 px 원시값이지만 토큰 **이름**은 px를 유지하고
       * 값만 rem으로 바꾼다(`--text-20: 1.25rem` → `text-20`). 루트 CLAUDE.md의
       * "px→rem 변환" 규칙 그대로다.
       *
       * 값을 문자열 하나로만 주면 v3는 font-size만 설정하고 line-height는 건드리지
       * 않는다 — 의도한 동작이다. 행간은 아래 `lineHeight`나 `font-*` 텍스트 스타일이
       * 담당한다.
       */
      fontSize: Object.fromEntries(
        [11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38].map((px) => [
          String(px),
          cssVar(`text-${px}`),
        ]),
      ),

      lineHeight: Object.fromEntries(
        [17, 18, 21, 24, 27, 30, 33, 36, 39, 42, 45, 48, 51, 54, 57].map((px) => [
          String(px),
          cssVar(`leading-${px}`),
        ]),
      ),

      letterSpacing: {
        0: cssVar('tracking-0'),
        n32: cssVar('tracking-n32'),
        n48: cssVar('tracking-n48'),
      },

      fontWeight: Object.fromEntries(
        TEXT_WEIGHT_KEYS.map((key) => [key, cssVar(`font-weight-${key}`)]),
      ),

      borderRadius: {
        none: '0px',
        full: '9999px', // Figma의 border/radius/999는 토큰화하지 않고 rounded-full 사용
        2: cssVar('radius-2'),
        4: cssVar('radius-4'),
        5: cssVar('radius-5'),
        6: cssVar('radius-6'),
        8: cssVar('radius-8'),
        10: cssVar('radius-10'),
        12: cssVar('radius-12'),
        16: cssVar('radius-16'),
        20: cssVar('radius-20'),
        30: cssVar('radius-30'),
        50: cssVar('radius-50'),
        // shadcn primitive가 쓰는 T-shirt 스케일 (index.css의 --radius = 0.625rem 기준)
        sm: 'calc(var(--radius) * 0.6)',
        md: 'calc(var(--radius) * 0.8)',
        lg: 'var(--radius)',
        xl: 'calc(var(--radius) * 1.4)',
        '2xl': 'calc(var(--radius) * 1.8)',
        '3xl': 'calc(var(--radius) * 2.2)',
        '4xl': 'calc(var(--radius) * 2.6)',
      },

      /*
       * v3 기본 스케일에 없어서 다운그레이드 후 사라졌던 값들. 전부 소스에서 실제로
       * 쓰이며, v4에서는 기본 제공되던 것이다.
       * - ring-3: focus-visible 링(28개 파일). v3 기본은 0/1/2/4/8뿐이다.
       * - flex-2 / order-0 / z-5: v3 기본 스케일에 해당 키가 없다.
       */
      ringWidth: { 3: '3px' },

      /*
       * ⚠️ `ringColor`는 일부러 건드리지 않는다. v3의 기본 ring 색은 파랑 계열이고
       * v4는 `currentColor`였지만, 이 프로젝트는 `ring-{너비}`를 **항상 `ring-{색}`과
       * 함께** 쓰고 있어(색 없이 너비만 쓰는 곳 0건) 기본값에 도달하지 않는다.
       * 참고로 `ringColor.DEFAULT`를 `currentColor`로 바꾸면 오히려 나빠진다 —
       * v3가 기본 ring opacity를 곱하지 못해 하드코딩된 폴백 색으로 떨어진다.
       *
       * v4의 `transition-colors`는 `outline-color`도 포함했다. v3 기본 목록에는
       * 없어서 포커스 아웃라인 색 전환만 즉시 튀는 차이가 생기므로 다시 넣는다.
       */
      transitionProperty: {
        colors:
          'color, background-color, border-color, outline-color, text-decoration-color, fill, stroke',
      },
      flex: { 2: '2' }, // v4의 `flex-2`는 `flex:2` 그대로였다(`2 2 0%` 아님)
      order: { 0: '0' },
      zIndex: { 5: '5' },

      fontFamily: {
        // index.css `@layer base`의 html에 font-sans가 걸려 있어 전역 기본이 된다.
        // 값은 tokens/typography.css의 `--font-pretendard` 하나를 공유한다.
        sans: cssVar('font-pretendard'),
        pretendard: cssVar('font-pretendard'),
        heading: cssVar('font-pretendard'),
      },

      /*
       * v3는 이 네 가지 스케일에 `theme.spacing`을 **자동 상속하지 않는다**
       * (width/height/padding/margin/gap과 다른 지점이다). 지정하지 않으면
       * `max-w-1800`(PageContainer), `min-w-0`, `min-h-0`(AppLayout) 등이 통째로
       * 깨지므로 명시적으로 spacing을 펼친다.
       */
      maxWidth: ({ theme }) => ({ ...theme('spacing') }),
      minWidth: ({ theme }) => ({ ...theme('spacing') }),
      maxHeight: ({ theme }) => ({ ...theme('spacing') }),
      minHeight: ({ theme }) => ({ ...theme('spacing') }),

      borderWidth: {
        // Figma border/width 스케일. `border`(접미어 없음)는 v3 기본 DEFAULT가 1px로
        // 담당하지만, `border-b-1`처럼 **숫자를 명시하는 형태**도 소스에 있어서
        // (widgets/header/ui/Header.tsx) 1도 키로 둔다.
        1: cssVar('border-width-1'),
        2: cssVar('border-width-2'),
        3: cssVar('border-width-3'),
      },

      // Figma effect style. 값(오프셋/블러/색)은 tokens/variables.css가 갖는다.
      boxShadow: {
        card: cssVar('shadow-card'),
        'card-sm': cssVar('shadow-card-sm'),
        gantt: cssVar('shadow-gantt'),
      },

      backgroundImage: {
        /*
         * Figma named gradient(Paint style). v4에서는 `--gradient-*`가 Tailwind
         * theme namespace가 아니라 유틸리티가 생성되지 않았고, 소비처가 JSON/TSX의
         * **문자열**(`"var(--gradient-theme-default)"`)이라 CSS 변수로만 존재했다.
         * v3에서도 그 소비 방식은 그대로 두면 되므로 여기서는 클래스로도 쓸 수
         * 있게 별칭만 열어둔다 — 기존 문자열 참조를 바꿀 필요는 없다.
         *
         * ⚠️ 이름의 `default`는 Figma 쪽 오타("defult")를 바로잡은 것이다.
         * 되돌리지 말 것(2026-08-11 요청).
         */
        'theme-default': 'var(--gradient-theme-default)',
        space: 'var(--gradient-space)',
        spring: 'var(--gradient-spring)',
        summer: 'var(--gradient-summer)',
        autumn: 'var(--gradient-autumn)',
        winter: 'var(--gradient-winter)',
        christmas: 'var(--gradient-christmas)',
        halloween: 'var(--gradient-halloween)',
        ocean: 'var(--gradient-ocean)',
      },

      // utilities/animations.css의 @theme --animate-* + @keyframes 이관.
      // prefers-reduced-motion 무력화 블록은 CSS에 그대로 남겨둘 것.
      keyframes: {
        sparkle: {
          '0%, 100%': { transform: 'scale(1) rotate(0deg)', opacity: '1' },
          '50%': { transform: 'scale(1.15) rotate(8deg)', opacity: '0.75' },
        },
        'gradient-shift': {
          '0%': { backgroundPosition: '0% 0%, 0% 50%' },
          '100%': { backgroundPosition: '0% 0%, 100% 50%' },
        },
        /*
         * `border-orbit` — 테두리 선을 따라 시계방향으로 한 바퀴 도는 흰 빛
         * (GlobalSearch의 gradient 변형이 `::before` 점 하나에 건다).
         * `offset-distance`만 0 -> 100%로 옮기고 궤도(`offset-path`)는 그 컴포넌트가
         * 자기 모서리 반경에 맞춰 정한다. **각도(conic-gradient)로 돌리지 않는 이유**:
         * 검색창처럼 납작하고 넓은 상자에서는 같은 각속도가 가운데에서는 몇 px,
         * 모서리 근처에서는 수백 px으로 번역돼 "가운데서 멈칫하다 튀는" 모션이 된다.
         * `offset-distance`는 둘레 길이 기준이라 어느 변에서나 속도가 같다(실측).
         */
        'border-orbit': {
          '0%': { offsetDistance: '0%' },
          '100%': { offsetDistance: '100%' },
        },
        'gradient-wave': {
          '0%': { backgroundPosition: '0% 0%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 100%' },
        },
        shake: {
          '25%': { transform: 'translateX(-3px)' },
          '75%': { transform: 'translateX(3px)' },
        },

        /*
         * `reaction-pop` — 반응 칩을 누를 때 **이모지만** 톡 튀는 스케일 펄스
         * (`shared/components/reaction.tsx`). 칩 전체가 아니라 이모지 span 하나에
         * 걸리므로 알약 크기는 그대로다 — 옆 카운트도 밀리지 않는다.
         */
        'reaction-pop': {
          '0%': { transform: 'scale(1)' },
          '45%': { transform: 'scale(1.35)' },
          '100%': { transform: 'scale(1)' },
        },

        /*
         * `reaction-float-*` — 반응을 **켤 때** 이모지 사본 3개가 위로 떠오르며
         * 사라지는 연출(`shared/components/reaction.tsx`, 2026-08-28 요청).
         *
         * 셋을 따로 두는 이유는 좌/중/우로 흩어지는 궤적이 서로 달라야 하기
         * 때문이다 — 하나를 재사용하면 세 개가 겹쳐 한 개처럼 보인다.
         *
         * `translate(-50%,-50%)`를 앞에 고정으로 두고 이동은 **px로 뒤에 이어
         * 붙인다.** %만 쓰면 이동량이 이모지 글자 크기에 딸려가 폰트가 바뀌면
         * 궤적이 같이 흔들린다.
         */
        'reaction-float-left': {
          '0%': { opacity: '0', transform: 'translate(-50%,-50%) translate(0,0) scale(0.6)' },
          '25%': {
            opacity: '1',
            transform: 'translate(-50%,-50%) translate(-6px,-16px) scale(1.15)',
          },
          '100%': {
            opacity: '0',
            transform: 'translate(-50%,-50%) translate(-18px,-52px) scale(0.75)',
          },
        },
        'reaction-float-center': {
          '0%': { opacity: '0', transform: 'translate(-50%,-50%) translate(0,0) scale(0.6)' },
          '25%': {
            opacity: '1',
            transform: 'translate(-50%,-50%) translate(1px,-20px) scale(1.25)',
          },
          '100%': {
            opacity: '0',
            transform: 'translate(-50%,-50%) translate(3px,-64px) scale(0.8)',
          },
        },
        'reaction-float-right': {
          '0%': { opacity: '0', transform: 'translate(-50%,-50%) translate(0,0) scale(0.6)' },
          '25%': {
            opacity: '1',
            transform: 'translate(-50%,-50%) translate(8px,-14px) scale(1.1)',
          },
          '100%': {
            opacity: '0',
            transform: 'translate(-50%,-50%) translate(22px,-48px) scale(0.7)',
          },
        },

        /*
         * accordion-down/up — v4에서는 tw-animate-css가 제공하던 것이라
         * animations.css에 없었다. 패키지를 걷어내면서 `shared/ui/accordion.tsx`의
         * `data-open:animate-accordion-down`/`data-closed:animate-accordion-up`이
         * 조용히 죽으므로 여기로 옮긴다(값은 v4 산출물 실측: 0.2s ease-out).
         *
         * 높이 변수 2단 폴백도 그대로 유지한다 — Radix가 있으면 그쪽 값을, 없으면
         * accordion.tsx가 직접 재는 `--accordion-panel-height`를 쓴다.
         */
        'accordion-down': {
          from: { height: '0' },
          to: {
            height: 'var(--radix-accordion-content-height, var(--accordion-panel-height, auto))',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height, var(--accordion-panel-height, auto))',
          },
          to: { height: '0' },
        },
      },
      animation: {
        sparkle: 'sparkle 1.8s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 4s ease-in-out infinite alternate',
        'border-orbit': 'border-orbit 6s linear infinite',
        'gradient-wave': 'gradient-wave 12s ease-in-out infinite alternate',
        shake: 'shake 0.4s ease-in-out 1',
        'reaction-pop': 'reaction-pop 0.22s ease-out 1',
        // 지연 0 / 0.08 / 0.16s — 마지막(right)이 가장 늦게 끝나므로
        // reaction.tsx는 그 하나의 animationend만 보고 파티클을 치운다.
        'reaction-float-left': 'reaction-float-left 0.8s ease-out 0s 1 both',
        'reaction-float-center': 'reaction-float-center 0.8s ease-out 0.08s 1 both',
        'reaction-float-right': 'reaction-float-right 0.8s ease-out 0.16s 1 both',
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },

  plugins: [
    /*
     * 텍스트 스타일 유틸리티 — v4 `utilities/typography.css`의 @utility 42개 대체.
     * font-heading-1..6 (6) + font-body-{9 sizes}-{4 weights} (36) = 42개.
     */
    plugin(({ addUtilities }) => {
      const utilities = {};

      for (const [level, [size, leading]] of Object.entries(HEADING_TEXT_STYLES)) {
        utilities[`.font-heading-${level}`] = {
          fontFamily: cssVar('font-pretendard'),
          fontSize: cssVar(`text-${size}`),
          fontWeight: cssVar('font-weight-bold'),
          lineHeight: cssVar(`leading-${leading}`),
          letterSpacing: cssVar('tracking-n48'),
        };
      }

      for (const [sizeKey, [size, leading, tracking]] of Object.entries(BODY_TEXT_STYLES)) {
        for (const weightKey of TEXT_WEIGHT_KEYS) {
          utilities[`.font-body-${sizeKey}-${weightKey}`] = {
            fontFamily: cssVar('font-pretendard'),
            fontSize: cssVar(`text-${size}`),
            fontWeight: cssVar(`font-weight-${weightKey}`),
            lineHeight: cssVar(`leading-${leading}`),
            letterSpacing: cssVar(tracking),
          };
        }
      }

      addUtilities(utilities);
    }),

    /*
     * - tailwindcss-animate: v4의 tw-animate-css 대체(shadcn animate-in/out 계열)
     * - @tailwindcss/container-queries: @container 사용처 대응.
     *   ⚠️ 문법이 다르다 — v4의 `@min-[82.5rem]:`가 이 플러그인에서는 `@[82.5rem]:`다.
     *   HomePage/DashboardTab의 해당 클래스는 이 다운그레이드에서 함께 고쳤다.
     */
    tailwindcssAnimate,
    containerQueries,

    /*
     * v4에서 tw-animate-css가 등록하던 `data-*` 변형과, v4 코어에만 있던
     * `inset-ring-*`를 되살린다 — 자세한 근거는 `compat.js` 상단 참고.
     * 코어 플러그인보다 뒤에 와야 `inset-ring`의 box-shadow 합성이 이긴다.
     */
    v4Compat,
  ],
};
