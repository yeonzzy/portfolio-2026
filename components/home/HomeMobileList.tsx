"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { HomeSlide } from "@/lib/home-slides";
import { SlideArt } from "./SlideArt";

/*
 * 홈 첫 화면 — 모바일(md 미만) 전용. (참고: alcre.co.kr 모바일 첫 화면)
 * 데스크톱은 HomeSlider(가로 원통 슬라이드)를 쓰고, 이 컴포넌트는 CSS로 md 이상에서 숨긴다.
 *
 * - 첫 화면: 큰 제목과 스크롤 안내. 화면에 붙어 있고(sticky) 그 위로 카드가 올라와 덮는다.
 * - 카드: 가로형(2:1) 카드를 세로로 쌓는다. 화면 세로 가운데에서 멀어질수록 오른쪽으로 밀려
 *   데스크톱 원통 배치를 세로로 세운 듯한 곡선이 된다.
 * - 상단 바: 카드 목록이 올라오면 헤더 아래에 현재 카드(화면 가운데에 가장 가까운 카드)의 제목과
 *   번호(03/05)를 보여준다.
 * - 하단 눈금: 화면 아래에 붙은 진행 눈금. 현재 위치 근처가 봉우리처럼 솟는다.
 * - 움직임 줄이기 설정이면 곡선 이동과 등장 애니메이션을 끈다.
 */

// 헤더 높이(SiteHeader의 h-64)와 같아야 한다.
const HEADER_HEIGHT = 64;
const CURVE = {
  maxShift: 0.28, // 가장 멀리 있는 카드가 밀리는 양 (카드 너비 대비)
  reach: 2.2, // 클수록 가운데에서 조금만 멀어져도 많이 밀린다
};
const TICK_COUNT = 40;
const WAVE = { base: 8, peak: 22, spread: 14 };

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const pad2 = (n: number) => String(n).padStart(2, "0");

type View = {
  shifts: number[]; // 카드별 가로 이동(px)
  p: number; // 진행도 0 ~ 카드 수-1 (화면 가운데 기준)
  barShown: boolean;
};

export function HomeMobileList({ slides }: { slides: HomeSlide[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const last = slides.length - 1;
  const [view, setView] = useState<View>({ shifts: slides.map(() => 0), p: 0, barShown: false });

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 767px)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const list = listRef.current;
      // md 이상에서는 숨겨져 있으므로 계산하지 않는다
      if (!list || !mobile.matches) return;
      const vh = window.innerHeight;
      const center = HEADER_HEIGHT + (vh - HEADER_HEIGHT) / 2;
      const centers: number[] = [];
      const shifts = cardRefs.current.map((card) => {
        if (!card) return 0;
        const r = card.getBoundingClientRect();
        const cy = r.top + r.height / 2;
        centers.push(cy);
        if (reduceMotion) return 0;
        const d = (cy - center) / vh;
        const angle = clamp(d * CURVE.reach, -Math.PI / 2, Math.PI / 2);
        return r.width * CURVE.maxShift * (1 - Math.cos(angle));
      });
      // 진행도: 화면 가운데가 카드 중심들 사이 어디쯤인지
      let p = 0;
      if (centers.length > 1) {
        const spacing = centers[1] - centers[0];
        p = spacing > 0 ? clamp((center - centers[0]) / spacing, 0, last) : 0;
      }
      const barShown = list.getBoundingClientRect().top < vh * 0.5;
      setView({ shifts, p, barShown });
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    mobile.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      mobile.removeEventListener("change", schedule);
    };
  }, [last]);

  const active = Math.round(view.p);
  const current = slides[active];

  return (
    <section aria-label="프로젝트 목록" className="relative overflow-x-clip md:hidden">
      {/* 첫 화면 — 화면에 붙어 있고, 아래 카드가 올라와 덮는다 */}
      <div className="sticky top-64 flex h-[calc(100svh-64px)] flex-col items-center justify-center gap-24 px-16 pb-64 text-center">
        <p className="text-[11vw] font-semibold leading-[1.15] tracking-tight animate-in fade-in-0 slide-in-from-bottom-8 duration-700 motion-reduce:animate-none">
          UI/UX Design
          <br />
          Portfolio
        </p>
        <p className="font-body-md-medium text-muted-foreground animate-in fade-in-0 delay-300 duration-700 fill-mode-both motion-reduce:animate-none">
          please scroll down
        </p>
      </div>

      {/* 상단 바 — 현재 카드 제목 / 번호 */}
      <div
        className={`fixed inset-x-0 top-64 z-10 flex h-44 items-center justify-between gap-16 border-b border-constant-base-300 bg-background px-16 font-body-md-medium transition-[opacity,transform] duration-300 ${
          view.barShown ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-8 opacity-0"
        }`}
        aria-hidden={!view.barShown}
      >
        <span className="truncate">{current.title.replace(/\n/g, " ")}</span>
        <span className="shrink-0 tabular-nums text-muted-foreground">
          {pad2(active + 1)}/{pad2(slides.length)}
        </span>
      </div>

      {/* 카드 목록 — 마지막 카드도 화면 가운데까지 올라올 수 있게 아래 여백을 둔다 */}
      <ul ref={listRef} className="relative z-[1] space-y-12 px-16 pb-[30svh]">
        {slides.map((slide, i) => (
          <li key={slide.href} style={{ transform: `translateX(${view.shifts[i].toFixed(1)}px)` }}>
            <Link
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              href={slide.href}
              aria-label={`${slide.no} ${slide.title.replace(/\n/g, " ")}`}
              className="relative block aspect-[2/1] overflow-hidden bg-constant-base-200 outline-none focus-visible:ring-3 focus-visible:ring-ring"
            >
              {slide.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={slide.image}
                  alt=""
                  // imageAlignTop: 세로로 긴 원본 위쪽 글자(about 슬라이드의 KIM YEONJI, 원본 높이 26~42%)가
                  // 2:1 카드 한가운데 오도록 세로 위치를 올린다. 데스크톱 세로 패널(20%)과 값이 다르다.
                  className={`absolute inset-0 h-full w-full object-cover ${slide.imageAlignTop ? "object-[50%_29%]" : "object-center"}`}
                />
              ) : (
                <SlideArt href={slide.href} />
              )}
              {slide.image && !slide.imageIsLight && (
                // 흰 글자가 밝은 부분 위에 놓여도 읽히도록 위·아래를 살짝 어둡게 한다
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/45"
                />
              )}
              <div
                className={`relative flex h-full flex-col justify-between p-12 ${
                  slide.image && !slide.imageIsLight ? "text-white" : "text-foreground"
                }`}
              >
                <span className="font-body-sm-medium opacity-80">
                  {slide.no} {slide.category}
                </span>
                <span className="whitespace-pre-line font-body-md-semibold">{slide.title}</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {/* 하단 진행 눈금 — 이미지 위에서도 보이도록 색을 반전해 그린다 */}
      <div
        className="pointer-events-none fixed inset-x-16 bottom-16 z-10 flex h-32 items-end justify-between mix-blend-difference"
        aria-hidden
      >
        {Array.from({ length: TICK_COUNT }, (_, i) => {
          const peak = (view.p / Math.max(last, 1)) * (TICK_COUNT - 1);
          const distance = Math.abs(i - peak);
          const height = WAVE.base + WAVE.peak * Math.exp(-(distance * distance) / WAVE.spread);
          return (
            <span
              key={i}
              className="home-loader-tick w-1 bg-white"
              style={{
                height: `${height.toFixed(1)}px`,
                opacity: distance < 5 ? 1 : 0.5,
                animationDelay: `${i * 12}ms`,
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
