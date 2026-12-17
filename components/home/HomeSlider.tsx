"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { HomeSlide } from "@/lib/home-slides";
import { SlideArt } from "./SlideArt";

/*
 * 홈 첫 화면 가로 슬라이드. (참고: alcre.co.kr 첫 화면)
 *
 * 배치
 * - 섹션을 화면보다 길게 만들고 안쪽을 sticky로 고정한다. 세로 스크롤 진행도(0 ~ 슬라이드 수-1)에
 *   맞춰 패널을 옮긴다 — 진행도가 정수일 때 그 번호의 패널이 화면 가운데에 온다.
 * - 패널은 원통 바깥면에 붙어 있는 것처럼 CSS 3D로 놓는다. 가운데에서 멀수록 뒤로 물러나며
 *   살짝 돌아가고, 아래로 조금 내려간다(위에서 내려다보는 느낌).
 * - 패널은 링크다. 가운데가 아니어도 누르면 바로 이동한다. 키보드로 포커스하면 해당 패널이 가운데 오도록
 *   스크롤을 맞춘다.
 *
 * 스크롤·드래그
 * - 패널을 좌우로 드래그해도 넘어간다. 드래그는 스크롤 위치를 바꾸는 것이라 아래 효과가 그대로 걸린다.
 *   놓을 때의 속도를 반영해 가까운 슬라이드로 맞추고, 드래그한 뒤에는 링크 클릭을 막는다.
 * - 패널 안 이미지는 가운데에서 멀어질수록 반대쪽으로 조금씩 밀려 창 너머를 보는 듯한 패럴랙스가 생긴다.
 * - 화면에 쓰는 진행도는 스크롤 위치를 바로 따르지 않고 부드럽게 따라간다(관성).
 * - 빠르게 넘길수록 원통 반지름이 줄어 곡면이 더 휘고, 멈추면 다시 펴진다.
 * - 스크롤이 멈추면 가장 가까운 슬라이드로 맞춘다(슬라이드 구간 안에서만).
 *
 * 첫 진입 인트로 (페이지를 새로 불러올 때마다. 사이트 안에서 홈으로 돌아올 때는 생략)
 *   1) loader 화면 가운데 눈금(바코드)이 차례로 자라난다. 서버 HTML이 그려질 때부터 시작한다.
 *   2) drop   눈금이 화면 아래 진행 눈금 자리로 내려가 그대로 진행 눈금이 된다.
 *   3) ring   멀리 작은 고리처럼 흩어져 있던 패널이 돌면서 다가와 원래 배치로 모인다.
 *   4) chrome 번호·제목, 스크롤 안내, 헤더가 나타난다.
 * 인트로 동안 스크롤은 잠그고, 휠·터치·키 입력이 들어오면 바로 끝낸다.
 * 움직임 줄이기 설정이면 인트로·관성·곡률 변화를 모두 건너뛴다.
 *
 * 모바일(md 미만)에서는 이 슬라이더를 숨기고 HomeMobileList(세로 카드 목록)를 쓴다.
 */

// 헤더 높이(SiteHeader의 h-64)와 같아야 한다.
const HEADER_HEIGHT = 64;
// 이 폭 미만에서는 슬라이더를 숨기고 모바일 목록(HomeMobileList)을 쓴다 — Tailwind md와 같게
const MOBILE_QUERY = "(max-width: 767px)";
// 슬라이드 한 칸을 넘기는 데 필요한 세로 스크롤 양 (화면 높이 대비)
const SCROLL_PER_SLIDE_VH = 70;
// 하단 파형 눈금
const TICK_COUNT = 48;
const WAVE = {
  base: 10, // 평상시 눈금 높이(px)
  peak: 36, // 봉우리에서 더해지는 높이(px) — base + peak가 컨테이너 높이(h-48)를 넘지 않게
  spread: 18, // 봉우리 폭 (클수록 완만)
};

/*
 * 3D 배치. 길이는 모두 패널 너비(--panel-w) 단위다 — 모바일·데스크톱에서 같은 모양이 나오도록.
 */
const RING = {
  step: 1.06, // 패널 한 칸 간격 (패널 너비 + 사이 간격)
  radius: 8, // 멈춰 있을 때 원통 반지름 (클수록 평평)
  drop: 0.45, // 뒤로 물러난 만큼 아래로 내리는 비율
  perspective: 1000, // px
};
const MOTION = {
  follow: 0.12, // 프레임마다 목표 진행도에 다가가는 비율 (작을수록 관성이 길다)
  bendGain: 12, // 속도(슬라이드/프레임) → 휘는 정도
  maxBend: 1.6, // 가장 빠를 때 반지름 = radius / (1 + maxBend)
  bendFollow: 0.12,
  snapDelayMs: 160, // 스크롤이 멈추고 이만큼 지나면 가까운 슬라이드로 맞춤
};
const DRAG = {
  threshold: 6, // 이만큼(px) 움직여야 드래그로 본다 — 그 아래는 클릭
  fling: 180, // 놓을 때 속도(px/ms)를 이만큼(ms) 더 간 것으로 보고 가까운 슬라이드를 고른다
};
// 패널 안 이미지 패럴랙스: 가운데에서 한 칸 멀어질 때마다 이미지가 반대쪽으로 움직이는 양(이미지 너비의 %)
const PARALLAX = { perSlide: 7, maxOffset: 2 };

// 패널 임시 배경색 (palette-*-100). 이미지가 들어오면 제거한다.
// Tailwind가 클래스를 찾을 수 있도록 전체 이름을 문자열 그대로 적는다(조합 금지).
// TODO: 슬라이드 이미지 적용 후 삭제
const PANEL_TONES = [
  "bg-palette-blue-100",
  "bg-palette-green-100",
  "bg-palette-purple-100",
  "bg-palette-orange-100",
  "bg-palette-pink-100",
];

// 인트로 타임라인(ms). 기준은 자바스크립트가 준비된 시점이다(로더는 그 전부터 이미 보인다).
const INTRO = {
  dropStart: 700,
  dropMs: 650,
  ringStart: 1300,
  ringMs: 2300,
  chromeStart: 3150,
  chromeMs: 500,
  // ring 시작 상태
  ringDepth: 2600, // 카메라에서 떨어진 거리(px) — 멀수록 작게 보인다
  ringSpread: 4, // 패널 간격 배수 — 작게 보이는 동안에도 사이가 넉넉히 벌어져 보이게
  ringRadius: 7, // 원통 반지름 (패널 너비 단위) — 작을수록 크게 휜 고리가 된다
  ringTurns: 2, // 모이면서 몇 칸 돌아오는지
};
const INTRO_TOTAL = INTRO.chromeStart + INTRO.chromeMs;

// 이 페이지 로드에서 인트로를 이미 재생했는지 window에 표시한다. 사이트 안에서 이동할 때는
// 유지되고, 새로고침·새 탭으로 페이지를 새로 불러오면 초기화된다. (모듈 변수는 개발 모드에서
// 라우트를 오갈 때 모듈이 다시 평가되며 초기화되는 일이 있어 쓰지 않는다)
const INTRO_FLAG = "__homeIntroPlayed";
type IntroFlagWindow = Window & { [INTRO_FLAG]?: boolean };

type IntroPhase = "pending" | "playing" | "done";
type Pose = {
  p: number; // 진행도
  radius: number; // 원통 반지름 (패널 너비 단위)
  spread: number; // 간격 배수
  depth: number; // 패널 묶음 전체를 뒤로 미는 거리(px)
  opacity: number; // 패널 묶음 투명도
};
type IntroFrame = Pose & {
  chrome: number; // 제목·스크롤 안내 투명도
  drop: number; // 로더 눈금이 내려간 정도 0~1
};

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// 배율·반지름은 로그 공간에서 보간해야 변화 속도가 고르게 느껴진다
const lerpLog = (a: number, b: number, t: number) => Math.exp(lerp(Math.log(a), Math.log(b), t));
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
// 소수점을 줄여 서버·클라이언트 렌더 값이 같게 한다(하이드레이션 불일치 방지)
const fx = (v: number, digits = 4) => v.toFixed(digits);

// 진행도 p일 때 눈금 높이
function tickHeight(i: number, p: number, last: number) {
  const peak = (p / Math.max(last, 1)) * (TICK_COUNT - 1);
  const distance = Math.abs(i - peak);
  return { height: WAVE.base + WAVE.peak * Math.exp(-(distance * distance) / WAVE.spread), distance };
}
// 슬라이드 경계(각 슬라이드가 가운데 오는 지점)에 해당하는 눈금인지
const isBoundaryTick = (i: number, last: number) =>
  Array.from({ length: last + 1 }, (_, s) => Math.round((s / Math.max(last, 1)) * (TICK_COUNT - 1))).includes(i);
// 진행 눈금 투명도
const tickOpacity = (i: number, distance: number, last: number) =>
  isBoundaryTick(i, last) ? 1 : distance < 6 ? 0.85 : 0.3;
// 로더용 바코드 높이 (고정 패턴)
const barcodeHeight = (i: number) => 14 + ((i * 7 + (i % 3) * 5) % 6) * 5;

// 패널 하나의 3D 위치
function panelStyle(offset: number, pose: Pose) {
  const theta = (offset * RING.step * pose.spread) / pose.radius;
  const x = pose.radius * Math.sin(theta);
  const z = pose.radius * (Math.cos(theta) - 1);
  const y = -z * RING.drop;
  // 고리 뒤편으로 돌아간 패널은 감춘다
  const opacity = clamp01((2.4 - Math.abs(theta)) / 0.6);
  return {
    transform: `translate3d(calc(var(--panel-w) * ${fx(x)}), calc(var(--panel-w) * ${fx(y)}), calc(var(--panel-w) * ${fx(z)})) rotateY(${fx(theta)}rad)`,
    opacity: fx(opacity, 3),
  };
}

export function HomeSlider({ slides, startIndex = 0 }: { slides: HomeSlide[]; startIndex?: number }) {
  const sectionRef = useRef<HTMLElement>(null);
  const loaderBarRef = useRef<HTMLDivElement>(null);
  const tickBarRef = useRef<HTMLDivElement>(null);
  const last = slides.length - 1;

  // 인트로가 끝난 뒤 스크롤로 움직이는 상태
  const [motion, setMotion] = useState({ p: startIndex, bend: 0 });
  const [intro, setIntro] = useState<IntroPhase>("pending");
  const [frame, setFrame] = useState<IntroFrame | null>(null);
  const [dropY, setDropY] = useState(0);
  const playIntroRef = useRef<boolean | null>(null);
  const dragRef = useRef<{
    id: number;
    startX: number;
    startScroll: number;
    lastX: number;
    lastT: number;
    velocity: number; // px/ms
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  const scrollRange = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return { top: 0, length: 0 };
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT;
    const length = el.offsetHeight - (window.innerHeight - HEADER_HEIGHT);
    return { top, length };
  }, []);

  // 현재 스크롤 위치 → 진행도. raw는 0~1을 벗어날 수 있다(슬라이드 구간 밖)
  const readScroll = useCallback(() => {
    const { top, length } = scrollRange();
    const raw = length > 0 ? (window.scrollY - top) / length : 0;
    return { raw, p: clamp01(raw) * last };
  }, [last, scrollRange]);

  const scrollToSlide = useCallback(
    (index: number, behavior: ScrollBehavior = "auto") => {
      const { top, length } = scrollRange();
      window.scrollTo({ top: top + (last > 0 ? (index / last) * length : 0), behavior });
    },
    [last, scrollRange],
  );

  // 첫 진입 인트로. 레이아웃 effect라 사이트 안 이동으로 들어왔을 때는 첫 화면이 그려지기 전에
  // 끝난 상태가 되어 로더가 깜빡이지 않는다.
  useLayoutEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    let fallback = 0;

    const cleanup = () => {
      cancelAnimationFrame(raf);
      clearTimeout(fallback);
      root.style.overflow = "";
      window.removeEventListener("wheel", finish);
      window.removeEventListener("touchstart", finish);
      window.removeEventListener("keydown", finish);
    };
    function finish() {
      cleanup();
      // 다시 재생하지 않는다. Next.js는 다른 페이지로 갔다 돌아올 때 이 컴포넌트를 버리지 않고
      // 숨겨 두었다가(effect만 정리) 다시 보이며 effect를 재실행하므로, ref도 남아 있다.
      playIntroRef.current = false;
      setFrame(null);
      setIntro("done");
    }

    // 모바일(md 미만)에서는 이 슬라이더를 숨기고 HomeMobileList를 쓴다. 인트로·스크롤 맞춤 없이 끝낸다
    if (window.matchMedia(MOBILE_QUERY).matches) {
      playIntroRef.current = false;
      (window as IntroFlagWindow)[INTRO_FLAG] = true;
      finish();
      return cleanup;
    }

    // 끝난 뒤 위치: startIndex 슬라이드가 가운데 오는 스크롤 위치
    scrollToSlide(startIndex);

    // 재생 여부는 마운트당 한 번만 정한다. (개발 모드 StrictMode는 이 effect를 두 번 실행하는데,
    // 매번 다시 판단하면 첫 실행이 남긴 표시 때문에 두 번째 실행이 인트로를 건너뛴다)
    if (playIntroRef.current === null) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const w = window as IntroFlagWindow;
      playIntroRef.current = !w[INTRO_FLAG] && !reduceMotion;
      w[INTRO_FLAG] = true;
    }

    if (!playIntroRef.current) {
      finish();
      return cleanup;
    }

    // 로더 눈금이 내려갈 거리: 아래 진행 눈금과의 세로 차이
    const loaderBar = loaderBarRef.current;
    const tickBar = tickBarRef.current;
    if (loaderBar && tickBar) {
      setDropY(tickBar.getBoundingClientRect().top - loaderBar.getBoundingClientRect().top);
    }

    const frameAt = (elapsed: number): IntroFrame | null => {
      if (elapsed >= INTRO_TOTAL) return null;
      const r = clamp01((elapsed - INTRO.ringStart) / INTRO.ringMs);
      const move = easeInOut(r);
      const approach = easeOut(r);
      return {
        p: lerp(startIndex - INTRO.ringTurns, startIndex, move),
        radius: lerpLog(INTRO.ringRadius, RING.radius, move),
        spread: lerp(INTRO.ringSpread, 1, move),
        depth: lerp(INTRO.ringDepth, 0, approach),
        opacity: clamp01(r / 0.12),
        chrome: clamp01((elapsed - INTRO.chromeStart) / INTRO.chromeMs),
        drop: easeInOut(clamp01((elapsed - INTRO.dropStart) / INTRO.dropMs)),
      };
    };

    root.style.overflow = "hidden";
    window.addEventListener("wheel", finish, { passive: true });
    window.addEventListener("touchstart", finish, { passive: true });
    window.addEventListener("keydown", finish);

    // 백그라운드 탭 등에서 프레임이 멈춰도 결국 끝나도록
    fallback = window.setTimeout(finish, INTRO_TOTAL + 800);

    const start = performance.now();
    const tick = (now: number) => {
      const next = frameAt(now - start);
      if (!next) return finish();
      setFrame(next);
      raf = requestAnimationFrame(tick);
    };
    setIntro("playing");
    setFrame(frameAt(0));
    raf = requestAnimationFrame(tick);

    return cleanup;
  }, [scrollToSlide, startIndex]);

  // 스크롤 → 진행도 (관성 + 속도에 따른 곡률 + 멈추면 가까운 슬라이드로 맞춤)
  useEffect(() => {
    if (intro !== "done") return;
    const mobile = window.matchMedia(MOBILE_QUERY);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cur = { p: readScroll().p, bend: 0 };
    let raf = 0;
    let snapTimer = 0;

    const tick = () => {
      const target = readScroll().p;
      const prev = cur.p;
      cur.p = reduceMotion ? target : cur.p + (target - cur.p) * MOTION.follow;
      const speed = Math.abs(cur.p - prev);
      const wantBend = reduceMotion ? 0 : Math.min(MOTION.maxBend, speed * MOTION.bendGain);
      cur.bend += (wantBend - cur.bend) * MOTION.bendFollow;

      if (Math.abs(target - cur.p) < 0.0005 && cur.bend < 0.002) {
        cur.p = target;
        cur.bend = 0;
        setMotion({ ...cur });
        raf = 0;
        return;
      }
      setMotion({ ...cur });
      raf = requestAnimationFrame(tick);
    };
    const run = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const snap = () => {
      if (dragRef.current) return; // 드래그 중에는 놓을 때 맞춘다
      const { raw, p } = readScroll();
      if (raw <= 0.0005 || raw >= 0.9995) return; // 슬라이드 구간 밖이면 그대로 둔다
      const nearest = Math.round(p);
      if (Math.abs(p - nearest) < 0.01) return;
      scrollToSlide(nearest, reduceMotion ? "auto" : "smooth");
    };
    const onScroll = () => {
      if (mobile.matches) return; // 숨겨져 있을 때는 계산하지 않는다
      run();
      clearTimeout(snapTimer);
      snapTimer = window.setTimeout(snap, MOTION.snapDelayMs);
    };

    run(); // 시작 위치 반영
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", run);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(snapTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", run);
    };
  }, [intro, readScroll, scrollToSlide]);

  // 드래그 — 가로 이동량을 세로 스크롤로 바꾼다
  const slideScrollLength = () => {
    const { length } = scrollRange();
    return last > 0 ? length / last : 0;
  };
  const panelWidth = (el: HTMLElement) =>
    parseFloat(getComputedStyle(el).getPropertyValue("--panel-w")) || 220;

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (intro !== "done" || e.button !== 0) return;
    dragRef.current = {
      id: e.pointerId,
      startX: e.clientX,
      startScroll: window.scrollY,
      lastX: e.clientX,
      lastT: e.timeStamp,
      velocity: 0,
      moved: false,
    };
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    if (!drag.moved) {
      if (Math.abs(dx) < DRAG.threshold) return;
      drag.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const dt = Math.max(1, e.timeStamp - drag.lastT);
    drag.velocity = drag.velocity * 0.6 + ((e.clientX - drag.lastX) / dt) * 0.4;
    drag.lastX = e.clientX;
    drag.lastT = e.timeStamp;
    // 패널 한 칸 너비만큼 끌면 슬라이드 한 장
    const perSlide = panelWidth(e.currentTarget) * RING.step;
    window.scrollTo({ top: drag.startScroll - (dx / perSlide) * slideScrollLength() });
  };
  const onPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    dragRef.current = null;
    if (!drag.moved) return;
    suppressClickRef.current = true;
    // 놓을 때의 속도만큼 더 간 위치에서 가까운 슬라이드
    const perSlide = panelWidth(e.currentTarget) * RING.step;
    const p = readScroll().p - (drag.velocity * DRAG.fling) / perSlide;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollToSlide(Math.min(last, Math.max(0, Math.round(p))), reduceMotion ? "auto" : "smooth");
  };
  // 드래그로 끝난 포인터 조작은 클릭(링크 이동)으로 치지 않는다
  const onClickCapture = (e: React.MouseEvent) => {
    if (!suppressClickRef.current) return;
    suppressClickRef.current = false;
    e.preventDefault();
    e.stopPropagation();
  };

  // 인트로 동안은 인트로 프레임을, 끝나면 스크롤 상태를 쓴다
  const pose: Pose = frame ?? {
    p: motion.p,
    radius: RING.radius / (1 + motion.bend),
    spread: 1,
    depth: 0,
    opacity: 1,
  };
  const active = Math.min(last, Math.max(0, Math.round(pose.p)));
  const current = slides[active];
  const introRunning = intro !== "done";
  const chromeOpacity = intro === "pending" ? 0 : (frame?.chrome ?? 1);
  // 진행 눈금은 로더 눈금이 다 내려온 뒤에 넘겨받는다
  const ticksShown = intro === "done" || (frame !== null && frame.drop >= 1);

  return (
    <section
      ref={sectionRef}
      aria-label="프로젝트 슬라이드"
      data-intro={intro}
      className="max-md:hidden"
      style={{
        height: `calc(100svh - ${HEADER_HEIGHT}px + ${last * SCROLL_PER_SLIDE_VH}vh)`,
      }}
    >
      {/* 로더 — 인트로가 끝나면 사라진다. 움직임 줄이기 설정이면 CSS로 숨긴다(home-intro.css) */}
      {introRunning && !ticksShown && (
        <div className="home-loader pointer-events-none fixed inset-0 z-30 flex items-center justify-center" aria-hidden>
          <div className="relative">
            <span
              className="absolute -top-24 right-0 font-body-sm-medium transition-opacity duration-300"
              style={{ opacity: frame && frame.drop > 0 ? 0 : 1 }}
            >
              2026
            </span>
            <div
              ref={loaderBarRef}
              className="flex h-48 items-end gap-[5px]"
              style={{ transform: `translateY(${fx((frame?.drop ?? 0) * dropY, 1)}px)` }}
            >
              {Array.from({ length: TICK_COUNT }, (_, i) => {
                const target = tickHeight(i, startIndex, last);
                const d = frame?.drop ?? 0;
                return (
                  <span
                    key={i}
                    className="home-loader-tick w-1 bg-foreground"
                    style={{
                      height: `${fx(lerp(barcodeHeight(i), target.height, d), 1)}px`,
                      opacity: fx(lerp(1, tickOpacity(i, target.distance, last), d), 3),
                      animationDelay: `${i * 14}ms`,
                    }}
                  />
                );
              })}
            </div>
            <p
              className="absolute left-0 top-full mt-12 whitespace-nowrap font-body-sm-regular leading-tight text-muted-foreground transition-opacity duration-300"
              style={{ opacity: frame && frame.drop > 0 ? 0 : 1 }}
            >
              UI/UX Design
              <br />
              Portfolio
            </p>
          </div>
        </div>
      )}

      <div className="sticky top-64 flex h-[calc(100svh-64px)] flex-col justify-center gap-32 overflow-hidden py-24">
        {/* 상단: 번호 ── 분류 / 제목 */}
        <div className="mx-auto w-full max-w-640 px-24" style={{ opacity: chromeOpacity }}>
          <div className="flex items-center gap-12 font-body-sm-regular text-muted-foreground">
            <span>{current.no}</span>
            <span className="h-1 flex-1 bg-foreground/60" aria-hidden />
            <span>{current.category}</span>
          </div>
          <h2
            key={active}
            className="mt-8 whitespace-pre-line text-center font-heading-4 animate-in fade-in-0 slide-in-from-bottom-8 duration-300 motion-reduce:animate-none max-md:font-heading-6"
          >
            {current.title}
          </h2>
        </div>

        {/*
         * 패널 — 원근을 주는 틀 / 카메라 거리를 바꾸는 무대 / 원통 위에 놓인 패널.
         * 무대(ul)는 클릭을 통과시킨다. 패널이 뒤로 물러나 있어서(translateZ < 0) 무대 면이 그 앞을 덮어
         * 클릭을 가로채기 때문이다. 클릭은 패널(li)만 받는다.
         */}
        <div
          className={`relative h-[300px] touch-pan-y select-none [--panel-w:168px] md:h-[480px] md:[--panel-w:220px] ${introRunning ? "" : "cursor-grab active:cursor-grabbing"}`}
          style={{ perspective: `${RING.perspective}px`, perspectiveOrigin: "50% 45%" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onClickCapture={onClickCapture}
        >
          <ul
            className="pointer-events-none absolute inset-0 [transform-style:preserve-3d]"
            style={{
              opacity: intro === "pending" ? 0 : pose.opacity,
              transform: `translateZ(${fx(-pose.depth, 1)}px)`,
            }}
          >
            {slides.map((slide, i) => {
              const isActive = i === active;
              const offset = i - pose.p;
              const parallax =
                -Math.max(-PARALLAX.maxOffset, Math.min(PARALLAX.maxOffset, offset)) * PARALLAX.perSlide;
              return (
                <li
                  key={slide.href}
                  className="pointer-events-auto absolute left-1/2 top-0 ml-[calc(var(--panel-w)/-2)] w-[var(--panel-w)] [backface-visibility:hidden]"
                  style={panelStyle(offset, pose)}
                >
                  {/* 가운데 패널 표시선 */}
                  <span
                    aria-hidden
                    className={`mx-auto mb-12 block h-1 w-40 bg-foreground transition-opacity ${isActive && !introRunning ? "opacity-100" : "opacity-0"}`}
                  />
                  <Link
                    href={slide.href}
                    draggable={false}
                    // 키보드(Tab)로 포커스했을 때만 가운데로 옮긴다. 마우스로 누를 때도 포커스가 먼저 오는데,
                    // 그때 옮기면 손을 떼기 전에 패널이 커서 밑에서 빠져나가 클릭(이동)이 되지 않는다.
                    onFocus={(e) => {
                      if (e.currentTarget.matches(":focus-visible")) scrollToSlide(i);
                    }}
                    tabIndex={introRunning ? -1 : undefined}
                    aria-label={`${slide.no} ${slide.title.replace(/\n/g, " ")}`}
                    className={`group relative block h-[240px] overflow-hidden outline-none focus-visible:ring-3 focus-visible:ring-ring md:h-[420px] ${PANEL_TONES[i % PANEL_TONES.length]}`}
                  >
                    {slide.image && (
                      // 패럴랙스 여유를 위해 패널보다 넓게 두고 가로로 민다. 확대(hover)는 안쪽 img에 따로 건다
                      <div
                        aria-hidden
                        className="absolute inset-y-0 -left-[20%] w-[140%]"
                        style={{ transform: `translateX(${fx(parallax, 3)}%)` }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={slide.image}
                          alt=""
                          draggable={false}
                          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${slide.imageAlignTop ? "object-[50%_20%]" : "object-center"}`}
                        />
                      </div>
                    )}
                    {slide.image && !slide.imageIsLight && (
                      // 흰 글자가 밝은 부분 위에 놓여도 읽히도록 아래쪽을 살짝 어둡게 한다
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-black/60 to-transparent"
                      />
                    )}
                    {!slide.image && <SlideArt href={slide.href} />}
                    <div
                      className={`relative flex h-full flex-col justify-between p-16 transition-transform duration-500 ${slide.image ? "" : "group-hover:scale-105"}`}
                    >
                      <span className={`font-body-sm-medium ${!slide.image ? "text-muted-foreground" : slide.imageIsLight ? "text-foreground/80" : "text-white/80"}`}>{slide.no}</span>
                      <span className={`whitespace-pre-line font-body-md-semibold ${!slide.image || slide.imageIsLight ? "text-foreground" : "text-white [text-shadow:0_1px_6px_rgba(0,0,0,0.45)]"}`}>{slide.title}</span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* 스크롤 안내 + 진행 눈금 */}
        <div className="flex flex-col items-center gap-24">
          <p className="flex items-center gap-8 font-body-md-regular" style={{ opacity: chromeOpacity }}>
            <svg width="12" height="18" viewBox="0 0 12 18" fill="none" aria-hidden>
              <rect x="0.5" y="0.5" width="11" height="17" rx="5.5" stroke="currentColor" />
              <line x1="6" y1="4" x2="6" y2="7" stroke="currentColor" strokeLinecap="round" />
            </svg>
            SCROLL
          </p>
          {/*
           * 파형 눈금 — 현재 위치 근처 눈금이 봉우리처럼 솟아 스크롤을 따라 이동한다.
           * 슬라이드 경계(각 슬라이드가 가운데 오는 지점)에 해당하는 눈금은 항상 진하게 둔다.
           * 인트로 동안은 로더 눈금이 이 자리로 내려온 뒤에 보인다.
           */}
          <div
            ref={tickBarRef}
            className="flex h-48 items-end gap-[5px]"
            style={{ opacity: ticksShown ? 1 : 0 }}
            aria-hidden
          >
            {Array.from({ length: TICK_COUNT }, (_, i) => {
              const tickP = introRunning ? startIndex : pose.p;
              const { height, distance } = tickHeight(i, tickP, last);
              const opacity = tickOpacity(i, distance, last);
              return (
                <span
                  key={i}
                  className="w-1 bg-foreground"
                  // 소수점을 줄여 서버·클라이언트 렌더 값이 같게 한다(하이드레이션 불일치 방지)
                  style={{ height: `${fx(height, 1)}px`, opacity }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
