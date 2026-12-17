"use client";

/*
 * 05 회사 홈페이지 리뉴얼 : 화면 녹화. 대외 공개 사이트라 CLAUDE.md 예외 규칙으로 실제 화면을 쓴다.
 * 파일은 public/projects/ 아래에 둔다. 경로는 asset()을 거쳐 배포 하위 경로(basePath)를 붙인다.
 *
 * 재생 규칙 : 스크롤해서 화면에 가장 많이 보이는 영상 하나만 재생하고, 나머지는 멈춘다.
 * 같은 group 값을 가진 영상(예 : 리뉴얼 전 / 후)은 함께 재생한다.
 * 소리 없음 · 반복. 움직임 줄이기 설정에서는 자동 재생하지 않고 조작 막대로만 재생한다.
 */
import { useEffect, useRef } from "react";
import { asset } from "@/lib/asset";

const VISIBLE_RATIO = 0.35; // 영상이 이만큼 이상 보여야 재생 후보

type Entry = { group?: string; ratio: number };
const registry = new Map<HTMLVideoElement, Entry>();

// 화면에 가장 많이 보이는 영상(과 같은 group)만 재생하고 나머지는 멈춘다.
function evaluate() {
  let best: { el: HTMLVideoElement; entry: Entry } | null = null;
  registry.forEach((entry, el) => {
    if (entry.ratio >= VISIBLE_RATIO && (!best || entry.ratio > best.entry.ratio)) {
      best = { el, entry };
    }
  });
  registry.forEach((entry, el) => {
    const active = best as { el: HTMLVideoElement; entry: Entry } | null;
    const shouldPlay =
      !!active &&
      (el === active.el ||
        (!!active.entry.group && entry.group === active.entry.group && entry.ratio > 0));
    if (shouldPlay) {
      void el.play().catch(() => {});
    } else if (!el.paused) {
      el.pause();
    }
  });
}

export function SiteVideo({
  src,
  poster,
  label,
  width,
  height,
  caption,
  className = "",
  group,
}: {
  src: string;
  poster?: string;
  label: string; // 영상 설명 (접근성)
  width: number;
  height: number;
  caption?: string;
  className?: string; // 세로 영상은 폭을 좁힐 때 쓴다
  group?: string; // 같은 값이면 함께 재생 (리뉴얼 전 / 후 등)
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    registry.set(el, { group, ratio: 0 });
    const observer = new IntersectionObserver(
      ([e]) => {
        const entry = registry.get(el);
        if (!entry) return;
        entry.ratio = e.intersectionRatio;
        evaluate();
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      registry.delete(el);
      evaluate();
    };
  }, [group]);

  return (
    <figure className={`my-24 ${className}`}>
      <video
        ref={ref}
        src={asset(src)}
        poster={poster ? asset(poster) : undefined}
        aria-label={label}
        width={width}
        height={height}
        loop
        muted
        playsInline
        controls
        preload="metadata"
        className="h-auto w-full rounded-12 border border-border"
      />
      {caption && (
        <figcaption className="mt-8 text-center font-body-sm-regular text-constant-base-800">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
