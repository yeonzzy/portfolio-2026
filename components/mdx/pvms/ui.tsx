import Image from "next/image";
import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { AiFillCloseCircle, AiOutlinePlus } from "react-icons/ai";
import { IoBarChart, IoChatbubbleEllipsesOutline, IoGlobeOutline, IoHome, IoLayers, IoMailOutline, IoNotificationsOutline, IoSearch, IoSettingsOutline } from "react-icons/io5";
import { LuPanelLeft } from "react-icons/lu";
import { MdKeyboardArrowDown, MdMoreVert } from "react-icons/md";
import { VscArrowLeft } from "react-icons/vsc";
import { RiApps2Fill, RiMenu3Fill } from "react-icons/ri";
import sparkles from "./assets/sparkles.png";

/** 1920px 기준 화면을 그대로 만들고 PvmsScale 이 축소한다. 값은 모두 px 기준. */

export const toneClass = {
  blue: "bg-[#cfe2ff] text-[#0d6efd]",
  red: "bg-[#ffdcdc] text-[#ff5252]",
  green: "bg-[#dbefdc] text-[#4caf50]",
  gray: "bg-[#f2f2f2] text-[#6b6b6b]",
  orange: "bg-[#fee8cc] text-[#fb8c00]",
  purple: "bg-[#e7e3ff] text-[#8672fd]",
  pink: "bg-[#fcdcec] text-[#e0408c]",
} as const;
export type Tone = keyof typeof toneClass;

export function Chip({ tone, children, size = 11 }: { tone: Tone; children: ReactNode; size?: number }) {
  return (
    <span
      className={`inline-flex items-center rounded-[4px] px-[4px] font-medium leading-[17px] ${toneClass[tone]}`}
      style={{ fontSize: size }}
    >
      {children}
    </span>
  );
}

/** 성 → 영문 이니셜 (홍길동 → H) */
const surnameInitial: Record<string, string> = {
  김: "K", 이: "L", 박: "P", 최: "C", 정: "J", 강: "K", 조: "J", 윤: "Y", 장: "J", 임: "L", 한: "H", 오: "O", 서: "S", 신: "S",
  권: "K", 황: "H", 안: "A", 송: "S", 류: "R", 전: "J", 홍: "H", 고: "K", 문: "M", 양: "Y", 손: "S", 배: "B", 백: "B", 허: "H",
  유: "Y", 남: "N", 심: "S", 노: "N", 하: "H", 곽: "K", 성: "S", 차: "C", 주: "J", 우: "W", 구: "K", 민: "M",
};
export const initialOf = (name: string) => surnameInitial[name[0]] ?? name[0].toUpperCase();

/** Figma Avatar (Type=Fallback) : 회색 원 + 영문 이니셜. Small 24 · Medium 32 · Large 40 */
const avatarSize = {
  24: { text: "text-[11px] leading-[17px] tracking-[0px]", badge: "bottom-0 right-0" },
  32: { text: "text-[12px] leading-[18px] tracking-[-0.32px]", badge: "bottom-px right-px" },
  40: { text: "text-[14px] leading-[21px] tracking-[-0.32px]", badge: "bottom-[3px] right-[3px]" },
} as const;

export function Avatar({ name, size = 24, badge = false }: { name: string; size?: keyof typeof avatarSize; badge?: boolean }) {
  const v = avatarSize[size];
  return (
    <span
      data-slot="avatar"
      className="relative flex shrink-0 items-center justify-center rounded-full bg-[#f2f3f5]"
      style={{ width: size, height: size }}
    >
      <span aria-hidden className={`text-center font-normal text-[#6b768c] ${v.text}`}>
        {initialOf(name)}
      </span>
      {badge && <i data-slot="avatar-badge" className={`absolute h-[8px] w-[8px] rounded-full bg-[#4caf50] ${v.badge}`} />}
    </span>
  );
}

const sideItems: { key: SideKey; label: string; Icon: IconType }[] = [
  { key: "home", label: "홈", Icon: IoHome },
  { key: "mine", label: "내 프로젝트 관리", Icon: IoLayers },
  { key: "all", label: "프로젝트 관리", Icon: RiApps2Fill },
  { key: "dash", label: "대시보드", Icon: IoBarChart },
];

export type SideKey = "home" | "mine" | "all" | "dash" | "theme";

/** 회사 CI 대신 쓰는 중립 심볼 (45 × 42) */
function LogoMark() {
  return (
    <svg width="45" height="42" viewBox="0 0 45 42" aria-hidden className="shrink-0">
      <rect x="0" y="0" width="20" height="19" rx="4" fill="#54c2f0" />
      <rect x="24" y="0" width="21" height="19" rx="4" fill="#176cb5" />
      <rect x="0" y="23" width="20" height="19" rx="4" fill="#6f93cc" />
      <rect x="24" y="23" width="21" height="19" rx="4" fill="#0094dd" />
    </svg>
  );
}

/** Figma Sidebar : w331 · pt12 px16 · 로고 블록과 메뉴 사이 24 · 메뉴 간격 4 */
export function Sidebar({ active }: { active: SideKey }) {
  const item = (on: boolean) =>
    `flex h-[54px] w-full items-center rounded-[6px] px-[16px] py-[12px] text-[20px] leading-[30px] tracking-[-0.32px] ${
      on ? "bg-[#cfe5fc] font-medium text-[#097bed]" : "bg-white text-[#6b768c]"
    }`;
  return (
    <aside className="absolute left-0 top-0 h-full w-[332px] border-r border-[#cfd3dd] bg-white">
      <div className="flex flex-col gap-[24px] px-[16px] pt-[12px]">
        <div className="flex flex-col gap-[18px]">
          <div className="flex items-center gap-[8px]">
            <LogoMark />
            <div className="whitespace-nowrap">
              <p className="text-[28px] font-bold leading-[42px] tracking-[-0.48px] text-[#212121]">Sample PM</p>
              <p className="text-[12px] font-medium leading-[18px] tracking-[-0.32px] text-[#949daf]">Project Management System</p>
            </div>
          </div>
          <div className="flex h-[40px] w-full items-center justify-center gap-[8px] rounded-[6px] bg-[#097bed] px-[16px] py-[8px] text-[16px] leading-[24px] tracking-[-0.32px] text-white">
            <AiOutlinePlus size={16} />
            새 프로젝트 생성
          </div>
        </div>
        <ul className="flex flex-col gap-[4px]">
          {sideItems.map(({ key, label, Icon }) => (
            <li key={key} className={`${item(active === key)} gap-[12px]`}>
              <Icon size={26} className="shrink-0" />
              {label}
            </li>
          ))}
          <li>
            <div className={`${item(false)} justify-between`}>
              <span className="flex items-center gap-[12px]">
                <RiMenu3Fill size={26} />
                표준 관리
              </span>
              <MdKeyboardArrowDown size={24} />
            </div>
            <ul className="flex flex-col gap-[6px]">
              {["템플릿 관리", "테마 관리", "위젯 관리"].map((label) => (
                <li key={label} className={item(label === "테마 관리" && active === "theme")}>
                  {label}
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </div>
    </aside>
  );
}

function Dot() {
  return <i aria-hidden className="absolute right-[-1px] top-[-1px] h-[7px] w-[7px] rounded-full border border-white bg-[#ff5252]" />;
}

/** Figma Header : h54 · px8 py10 · 검색창 w400 · 오른쪽 그룹 간격 20 */
export function Header() {
  const icons: { Icon: IconType; dot?: boolean }[] = [
    { Icon: IoChatbubbleEllipsesOutline, dot: true },
    { Icon: IoNotificationsOutline, dot: true },
    { Icon: IoMailOutline },
    { Icon: IoSettingsOutline },
    { Icon: IoGlobeOutline },
  ];
  return (
    <header className="absolute left-[332px] top-0 flex h-[54px] w-[1588px] items-center justify-between border-b border-[#cfd3dd] bg-white px-[8px] py-[10px]">
      <span className="flex items-center rounded-[4px] px-[4px] py-[2px] text-[#6b768c]">
        <LuPanelLeft size={20} />
      </span>
      <div className="flex w-[400px] items-center justify-between rounded-[10px] border border-[#cc95c0] bg-white py-[6px] pl-[12px] pr-[8px]">
        <span className="flex items-center gap-[6px] text-[12px] leading-[18px] tracking-[-0.32px] text-[#b7becd]">
          <IoSearch size={9} className="text-[#6b768c]" />
          프로젝트 · 업무 · 파일검색
        </span>
        <span className="flex items-center gap-[6px]">
          <AiFillCloseCircle size={12} className="text-[#cfd3dd]" />
          <span className="flex h-[17px] items-center rounded-[4px] border border-[#e6e9ef] bg-[#f6f7f8] px-[4px] text-[11px] leading-[17px] text-[#949daf]">
            Win + K
          </span>
        </span>
      </div>
      <div className="flex items-center gap-[20px]">
        <span className="flex items-center justify-center gap-[10px] rounded-full bg-[#f6f7f8] px-[16px] py-[8px] text-[12px] font-medium leading-[18px] tracking-[-0.32px] text-[#212121]">
          <Image src={sparkles} alt="" width={20} height={20} />
          AI 어시스턴트
        </span>
        {icons.map(({ Icon, dot }, i) => (
          <span key={i} className="relative block text-[#6b768c]">
            <Icon size={20} />
            {dot && <Dot />}
          </span>
        ))}
        <Avatar name="김연지" size={24} />
      </div>
    </header>
  );
}

/** 화면 1장: 사이드바 + 헤더 + 본문 영역. 본문은 left 332 / top 54 기준 */
export function Screen({
  height,
  active,
  children,
  bg = "#f6f7f8",
}: {
  height: number;
  active: SideKey;
  children: ReactNode;
  bg?: string;
}) {
  return (
    <div className="relative w-[1920px] text-[#212121]" style={{ height, background: bg }}>
      <div className="absolute left-[332px] top-[54px] w-[1588px]" style={{ height: height - 54 }}>
        {children}
      </div>
      <Sidebar active={active} />
      <Header />
    </div>
  );
}

export const projectTabs = ["대시보드", "일정", "업무", "게시판", "채팅", "산출물", "멤버"] as const;

/** 프로젝트 상세 공통: 제목 줄 + 탭이 있는 흰 카드. gap = 탭과 본문 사이 간격 (Figma : 일정 · 업무 16, 채팅 · 멤버 10) */
export function ProjectShell({
  tab,
  height,
  gap = 16,
  children,
}: {
  tab: (typeof projectTabs)[number];
  height: number;
  gap?: number;
  children: ReactNode;
}) {
  const badge = "flex h-[25px] items-center px-[6px] py-[2px] text-[14px] font-medium leading-[21px] tracking-[-0.32px]";
  return (
    <Screen height={height} active="all">
      <div className="px-[20px] pt-[20px]">
        <div className="flex items-center gap-[10px] pl-[10px]">
          <VscArrowLeft size={24} className="shrink-0 text-[#212121]" />
          <h3 className="text-[26px] font-semibold leading-[39px] tracking-[-0.32px] text-[#212121]">차세대 ERP 구축</h3>
          <span className={`${badge} rounded-[4px] bg-[#cfe2ff] text-[#0d6efd]`}>진행중</span>
          <span className={`${badge} rounded-[6px] border border-[#9e8efd] bg-[#e7e3ff] text-[#8672fd]`}>D-218</span>
          <span className={`${badge} rounded-full border border-[#6b6b6b] bg-white text-[#6b6b6b]`}>M2설계</span>
          <span className="ml-auto mr-[10px] grid h-[34px] w-[34px] place-items-center rounded-[5px] border border-[#949daf] bg-white text-[#212121]">
            <MdMoreVert size={14} />
          </span>
        </div>
        <p className="mt-[4px] pl-[42px] text-[14px] leading-[21px] tracking-[-0.32px] text-[#6b768c]">
          PM : 홍길동 <b className="font-bold text-[#b7becd]">|</b> 고객사 : 고객사 A <b className="font-bold text-[#b7becd]">|</b> 기간 : 2026-01-01 ~ 2026-12-31
        </p>
        <div className="mt-[20px] rounded-[10px] border border-[#cfd3dd] bg-white p-[20px]" style={{ minHeight: height - 54 - 124 - 20 }}>
          <div className="flex h-[40px]">
            {projectTabs.map((t) => (
              <span
                key={t}
                className={`relative flex h-[40px] items-center px-[16px] text-[16px] leading-[24px] tracking-[-0.32px] ${
                  t === tab ? "font-semibold text-[#097bed]" : "font-medium text-[#6b768c]"
                }`}
              >
                {t}
                {t === tab && <i className="absolute bottom-0 left-0 h-[2px] w-full bg-[#097bed]" />}
              </span>
            ))}
          </div>
          <div style={{ marginTop: gap }}>{children}</div>
        </div>
      </div>
    </Screen>
  );
}
