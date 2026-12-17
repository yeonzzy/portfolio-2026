"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { HomeScreen, ProjectDashboardScreen, ProjectListScreen } from "./screens-a";
import { ChatScreen, GanttScreen, KanbanScreen, MemberScreen } from "./screens-b";
import { ThemeScreen, ThemeSettingModal, WidgetModal } from "./screens-c";

type Item = { id: string; label: string; w: number; h: number; Comp: ComponentType; modal?: boolean };

const screen = (id: string, label: string, w: number, h: number, Comp: ComponentType, modal = false): Item => ({ id, label, w, h, Comp, modal });

type GroupKey = "home" | "project" | "theme";

const groups: { key: GroupKey; label: string; items: Item[] }[] = [
  {
    key: "home",
    label: "홈",
    items: [screen("home", "홈", 1920, 1080, HomeScreen), screen("widget", "위젯 설정", 1200, 780, WidgetModal, true)],
  },
  {
    key: "project",
    label: "프로젝트 관리",
    items: [
      screen("list", "프로젝트 목록", 1920, 1080, ProjectListScreen),
      screen("dash", "대시보드", 1920, 1164, ProjectDashboardScreen),
      screen("gantt", "일정", 1920, 1158, GanttScreen),
      screen("kanban", "업무", 1920, 1222, KanbanScreen),
      screen("chat", "채팅", 1920, 1080, ChatScreen),
      screen("member", "멤버", 1920, 1140, MemberScreen),
    ],
  },
  {
    key: "theme",
    label: "테마 관리",
    items: [screen("theme", "테마 관리", 1920, 1329, ThemeScreen), screen("themeset", "테마 설정", 800, 800, ThemeSettingModal, true)],
  },
];

function Zoomed({ items: list, index, onIndex, onClose }: { items: Item[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const it = list[index];
  const hasPrev = index > 0;
  const hasNext = index < list.length - 1;
  const [vp, setVp] = useState({ w: 1200, h: 800 });
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onResize = () => setVp({ w: window.innerWidth, h: window.innerHeight });
    onResize();
    window.addEventListener("resize", onResize);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onIndex(index - 1);
      if (e.key === "ArrowRight" && hasNext) onIndex(index + 1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onIndex, index, hasPrev, hasNext]);
  /* 가로 · 세로 모두 화면 안에 들어오도록 축소 (스크롤 없음) */
  const pad = 32;
  const scale = Math.min(1, (vp.w - pad * 2) / it.w, (vp.h - pad * 2) / it.h);
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${it.label} 크게 보기`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
      onClick={onClose}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute right-16 top-16 z-10 cursor-pointer rounded-6 border border-white/40 bg-black/60 px-12 py-6 font-body-sm-medium text-white hover:bg-black"
      >
        닫기 (Esc)
      </button>
      {list.length > 1 && (
        <>
          {([["이전 화면", -1, hasPrev, "left-16", "‹"], ["다음 화면", 1, hasNext, "right-16", "›"]] as const).map(([label, d, on, pos, ch]) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              disabled={!on}
              onClick={(e) => {
                e.stopPropagation();
                onIndex(index + d);
              }}
              className={`absolute ${pos} top-1/2 z-10 grid h-48 w-48 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-black/60 text-24 text-white hover:bg-black disabled:cursor-default disabled:opacity-30 disabled:hover:bg-black/60`}
            >
              {ch}
            </button>
          ))}
          <span className="absolute bottom-16 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/60 px-12 py-4 font-body-sm-medium text-white">
            {it.label} ({index + 1} / {list.length})
          </span>
        </>
      )}
      <div
        onClick={(e) => e.stopPropagation()}
        className="overflow-hidden rounded-12"
        style={{ width: it.w * scale, height: it.h * scale, background: it.modal ? "#9ca3af" : "#fff" }}
      >
        <div style={{ width: it.w, height: it.h, transform: `scale(${scale})`, transformOrigin: "top left" }}>
          <it.Comp />
        </div>
      </div>
    </div>
  );
}

export function PvmsViewer({ group: groupKey }: { group: GroupKey }) {
  const [si, setSi] = useState(0);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const [boxW, setBoxW] = useState(1200);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setBoxW(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const group = groups.find((g) => g.key === groupKey) ?? groups[0];
  const it = group.items[si];
  const scale = Math.min(1, boxW / it.w);
  const close = useCallback(() => setOpen(false), []);
  return (
    <figure className="not-prose my-24">
      <div role="tablist" aria-label="화면 선택" className="mb-12 flex flex-wrap gap-6">
        {group.items.map((t, i) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={i === si}
            onClick={() => setSi(i)}
            className={`rounded-6 border px-12 py-6 font-body-sm-medium transition-colors ${
              i === si ? "border-primary bg-primary text-white" : "border-border bg-white text-constant-base-800 hover:bg-muted"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="group relative">
        <div ref={box} className="w-full overflow-hidden rounded-12 border border-border" style={{ background: it.modal ? "#9ca3af" : "#fff" }}>
          <div style={{ width: it.w * scale, height: it.h * scale, margin: it.modal ? "24px auto" : 0 }}>
            <div style={{ width: it.w, height: it.h, transform: `scale(${scale})`, transformOrigin: "top left" }}>
              <it.Comp />
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`${it.label} 크게 보기`}
          className="absolute inset-0 grid cursor-pointer place-items-center rounded-12 bg-black/30 opacity-0 transition-opacity focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
        >
          <span className="rounded-8 bg-black/75 px-12 py-8 font-body-sm-semibold text-white">크게 보기</span>
        </button>
      </div>
      {open && <Zoomed items={group.items} index={si} onIndex={setSi} onClose={close} />}
    </figure>
  );
}
