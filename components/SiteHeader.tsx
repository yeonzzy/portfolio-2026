"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ProjectsMenu } from "./ProjectsMenu";

/*
 * 사이트 헤더 + 프로젝트 상세 페이지 섹션 탭(요약 / 결과 / 문제 및 설계 과정 …)을 한 파일, 한 요소로 둔다.
 *
 * - 위 줄(높이 64): 로고, Projects, About. 모든 페이지 공통.
 * - 아래 줄(높이 44): 섹션 탭. /projects/* 와 /about 페이지에서 나타난다.
 *   - /projects/*: 본문(article) 안의 h2를 찾아 목록을 만들므로 MDX를 고치지 않아도 모든 프로젝트 글에 적용된다.
 *   - /about: 본문에서 data-nav-label 속성이 붙은 요소를 찾고, 그 값을 탭 이름으로 쓴다.
 *     (여러 섹션을 한 탭으로 묶을 수 있도록 h2 대신 속성으로 정한다)
 *   스크롤 위치에 따라 현재 섹션을 강조하고, 누르면 그 섹션으로 부드럽게 이동한다.
 * - 두 줄은 같은 <header> 안에 있어 배경·테두리·그림자·스크롤 고정이 하나로 동작한다.
 *
 * 홈 슬라이드(HomeSlider의 HEADER_HEIGHT)가
 * 아래 높이 값에 맞물려 있다. 바꾸면 같이 바꿔야 한다.
 */
const HEADER_HEIGHT = 64;
const NAV_HEIGHT = 44;
const SCROLL_GAP = 24;

type Item = { id: string; label: string };
// 본문 h2 요소. 본문이 아직 하이드레이션 중일 수 있어 요소에 id·style을 쓰지 않고 여기서만 들고 있는다.
type Elements = Map<string, HTMLElement>;

export function SiteHeader() {
  // trailingSlash 설정 때문에 경로 끝에 /가 붙어 올 수 있어 떼고 비교한다
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const hasTabs = pathname.startsWith("/projects/") || pathname === "/about";
  const { items, activeId, go } = useSectionTabs(pathname, hasTabs);

  return (
    // 아래 테두리는 ::after로 그려서 높이(64)에 포함되지 않게 한다.
    // 섹션 탭이 있는 페이지(/projects/*, /about)에서는 테두리를 base-400으로 바꾸고 그림자를 더한다.
    <header className={`sticky top-0 z-20 bg-background/90 backdrop-blur transition-[background-color,box-shadow] duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-constant-base-300 after:transition-colors after:content-[''] ${
        hasTabs ? "shadow-md after:!bg-constant-base-400" : ""
      }`}>
      {/* 탭 줄이 있을 때는 로고 줄과 탭 줄 사이에 화면 양 끝까지 가는 선을 둔다 (nav가 아니라 이 바깥 div에 둬야 끝까지 간다) */}
      <div className={hasTabs ? "border-b border-constant-base-300" : undefined}>
        <nav className="mx-auto flex h-64 max-w-1024 items-center justify-between px-24">
          <Link
            href="/"
            className="font-body-lg-semibold text-[rgb(var(--brand-logo,var(--foreground)))]"
          >
            김연지
          </Link>
          <div className="flex gap-24 font-body-md-medium text-muted-foreground">
            <ProjectsMenu />
            <Link href="/about" className="hover:text-foreground">
              About
            </Link>
          </div>
        </nav>
      </div>

      {hasTabs && (
        // 목록이 채워지기 전에도 자리를 잡아 두어, 나타날 때 본문이 밀리지 않게 한다.
        // 폭·좌우 여백을 위 줄과 같게 맞춰 로고와 첫 탭의 왼쪽 선이 일치한다.
        <div className="h-[44px]">
          {items.length > 0 && (
            <nav
              aria-label="섹션 이동"
              className="mx-auto h-full max-w-1024 px-24"
            >
              <ul className="flex h-full gap-24 overflow-x-auto">
                {items.map((item) => {
                  const active = item.id === activeId;
                  return (
                    <li key={item.id} className="shrink-0">
                      <a
                        href={`#${item.id}`}
                        onClick={go(item.id)}
                        aria-current={active ? "location" : undefined}
                        className={`flex h-full items-center whitespace-nowrap font-body-md-medium transition-colors ${
                          active
                            ? "text-constant-black"
                            : "text-muted-foreground hover:text-constant-black"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
        </div>
      )}
    </header>
  );
}

/* 섹션 요소 수집, 현재 섹션 계산, 클릭 이동 */
function useSectionTabs(pathname: string, enabled: boolean) {
  const [items, setItems] = useState<Item[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const elements = useRef<Elements>(new Map());

  // 본문 h2 수집. 헤더는 페이지를 옮겨도 유지되므로 경로가 바뀔 때마다 다시 모은다.
  // 본문이 늦게 그려질 수 있어, 못 찾으면 잠깐 동안 다시 시도한다.
  useEffect(() => {
    // 탭이 없는 페이지에서는 아무것도 하지 않는다. 남아 있는 목록은 아래 return에서 감춘다
    // (effect 안에서 바로 setState로 비우면 렌더가 한 번 더 일어난다)
    if (!enabled) return;
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const collect = () => {
      // 스트리밍 렌더링 중에는 같은 본문이 숨김 영역([hidden])에 한 번 더 있을 수 있어 제외하고,
      // 같은 제목이 겹쳐 나오지 않게 중복도 거른다.
      const seen = new Set<string>();
      const useLabels = pathname === "/about";
      const labelOf = (el: HTMLElement) =>
        (useLabels ? el.dataset.navLabel : el.textContent)?.trim() ?? "";
      const headings = Array.from(
        document.querySelectorAll<HTMLElement>(
          useLabels ? "main [data-nav-label]" : "article h2",
        ),
      ).filter((el) => {
        const label = labelOf(el);
        if (!label || el.closest("[hidden]") || seen.has(label)) return false;
        seen.add(label);
        return true;
      });
      if (headings.length === 0 && tries++ < 20) {
        timer = setTimeout(collect, 100);
        return;
      }
      // 본문 요소(id, style)는 건드리지 않는다. 헤더가 본문보다 먼저 하이드레이션되어 불일치 오류가 나기 때문이다.
      elements.current = new Map();
      const next = headings.map((el, i) => {
        const id = `section-${i + 1}`;
        elements.current.set(id, el);
        return { id, label: labelOf(el) };
      });
      setItems(next);
      setActiveId(next[0]?.id ?? "");
    };
    collect();
    return () => clearTimeout(timer);
  }, [pathname, enabled]);

  // 스크롤 위치 → 현재 섹션 (헤더 아래 화면 위쪽 1/5 지점을 지난 마지막 h2)
  useEffect(() => {
    if (items.length === 0) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = HEADER_HEIGHT + NAV_HEIGHT + window.innerHeight * 0.2;
      let current = items[0].id;
      for (const item of items) {
        const el = elements.current.get(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = item.id;
      }
      // 페이지 맨 아래에서는 마지막 섹션을 강조한다
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        current = items[items.length - 1].id;
      }
      setActiveId(current);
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
  }, [items]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = elements.current.get(id);
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    // 제목이 헤더(위 줄 + 탭 줄) 밑에 가려지지 않게 그만큼 위에서 멈춘다
    const top =
      el.getBoundingClientRect().top +
      window.scrollY -
      (HEADER_HEIGHT + NAV_HEIGHT + SCROLL_GAP);
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  return {
    items: enabled ? items : [],
    activeId: enabled ? activeId : "",
    go,
  };
}
