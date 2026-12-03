"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { HomeSlide } from "@/lib/home-slides";

/*
 * 홈 첫 화면 가로 슬라이드.
 *
 * - 섹션을 화면보다 길게 만들고 안쪽을 sticky로 고정한다. 세로 스크롤 진행도(0 ~ 슬라이드 수-1)에
 *   맞춰 패널 줄을 가로로 옮긴다 — 진행도가 정수일 때 그 번호의 패널이 화면 가운데에 온다.
 * - 가운데 패널에서 멀어질수록 아래로 조금씩 내려가 계단처럼 보이게 한다.
 * - 패널은 링크다. 키보드로 포커스하면 해당 패널이 가운데 오도록 스크롤을 맞춘다.
 *
 * 첫 진입 인트로 (페이지를 새로 불러올 때마다. 사이트 안에서 홈으로 돌아올 때는 생략):
 *   별도 레이어 없이 실제 패널 줄을 카메라처럼 확대·축소한다.
 *   1) hold   01 카드 가운데를 화면이 꽉 차게 확대한 상태로 잠깐 멈춤
 *   2) sweep  축소되면서 01 → 05로 촤르륵 넘어감
 *   3) return 05 → startIndex(03)로 돌아오면서 원래 크기로 축소되어 멈춤
 * 인트로 동안 스크롤은 잠그고, 휠·터치·키 입력이 들어오면 바로 끝낸다.
 * 움직임 줄이기 설정이면 건너뛴다.
 */

// 헤더 높이(SiteHeader의 h-64)와 같아야 한다.
const HEADER_HEIGHT = 64;
// 슬라이드 한 칸을 넘기는 데 필요한 세로 스크롤 양 (화면 높이 대비)
const SCROLL_PER_SLIDE_VH = 70;
// 패널 사이 간격(px) — 아래 gap-12와 같아야 한다.
const PANEL_GAP = 12;
// 하단 파형 눈금
const TICK_COUNT = 48;
const WAVE = {
  base: 10, // 평상시 눈금 높이(px)
  peak: 36, // 봉우리에서 더해지는 높이(px) — base + peak가 컨테이너 높이(h-48)를 넘지 않게
  spread: 18, // 봉우리 폭 (클수록 완만)
};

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

const INTRO = {
  holdMs: 450, // 01 카드가 화면을 꽉 채운 채 멈춰 있는 시간
  sweepMs: 1800, // 01 → 05로 넘어가며 축소되는 시간
  returnMs: 1100, // 05 → 03으로 돌아오며 원래 크기가 되는 시간
  sweepEndScale: 1.25, // 05에 도착했을 때의 배율 (이후 1까지 줄어듦)
  fillMargin: 1.08, // 시작 배율 여유 — 카드 가장자리가 화면에 보이지 않게
};

// 이 페이지 로드에서 인트로를 이미 재생했는지. 모듈 변수라 사이트 안에서 이동할 때는 유지되고,
// 새로고침·새 탭으로 페이지를 새로 불러오면 초기화된다.
let introPlayedThisPageLoad = false;

type IntroPhase = "pending" | "playing" | "done";
type IntroFrame = {
  progress: number; // 인트로 동안 화면에 쓰는 진행도 (스크롤 진행도 대신)
  scale: number; // 패널 줄 배율
  shiftY: number; // 확대 중심(현재 패널 가운데)을 화면 세로 가운데로 옮기는 양(px)
  origin: string; // transform-origin
};

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
// 배율은 로그 공간에서 보간해야 확대·축소 속도가 고르게 느껴진다
const lerpScale = (a: number, b: number, t: number) => Math.exp(lerp(Math.log(a), Math.log(b), t));
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function HomeSlider({ slides, startIndex = 0 }: { slides: HomeSlide[]; startIndex?: number }) {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [progress, setProgress] = useState(0);
  const last = slides.length - 1;

  const [intro, setIntro] = useState<IntroPhase>("pending");
  const [frame, setFrame] = useState<IntroFrame | null>(null);
  const playIntroRef = useRef<boolean | null>(null);

  const scrollRange = useCallback(() => {
    const el = sectionRef.current;
    if (!el) return { top: 0, length: 0 };
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT;
    const length = el.offsetHeight - (window.innerHeight - HEADER_HEIGHT);
    return { top, length };
  }, []);

  const scrollToSlide = useCallback(
    (index: number) => {
      const { top, length } = scrollRange();
      window.scrollTo({ top: top + (last > 0 ? (index / last) * length : 0) });
    },
    [last, scrollRange],
  );

  // 스크롤 → 진행도
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const { top, length } = scrollRange();
      const ratio = length > 0 ? Math.min(1, Math.max(0, (window.scrollY - top) / length)) : 0;
      setProgress(ratio * last);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [last, scrollRange]);

  // 첫 진입 인트로
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    let fallback = 0;

    // 끝난 뒤 위치: startIndex 슬라이드가 가운데 오는 스크롤 위치
    scrollToSlide(startIndex);

    // 재생 여부는 마운트당 한 번만 정한다. (개발 모드 StrictMode는 이 effect를 두 번 실행하는데,
    // 매번 다시 판단하면 첫 실행이 남긴 표시 때문에 두 번째 실행이 인트로를 건너뛴다)
    if (playIntroRef.current === null) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      playIntroRef.current = !introPlayedThisPageLoad && !reduceMotion;
      introPlayedThisPageLoad = true;
    }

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
      setFrame(null);
      setIntro("done");
    }

    // 재생하지 않을 때. requestAnimationFrame은 백그라운드 탭에서 멈추므로 타이머로 끝낸다
    const row = rowRef.current;
    const firstPanel = panelRefs.current[0];
    if (!playIntroRef.current || !row || !firstPanel) {
      const timer = window.setTimeout(finish, 0);
      return () => clearTimeout(timer);
    }

    // 확대 기준: 현재 패널 가운데. 패널 줄 안에서의 세로 위치(표시선 + 패널 높이의 절반)
    const originY = firstPanel.offsetTop + firstPanel.offsetHeight / 2;
    const rowRect = row.getBoundingClientRect();
    const viewportH = window.innerHeight - HEADER_HEIGHT;
    // 패널 가운데를 화면(헤더 아래) 세로 가운데로 옮기는 양
    const centerShift = HEADER_HEIGHT + viewportH / 2 - (rowRect.top + originY);
    // 카드 한 장이 화면을 덮는 배율
    const startScale =
      Math.max(window.innerWidth / firstPanel.offsetWidth, viewportH / firstPanel.offsetHeight) *
      INTRO.fillMargin;
    const origin = `50% ${originY}px`;

    const frameAt = (elapsed: number): IntroFrame | null => {
      const { holdMs, sweepMs, returnMs, sweepEndScale } = INTRO;
      let p: number;
      let s: number;
      if (elapsed < holdMs) {
        p = 0;
        s = startScale;
      } else if (elapsed < holdMs + sweepMs) {
        const t = easeInOut((elapsed - holdMs) / sweepMs);
        p = lerp(0, last, t);
        s = lerpScale(startScale, sweepEndScale, t);
      } else if (elapsed < holdMs + sweepMs + returnMs) {
        const t = easeOut((elapsed - holdMs - sweepMs) / returnMs);
        p = lerp(last, startIndex, t);
        s = lerpScale(sweepEndScale, 1, t);
      } else {
        return null;
      }
      const zoom = clamp01((s - 1) / (startScale - 1));
      return { progress: p, scale: s, shiftY: centerShift * zoom, origin };
    };

    root.style.overflow = "hidden";
    window.addEventListener("wheel", finish, { passive: true });
    window.addEventListener("touchstart", finish, { passive: true });
    window.addEventListener("keydown", finish);

    const totalMs = INTRO.holdMs + INTRO.sweepMs + INTRO.returnMs;
    // 백그라운드 탭 등에서 프레임이 멈춰도 결국 끝나도록
    fallback = window.setTimeout(finish, totalMs + 800);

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
  }, [last, scrollToSlide, startIndex]);

  // 인트로 동안은 인트로 진행도를, 끝나면 스크롤 진행도를 쓴다
  const shownProgress = frame?.progress ?? progress;
  const active = Math.round(shownProgress);
  const current = slides[active];
  const introRunning = intro !== "done";
  // 제목·스크롤 안내는 카드가 거의 원래 크기로 돌아올 때 나타난다
  const chromeOpacity =
    intro === "pending" ? 0 : frame ? clamp01((1.6 - frame.scale) / 0.6) : 1;

  return (
    <section
      ref={sectionRef}
      aria-label="프로젝트 슬라이드"
      data-intro={intro}
      style={{
        height: `calc(100svh - ${HEADER_HEIGHT}px + ${last * SCROLL_PER_SLIDE_VH}vh)`,
      }}
    >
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

        {/* 패널 줄 — 인트로 동안 이 줄 전체를 확대·축소한다 */}
        <div
          ref={rowRef}
          className={`relative h-[300px] [--panel-w:168px] md:h-[480px] md:[--panel-w:220px] ${introRunning ? "z-10" : ""}`}
          style={{
            opacity: intro === "pending" ? 0 : 1,
            transformOrigin: frame?.origin,
            transform: frame
              ? `translateY(${frame.shiftY.toFixed(1)}px) scale(${frame.scale.toFixed(4)})`
              : undefined,
          }}
        >
          <ul
            className="absolute left-1/2 top-0 flex items-start gap-12"
            style={{
              transform: `translateX(calc(var(--panel-w) / -2 - ${shownProgress.toFixed(4)} * (var(--panel-w) + ${PANEL_GAP}px)))`,
            }}
          >
            {slides.map((slide, i) => {
              const distance = Math.abs(i - shownProgress);
              const isActive = i === active;
              return (
                <li
                  key={slide.href}
                  className="w-[var(--panel-w)] shrink-0"
                  // 소수점을 줄여 서버·클라이언트 렌더 값이 같게 한다(하이드레이션 불일치 방지)
                  style={{ transform: `translateY(${(Math.pow(distance, 1.5) * 10).toFixed(2)}px)` }}
                >
                  {/* 가운데 패널 표시선 */}
                  <span
                    aria-hidden
                    className={`mx-auto mb-12 block h-1 w-40 bg-foreground transition-opacity ${isActive ? "opacity-100" : "opacity-0"}`}
                  />
                  <Link
                    ref={(el) => {
                      panelRefs.current[i] = el;
                    }}
                    href={slide.href}
                    onFocus={() => scrollToSlide(i)}
                    tabIndex={introRunning ? -1 : undefined}
                    aria-label={`${slide.no} ${slide.title.replace(/\n/g, " ")}`}
                    className={`group block h-[240px] overflow-hidden outline-none focus-visible:ring-3 focus-visible:ring-ring md:h-[420px] ${PANEL_TONES[i % PANEL_TONES.length]}`}
                  >
                    {/* TODO: 슬라이드 이미지 (Figma 재구성 화면) */}
                    <div className="flex h-full flex-col justify-between p-16 transition-transform duration-500 group-hover:scale-105">
                      <span className="font-body-sm-medium text-muted-foreground">{slide.no}</span>
                      <span className="whitespace-pre-line font-body-md-semibold text-foreground">{slide.title}</span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* 스크롤 안내 + 진행 눈금 */}
        <div className="flex flex-col items-center gap-24" style={{ opacity: chromeOpacity }}>
          <p className="flex items-center gap-8 font-body-md-regular">
            <svg width="12" height="18" viewBox="0 0 12 18" fill="none" aria-hidden>
              <rect x="0.5" y="0.5" width="11" height="17" rx="5.5" stroke="currentColor" />
              <line x1="6" y1="4" x2="6" y2="7" stroke="currentColor" strokeLinecap="round" />
            </svg>
            SCROLL
          </p>
          {/*
           * 파형 눈금 — 현재 위치 근처 눈금이 봉우리처럼 솟아 스크롤을 따라 이동한다.
           * 슬라이드 경계(각 슬라이드가 가운데 오는 지점)에 해당하는 눈금은 항상 진하게 둔다.
           */}
          <div className="flex h-48 items-end gap-[5px]" aria-hidden>
            {Array.from({ length: TICK_COUNT }, (_, i) => {
              const peak = (shownProgress / Math.max(last, 1)) * (TICK_COUNT - 1);
              const distance = Math.abs(i - peak);
              const height = WAVE.base + WAVE.peak * Math.exp(-(distance * distance) / WAVE.spread);
              const isBoundary = slides.some(
                (_, s) => Math.round((s / Math.max(last, 1)) * (TICK_COUNT - 1)) === i,
              );
              const opacity = isBoundary ? 1 : distance < 6 ? 0.85 : 0.3;
              return (
                <span
                  key={i}
                  className="w-1 bg-foreground"
                  // 소수점을 줄여 서버·클라이언트 렌더 값이 같게 한다(하이드레이션 불일치 방지)
                  style={{ height: `${height.toFixed(1)}px`, opacity }}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
