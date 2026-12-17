"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/projects";

/*
 * 헤더의 "Projects" 항목. 글자 또는 옆의 작은 화살표(chevron-down)를 누르면
 * 프로젝트 목록이 글자 아래 가운데로 펼쳐져 바로 이동할 수 있다. (홈으로는 왼쪽 이름 로고로 이동)
 *
 * - 바깥 클릭, Esc, 항목 선택, 페이지 이동 시 닫힌다. Esc로 닫으면 화살표 버튼으로 포커스가 돌아온다.
 * - 현재 보고 있는 프로젝트는 목록에서 진하게 표시한다.
 */
export function ProjectsMenu() {
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  // trailingSlash 설정 때문에 경로 끝에 /가 붙어 올 수 있어 떼고 비교한다
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  // 메뉴를 연 페이지 경로. 지금 경로와 같을 때만 열린 것으로 보므로, 페이지가 바뀌면 저절로 닫힌다.
  // (경로가 바뀔 때 effect에서 닫으면 렌더가 한 번 더 일어나 린트 규칙에 걸린다)
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;

  // 바깥 클릭 · Esc로 닫기
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpenedOn(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenedOn(null);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative flex items-center ">
      {/* 글자와 화살표가 하나의 버튼이라 hover·클릭이 같이 움직인다 */}
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpenedOn(open ? null : pathname)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="projects-menu"
        className={`flex cursor-pointer items-center gap-4 hover:text-foreground ${open ? "text-foreground" : ""}`}
      >
        Projects
        <ChevronDown
          size={14}
          strokeWidth={2}
          aria-hidden
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <ul
          id="projects-menu"
          className="absolute left-1/2 top-full z-30 mt-12 w-[280px] -translate-x-1/2 rounded-8 border border-constant-base-300 bg-background p-8 shadow-md"
        >
          {projects.map((p) => {
            const href = `/projects/${p.slug}`;
            const current = pathname === href;
            return (
              <li key={p.slug}>
                <Link
                  href={href}
                  onClick={() => setOpenedOn(null)}
                  aria-current={current ? "page" : undefined}
                  className={`block rounded-8 px-12 py-8 font-body-md-medium hover:bg-constant-base-100 ${
                    current
                      ? "text-constant-black"
                      : "text-constant-base-800 hover:text-constant-black"
                  }`}
                >
                  {p.title.replace(/\n/g, " ")}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
