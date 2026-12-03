/**
 * ============================================================================
 * Tailwind v4 → v3 호환 플러그인 (2026-08-14, v3 다운그레이드 작업)
 * ============================================================================
 *
 * v4에서 **다른 곳이 공짜로 제공하던 것**을 v3에서 되살리는 파일이다. 두 갈래다.
 *
 *  (1) `tw-animate-css`가 등록하던 `data-*` 커스텀 변형
 *      v4 시절 `index.css`의 `@import 'tw-animate-css'`가 `data-checked:`,
 *      `data-open:`, `has-data-disabled:` 같은 변형을 등록했다. 이 패키지는 v4
 *      전용(`@custom-variant` 문법)이라 다운그레이드하며 제거했고, 그 결과 소스
 *      100여 곳의 클래스가 **에러 없이 조용히 사라졌다**(빌드는 통과하고 스타일만
 *      안 먹는다). 여기서 v3의 `addVariant`/`matchVariant`로 다시 등록한다.
 *
 *  (2) v4 코어에만 있는 유틸리티 — `inset-ring-*`
 *
 * ⚠️ 아래 셀렉터는 추측이 아니라 **다운그레이드 직전의 v4 빌드 산출물에서 실측한
 * 것**이다(클래스별 컴파일 결과를 v3와 대조하는 방식으로 검증했다). 특히
 * `data-disabled`만 `[data-state=disabled]`가 아니라 `[data-disabled=true]`를
 * 쓰는 것은 오타가 아니라 v4가 실제로 내던 셀렉터다 — 임의로 통일하지 말 것.
 */

import plugin from 'tailwindcss/plugin';
import flattenColorPaletteModule from 'tailwindcss/lib/util/flattenColorPalette';
import toColorValueModule from 'tailwindcss/lib/util/toColorValue';

/*
 * `theme('colors')`는 `{ primary: { DEFAULT, 100, ... } }` 같은 **중첩** 객체다.
 * `matchUtilities`의 `values`는 평탄한 맵이어야 하며, 중첩된 채로 넘기면 객체가
 * 그대로 선언 값으로 문자열화되어 `100: rgb(...)` 같은 깨진 CSS가 나온다(빌드는
 * 경고만 내고 통과하므로 놓치기 쉽다). Tailwind 내부 유틸로 `primary-100` 형태로
 * 펼친다 — 코어의 `ring-*`/`bg-*`도 같은 것을 쓴다.
 */
const flattenColorPalette = flattenColorPaletteModule.default ?? flattenColorPaletteModule;

/*
 * `theme('colors')`의 값은 전부 문자열이 아니다. `rgb(var(--primary) / <alpha-value>)`
 * 처럼 `<alpha-value>`를 쓰는 색은 Tailwind가 **함수**로 바꿔 놓는다
 * (`({ opacityValue }) => ...`). 그대로 선언 값에 넣으면 함수가 문자열로 직렬화되어
 * `--tw-inset-ring-color: ({ opacityValue =1 }` 같은 깨진 CSS가 나가고, 브라우저가
 * 그 선언을 버려 **색이 조용히 currentcolor로 떨어진다**(2026-08-14 실측: Switch·
 * RadioCard·Field의 상태 링 색이 전부 이렇게 죽어 있었다).
 * 코어의 `ring-*`도 같은 이유로 이 변환을 거친다.
 * opacity modifier가 붙은 경우에는 matchUtilities가 이미 문자열로 풀어서 넘겨주므로
 * 이 함수는 그대로 통과시킨다.
 */
const toColorValue = toColorValueModule.default ?? toColorValueModule;

/*
 * Radix/Base UI 계열은 상태를 `data-state="checked"`로도, `data-checked`로도
 * 표기한다. tw-animate-css는 둘 다 받도록 셀렉터 두 개를 등록했다. `:where()`로
 * 감싸 특이도를 0으로 유지하는 것까지 v4 산출물과 동일하다.
 */
const DATA_STATE_VARIANTS = {
  open: [':where([data-state=open])', ':where([data-open]:not([data-open=false]))'],
  closed: [':where([data-state=closed])', ':where([data-closed]:not([data-closed=false]))'],
  checked: [':where([data-state=checked])', ':where([data-checked]:not([data-checked=false]))'],
  active: [':where([data-state=active])', ':where([data-active]:not([data-active=false]))'],
  // ⚠️ disabled만 data-state가 아니라 =true 표기다(위 주석 참고).
  disabled: [':where([data-disabled=true])', ':where([data-disabled]:not([data-disabled=false]))'],
  // orientation 별칭 — `group-has-data-horizontal/field:`에서 쓴다.
  horizontal: [':where([data-orientation=horizontal])'],
  vertical: [':where([data-orientation=vertical])'],
};

/*
 * 상태 별칭이 아니라 **속성이 있기만 하면 되는** 것들. v4 코어의 기본 `data-*`
 * 동작(`&[data-x]`)과 같다. v3의 `data` 변형은 임의값(`data-[x]`)만 받고 이런
 * 맨이름 형태를 모르기 때문에 여기 열거해야 한다 — 새 상태를 쓰기 시작하면
 * 이 배열에 추가할 것.
 */
const DATA_PRESENCE_VARIANTS = [
  'highlighted',
  'indeterminate',
  'placeholder',
  'starting-style',
  'ending-style',
];

/* 이름으로 등록된 값과 임의값(`data-[foo]`)을 구분하기 위한 표식.
 * `data-[checked]`(임의값)와 `data-checked`(이름)는 의미가 다르므로 섞이면 안 된다. */
const NAMED = '\0';

const dataValues = Object.fromEntries(
  [...Object.keys(DATA_STATE_VARIANTS), ...DATA_PRESENCE_VARIANTS].map((k) => [k, NAMED + k]),
);

/** 변형 값 하나를 `&` 뒤에 붙일 셀렉터 조각 배열로 바꾼다. */
function dataSuffixes(value) {
  if (!value.startsWith(NAMED)) return [`[data-${value}]`]; // 임의값 — v3 코어와 동일
  const key = value.slice(NAMED.length);
  return DATA_STATE_VARIANTS[key] ?? [`[data-${key}]`];
}

/** `:has(...)` 안에 들어갈 형태. 여러 셀렉터는 콤마로 잇는다. */
function hasArgument(value) {
  return dataSuffixes(value).join(',');
}

/** 이름 있는 group(`group/card`) 지원. modifier가 없으면 평범한 `.group`. */
function groupSelector(modifier) {
  return modifier ? `:merge(.group\\/${modifier})` : ':merge(.group)';
}

export default plugin(({ addVariant, matchVariant, matchUtilities, addUtilities, theme }) => {
  /* ---------------------------------------------------------------------
   * (1) data-* 변형군
   * ------------------------------------------------------------------- */

  // data-checked: / data-open: / data-highlighted: ...
  matchVariant('data', (value) => dataSuffixes(value).map((s) => `&${s}`), {
    values: dataValues,
  });

  // has-data-checked: — 자손 중에 해당 상태가 있으면
  matchVariant('has-data', (value) => `&:has(${hasArgument(value)})`, { values: dataValues });

  // not-has-data-checked: — 위의 부정. radio.tsx의 "선택된 카드엔 hover 테두리 없음"에 쓴다.
  matchVariant('not-has-data', (value) => `&:not(:has(${hasArgument(value)}))`, {
    values: dataValues,
  });

  // group-data-active/tab-trigger: 등
  matchVariant(
    'group-data',
    (value, { modifier }) => {
      const group = groupSelector(modifier);
      return dataSuffixes(value).map((s) => `${group}${s} &`);
    },
    { values: dataValues },
  );

  // group-has-data-checked/checkbox-card: 등
  matchVariant(
    'group-has-data',
    (value, { modifier }) => `${groupSelector(modifier)}:has(${hasArgument(value)}) &`,
    { values: dataValues },
  );

  /* ---------------------------------------------------------------------
   * (2) v4 코어에 있던 기타 변형
   * ------------------------------------------------------------------- */

  // v4는 `has-focus:`/`has-disabled:` 축약을 지원한다. v3는 `has-[:focus]`만 안다.
  addVariant('has-focus', '&:has(:focus)');
  addVariant('has-disabled', '&:has(:disabled)');

  // v4의 `nth-last-*`. field.tsx의 `nth-last-2:-mt-1` 한 곳에서 쓴다.
  matchVariant('nth-last', (value) => `&:nth-last-child(${value})`, {
    values: { 1: '1', 2: '2', 3: '3' },
  });

  /* ---------------------------------------------------------------------
   * (3) inset-ring-* 유틸리티 (v4 코어 전용)
   * ------------------------------------------------------------------- */
  /*
   * 안쪽으로 그리는 링. `border`와 달리 box-shadow라 **박스 모델에 두께를 더하지
   * 않아** 켜고 끌 때 레이아웃이 밀리지 않는다 — `switch.tsx`(Thumb의 절대 위치가
   * 어긋나던 과거 버그 회피)와 `radio.tsx`(RadioCard 선택 시 콘텐츠가 밀리던 문제),
   * `field.tsx`(유효성 상태 링)가 그 성질 때문에 의도적으로 쓰고 있다.
   *
   * box-shadow 체인에 v3의 ring/shadow 슬롯을 함께 넣어, 같은 엘리먼트에
   * `ring-*`/`shadow-*`가 동시에 걸려도 서로 지우지 않게 한다(예: Switch는 hover의
   * inset-ring과 focus-visible의 ring이 동시에 켜질 수 있다). 이 플러그인은 코어
   * 플러그인보다 **뒤에** 등록되므로 두 규칙이 함께 적용될 때 여기 box-shadow가
   * 이기는데, 그 값이 ring/shadow 변수를 모두 포함하므로 결과적으로 셋 다 그려진다.
   */
  const INSET_RING_SHADOW_CHAIN = [
    'var(--tw-ring-offset-shadow, 0 0 #0000)',
    'var(--tw-ring-shadow, 0 0 #0000)',
    'var(--tw-inset-ring-shadow, 0 0 #0000)',
    'var(--tw-shadow, 0 0 #0000)',
  ].join(', ');

  matchUtilities(
    {
      'inset-ring': (value) => ({
        '--tw-inset-ring-shadow': `inset 0 0 0 ${value} var(--tw-inset-ring-color, currentcolor)`,
        'box-shadow': INSET_RING_SHADOW_CHAIN,
      }),
    },
    {
      values: { DEFAULT: '1px', 0: '0px', 1: '1px', 2: '2px', 4: '4px', 8: '8px' },
      type: ['length', 'number'],
    },
  );

  matchUtilities(
    { 'inset-ring': (value) => ({ '--tw-inset-ring-color': toColorValue(value) }) },
    { values: flattenColorPalette(theme('colors')), type: ['color'] },
  );

  /* ---------------------------------------------------------------------
   * (4) outline-solid — v4 이름으로 된 outline-style 유틸리티
   * ------------------------------------------------------------------- */
  /*
   * v3는 `outline-style: solid`를 **맨 `outline`**으로 낸다(v4는 `outline-solid`).
   * 그런데 이 프로젝트의 `tailwind-merge`(3.6.0)는 v4 기준이라 `outline-solid`만
   * outline-style 그룹으로 알고, 맨 `outline`은 **폭 그룹(`outline-w`)**으로 분류한다.
   * 그래서 `cn('outline outline-2 …')`을 쓰면 두 클래스가 같은 그룹으로 취급돼
   * `outline`이 조용히 드롭되고, CSS에 `.outline{outline-style:solid}`이 멀쩡히
   * 있는데도 outline-style은 `none`으로 남아 **테두리가 아예 안 그려진다**
   * (2026-08-18 드래그오버 하이라이트에서 실측 — 컴파일 결과만 확인하고 `cn()`
   * 실호출을 재현하지 않으면 놓치는 부류다. 루트 `CLAUDE.md` 검증 3단계 참고).
   *
   * v4 이름을 그대로 이식해 두면 tailwind-merge가 올바른 그룹으로 인식하므로
   * 폭·색·offset과 함께 써도 살아남는다. **`outline-2` 같은 폭 유틸과 함께 쓸 때는
   * 맨 `outline`이 아니라 `outline-solid`를 쓸 것.**
   */
  addUtilities({
    '.outline-solid': { 'outline-style': 'solid' },
  });
});
