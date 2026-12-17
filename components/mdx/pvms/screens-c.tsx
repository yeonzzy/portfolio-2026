import type { CSSProperties, ReactNode } from "react";
import type { IconType } from "react-icons";
import { AiFillCloseCircle } from "react-icons/ai";
import { IoClose, IoDiamondOutline, IoSearch } from "react-icons/io5";
import { MdAreaChart, MdCheck, MdGroups, MdOutlineMoney, MdOutlineWatchLater, MdShowChart, MdWarningAmber } from "react-icons/md";
import {
  RiBarChartFill,
  RiCoinsFill,
  RiListOrdered,
  RiMapPinUserFill,
  RiPaintFill,
  RiShieldUserLine,
  RiUserSettingsLine,
} from "react-icons/ri";
import { SiTarget } from "react-icons/si";
import { VscBell } from "react-icons/vsc";
import { Screen } from "./ui";

/* ───────────────────────── 공통 조각 ───────────────────────── */

const tr = "tracking-[-0.32px]";

/** Figma Text Button (h34 · px14 · r5 · 14px) */
function Btn({ children, primary }: { children: ReactNode; primary?: boolean }) {
  return (
    <span
      className={`flex h-[34px] min-w-[52px] items-center justify-center rounded-[5px] px-[14px] text-[14px] leading-[21px] ${tr} ${
        primary ? "bg-[#097bed] text-white" : "border border-[#949daf] bg-white text-[#212121]"
      }`}
    >
      {children}
    </span>
  );
}

/** Figma Modal Header (pl34 · pr24 · py10 · 제목 22/33 · 설명 16/24 · 닫기 24) */
function ModalHeader({ title, desc }: { title: string; desc: string }) {
  return (
    <div className={`flex shrink-0 items-center justify-between border-b border-[#cfd3dd] bg-white py-[10px] pl-[34px] pr-[24px] ${tr}`}>
      <div>
        <p className="text-[22px] font-semibold leading-[33px] text-[#212121]">{title}</p>
        <p className="text-[16px] leading-[24px] text-[#6b768c]">{desc}</p>
      </div>
      <IoClose size={24} className="shrink-0 text-[#212121]" />
    </div>
  );
}

/** PRO 그라디언트 테두리(연하게) */
const proBorder: CSSProperties = {
  border: "1px solid transparent",
  background:
    "linear-gradient(#fff,#fff) padding-box, linear-gradient(110.9deg, rgba(214,51,132,.45) 0%, rgba(158,142,253,.45) 77%, rgba(110,223,246,.45) 176%) border-box",
};
const proFill = "linear-gradient(110.9deg, #d63384 0.3%, #9e8efd 77%, #6edff6 176%)";

/* ───────────────────────── 테마 관리 ───────────────────────── */

type Badge = { bg: string; fg: string; r: number };
const kindBadge: Record<string, Badge> = {
  Default: { bg: "#f2f2f2", fg: "#6b6b6b", r: 5 },
  계절: { bg: "#e7e3ff", fg: "#8672fd", r: 4 },
  이벤트: { bg: "#f7d6e6", fg: "#d63384", r: 4 },
  자연: { bg: "#dbefdc", fg: "#4caf50", r: 5 },
  다크: { bg: "#6b6b6b", fg: "#ffffff", r: 5 },
};

const base3 = ["#f6f7f8", "#cfd3dd", "#6b768c"];
type Theme = { n: string; kind: keyof typeof kindBadge; desc: string; g: string; dots: string[]; on?: boolean };
const themes: Theme[] = [
  { n: "기본 테마", kind: "Default", desc: "가장 기본이 되는 테마로 초기 설정값으로 적용됩니다.", g: "linear-gradient(159.7deg,#fff3cd 0.6%,#9eccfa 50.3%,#f7d6e6 100%)", dots: [...base3, "#9eccfa", "#097bed"], on: true },
  { n: "봄", kind: "계절", desc: "핑크 파스텔 톤의 봄 테마로 적용됩니다.", g: "linear-gradient(122.2deg,#f6f7f8 0.6%,#e685b5 100%)", dots: [...base3, "#e685b5", "#d63384"] },
  { n: "여름", kind: "계절", desc: "그린/시안 파스텔 톤의 여름 테마로 적용됩니다.", g: "linear-gradient(123.2deg,#f6f7f8 0.6%,#b7dfb9 50.3%,#0dcaf0 100%)", dots: [...base3, "#81c784", "#0dcaf0"] },
  { n: "가을", kind: "계절", desc: "엘로우/오렌지 파스텔 톤의 가을 테마로 적용됩니다.", g: "linear-gradient(123.2deg,#f6f7f8 0.6%,#ffda6a 50.3%,#fb8c00 100%)", dots: [...base3, "#ffda6a", "#fb8c00"] },
  { n: "겨울", kind: "계절", desc: "시안/그레이 파스텔 톤의 겨울 테마로 적용됩니다.", g: "linear-gradient(123deg,#f6f7f8 0.6%,#9eeaf9 50.3%,#a6a6a6 100%)", dots: [...base3, "#ffda6a", "#fb8c00"] },
  { n: "크리스마스", kind: "이벤트", desc: "레드/그린의 크리스마스 테마로 적용됩니다.", g: "linear-gradient(123deg,#f6f7f8 0.6%,#ff5252 50.3%,#4caf50 100%)", dots: [...base3, "#ff5252", "#4caf50"] },
  { n: "할로윈", kind: "이벤트", desc: "주황/보라의 할로윈 테마로 적용됩니다.", g: "linear-gradient(123deg,#f6f7f8 0.6%,#fb8c00 50.3%,#6f42c1 100%)", dots: [...base3, "#fb8c00", "#6f42c1"] },
  { n: "바다", kind: "자연", desc: "시안/틸/딥블루 톤의 바다 테마로 적용됩니다.", g: "linear-gradient(123deg,#f6f7f8 0.6%,#9eeaf9 25.4%,#20c997 50.3%,#052c65 100%)", dots: [...base3, "#6edff6", "#20c997", "#052c65"] },
  { n: "우주", kind: "다크", desc: "블루/퍼플 톤의 우주 테마로 적용됩니다.", g: "linear-gradient(122.2deg,#f6f7f8 0.6%,#9ec5fe 25.4%,#6f42c1 75.2%,#052c65 100%)", dots: [...base3, "#9ec5fe", "#6f42c1", "#2b1d4f"] },
];

/** 썸네일 안의 화면 모형 (Figma Group 4 : left 8% · top 26 · w 44.4% · h 99) */
function Mock() {
  return (
    <div className="absolute left-[8%] top-[26px] flex h-[99px] w-[44.4%] gap-[6%]">
      <i className="h-full w-[23%] rounded-[6.4px] bg-white/60" />
      <div className="flex flex-1 gap-[6%] pt-[10px]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-1 flex-col gap-[6.7px]">
            <i className="h-[16px] rounded-[6.4px] bg-white/90" />
            <i className="h-[56px] rounded-[6.4px] bg-white/90" />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Figma Switch (44 × 24) */
function Switch({ on }: { on?: boolean }) {
  return (
    <i className={`relative block h-[24px] w-[44px] shrink-0 rounded-full ${on ? "bg-[#097bed]" : "bg-[#e6e9ef]"}`}>
      <b
        className={`absolute top-[2px] h-[20px] w-[20px] rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.25)] ${on ? "right-[2px]" : "left-[2px]"}`}
      />
    </i>
  );
}

function ThemeCard({ t }: { t: Theme }) {
  const b = kindBadge[t.kind];
  return (
    <div className={`flex flex-col ${tr}`}>
      <div className="relative h-[143px] rounded-t-[20px] border border-b-0 border-[#cfd3dd]" style={{ background: t.g }}>
        <Mock />
      </div>
      <div className="flex flex-col gap-[14px] rounded-b-[20px] border border-t-0 border-[#cfd3dd] bg-white px-[18px] py-[20px]">
        <div className="flex flex-col gap-[16px] border-b border-[#cfd3dd] pb-[18px]">
          <div className="flex flex-col gap-[4px]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-[10px]">
                <span className="text-[18px] font-semibold leading-[27px] text-[#212121]">{t.n}</span>
                <span
                  className="flex h-[22px] items-center px-[6px] text-[12px] font-medium leading-[18px]"
                  style={{ background: b.bg, color: b.fg, borderRadius: b.r }}
                >
                  {t.kind}
                </span>
              </div>
              <Switch on={t.on} />
            </div>
            <p className="text-[14px] leading-[21px] text-[#6b768c]">{t.desc}</p>
          </div>
          <div className="flex gap-[6px]">
            {t.dots.map((c, i) => (
              <i key={i} className="h-[16px] w-[16px] rounded-full" style={{ background: c }} />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-[4px] rounded-[6px] px-[6px] py-[2px]">
            <span className="text-[16px] leading-[24px]">👀</span>
            <b className="text-[14px] font-bold leading-[21px] text-[#097bed]">28명</b>
            <span className="text-[14px] font-medium leading-[21px] text-[#6b768c]">사용중</span>
          </span>
          <Btn>편집</Btn>
        </div>
      </div>
    </div>
  );
}

export function ThemeScreen() {
  const tabs: [string, number][] = [["전체", 14], ["기본", 1], ["계절", 4], ["이벤트", 4], ["자연", 2], ["다크", 2]];
  return (
    <Screen height={1329} active="theme">
      <div className={`px-[25px] pt-[22px] ${tr}`}>
        <div className="flex h-[64px] items-center justify-between">
          <div className="flex flex-col gap-[4px]">
            <h3 className="text-[26px] font-semibold leading-[39px] text-[#212121]">테마 관리</h3>
            <p className="text-[14px] leading-[21px] text-[#6b768c]">시스템의 홈 테마를 등록·관리합니다.</p>
          </div>
          <div className="flex gap-[6px] text-[16px] leading-[24px]">
            <span className="flex h-[40px] min-w-[60px] items-center justify-center rounded-[6px] border border-[#097bed] bg-white px-[16px] text-[#097bed]">등록</span>
            <span className="flex h-[40px] min-w-[60px] items-center justify-center rounded-[6px] bg-[#097bed] px-[16px] text-white">저장</span>
          </div>
        </div>
        <div className="mt-[20px] inline-flex rounded-[6px] bg-[#e7f2fd] p-[6px]">
          {tabs.map(([t, n]) => {
            const on = t === "전체";
            return (
              <span
                key={t}
                className={`flex items-center gap-[4px] rounded-[4px] px-[16px] py-[8px] text-[16px] leading-[24px] ${
                  on ? "bg-white font-semibold text-[#097bed]" : "font-medium text-[#6b768c]"
                }`}
              >
                {t}
                <i
                  className={`flex h-[17px] items-center rounded-full px-[4px] text-[11px] font-medium not-italic leading-[17px] tracking-normal ${
                    on ? "bg-[#0d6efd] text-white" : "bg-[#cfe2ff] text-[#0d6efd]"
                  }`}
                >
                  {n}
                </i>
              </span>
            );
          })}
        </div>
        <div className="mt-[21px] grid grid-cols-4 gap-x-[20px] gap-y-[21px]">
          {themes.map((t) => (
            <ThemeCard key={t.n} t={t} />
          ))}
        </div>
      </div>
    </Screen>
  );
}

/* ───────────────────────── 홈 - 위젯 추가 모달 ───────────────────────── */

const cat = {
  표준: { fg: "#097bed", bg: "#e7f2fd" },
  WORK: { fg: "#8672fd", bg: "#e7e3ff" },
  PEOPLE: { fg: "#d63384", bg: "#f7d6e6" },
  MONEY: { fg: "#fb8c00", bg: "#fee8cc" },
} as const;

type Widget = { c: keyof typeof cat; n: string; d: string; Icon: IconType; state: "used" | "selected" | "pro" };
const widgets: Widget[] = [
  { c: "표준", n: "프로젝트 현황판", d: "미니간트 + 진척률", Icon: RiBarChartFill, state: "used" },
  { c: "표준", n: "마일스톤 타임라인", d: "단계별 진행 상황", Icon: SiTarget, state: "used" },
  { c: "표준", n: "리스크 · 이슈 TOP", d: "심각도 정렬 + 카운트", Icon: MdWarningAmber, state: "used" },
  { c: "표준", n: "단계별 카운트", d: "백로그 · 진행 · 검토 · 완료", Icon: RiListOrdered, state: "selected" },
  { c: "WORK", n: "번다운 차트", d: "잔여 작업 추세", Icon: MdShowChart, state: "pro" },
  { c: "WORK", n: "마감 임박", d: "잔여 작업 추세", Icon: MdOutlineWatchLater, state: "pro" },
  { c: "PEOPLE", n: "팀 가동률 히트맵", d: "5×5 매트릭스", Icon: RiMapPinUserFill, state: "pro" },
  { c: "PEOPLE", n: "인력 분포", d: "부서 · 역할별 인원", Icon: MdGroups, state: "pro" },
  { c: "PEOPLE", n: "핵심 인재 위험", d: "이탈 위험 인재 알림", Icon: RiShieldUserLine, state: "pro" },
  { c: "MONEY", n: "예산 VS 집행률", d: "프로젝트별 예산 비교", Icon: MdOutlineMoney, state: "pro" },
  { c: "MONEY", n: "비용 추이 시계열", d: "월별 비용 추이 변화", Icon: MdAreaChart, state: "pro" },
  { c: "MONEY", n: "사업부별 ROI", d: "ROI 분포 · 매출 합산", Icon: RiCoinsFill, state: "pro" },
];

function WidgetCard({ w }: { w: Widget }) {
  const k = cat[w.c];
  const frame =
    w.state === "selected"
      ? "border-[3px] border-[#9eccfa]"
      : w.state === "used"
        ? "border border-[#cfd3dd]"
        : "";
  return (
    <div
      className={`flex h-[120px] flex-col justify-between rounded-[10px] bg-white p-[10px] ${frame} ${tr}`}
      style={w.state === "pro" ? proBorder : undefined}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-[10px]">
          <span className="flex h-[40px] w-[40px] items-center justify-center rounded-[5px]" style={{ background: k.bg, color: k.fg }}>
            <w.Icon size={30} />
          </span>
          <div>
            <p className="text-[14px] font-bold leading-[21px]" style={{ color: k.fg }}>
              {w.c}
            </p>
            <p className="text-[16px] font-semibold leading-[24px] text-[#212121]">{w.n}</p>
          </div>
        </div>
        {w.state === "used" && (
          <span className="flex h-[22px] items-center gap-[6px] rounded-[5px] bg-[#dbefdc] px-[6px] text-[12px] font-medium leading-[18px] text-[#2e6930]">
            <MdCheck size={14} />
            사용중
          </span>
        )}
        {w.state === "selected" && (
          <span className="flex h-[24px] w-[24px] items-center justify-center">
            <i className="flex h-[22px] w-[22px] items-center justify-center rounded-[3px] bg-[#097bed] text-white">
              <MdCheck size={18} />
            </i>
          </span>
        )}
        {w.state === "pro" && (
          <span
            className="flex items-center gap-[6px] rounded-[4px] px-[8px] py-[2px] text-[11px] font-bold leading-[17px] tracking-normal text-white"
            style={{ backgroundImage: proFill }}
          >
            <IoDiamondOutline size={12} />
            PRO Plan
          </span>
        )}
      </div>
      <p className="text-[14px] leading-[21px] text-[#6b768c]">{w.d}</p>
    </div>
  );
}

export function WidgetModal() {
  const chips = ["전체", "표준", "WORK", "PEOPLE", "MONEY"];
  return (
    <div className="flex h-[780px] w-[1200px] flex-col overflow-hidden rounded-[20px] border border-[#cfd3dd] bg-white text-[#212121]">
      <ModalHeader title="위젯 추가" desc="대시보드를 구성할 위젯을 추가해주세요." />
      <div className="flex flex-1 items-center justify-center bg-[#f6f7f8] px-[24px] py-[20px]">
        <div className={`flex w-[1141px] flex-col gap-[24px] ${tr}`}>
          <div className="flex items-center justify-between">
            <div className="flex w-[321px] items-center justify-between rounded-[8px] border border-[#cfd3dd] bg-white p-[8px]">
              <span className="flex items-center gap-[6px] px-[4px] text-[16px] leading-[24px] text-[#b7becd]">
                <IoSearch size={12} className="text-[#949daf]" />
                위젯을 검색하세요.
              </span>
              <AiFillCloseCircle size={16} className="text-[#949daf]" />
            </div>
            <div className="flex items-center gap-[4px]">
              {chips.map((t, i) => (
                <span
                  key={t}
                  className={`flex h-[29px] items-center rounded-[4px] bg-white px-[10px] text-[14px] font-medium leading-[21px] ${
                    i === 0 ? "border border-[#097bed] text-[#097bed]" : i === 1 ? "border border-[#cfd3dd] text-[#6b768c]" : "text-[#6b768c]"
                  }`}
                  style={i > 1 ? proBorder : undefined}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-x-[12px] gap-y-[15px]">
            {widgets.map((w) => (
              <WidgetCard key={w.n} w={w} />
            ))}
          </div>
        </div>
      </div>
      <div className={`flex shrink-0 items-center justify-between border-t border-[#cfd3dd] bg-white px-[24px] py-[20px] ${tr}`}>
        <span className="flex items-center gap-[4px]">
          <i className="flex h-[25px] items-center rounded-[4px] bg-[#0d6efd] px-[6px] text-[14px] font-medium not-italic leading-[21px] text-white">1</i>
          <span className="text-[16px] font-semibold leading-[24px] text-[#097bed]">개의 위젯이 추가됩니다.</span>
        </span>
        <span className="flex gap-[6px]">
          <Btn>취소</Btn>
          <Btn primary>저장</Btn>
        </span>
      </div>
    </div>
  );
}

/* ───────────────────────── 설정 - 테마 설정 모달 ───────────────────────── */

export function ThemeSettingModal() {
  const menu: { t: string; Icon: IconType }[] = [
    { t: "프로필 설정", Icon: RiUserSettingsLine },
    { t: "알림 설정", Icon: VscBell },
    { t: "테마 설정", Icon: RiPaintFill },
  ];
  const tabs: [string, number][] = [["전체", 2], ["라이트", 1], ["다크", 1]];
  const cards = [
    {
      n: "기본 테마",
      d: "가장 기본이 되는 테마로 초기 설정값으로 적용됩니다.",
      g: "linear-gradient(104deg,#fff3cd 0.6%,#9eccfa 50.3%,#f7d6e6 100%)",
      badges: (
        <>
          <span className="flex h-[17px] items-center rounded-[4px] bg-[#cfe2ff] px-[4px] text-[11px] font-medium leading-[17px] text-[#0d6efd]">Default</span>
          <span className="flex h-[17px] items-center gap-[4px] rounded-[4px] bg-[#dbefdc] px-[4px] text-[11px] font-medium leading-[17px] text-[#4caf50]">
            <MdCheck size={12} />
            적용됨
          </span>
        </>
      ),
    },
    {
      n: "우주",
      d: "블루/퍼플 톤의 바다 테마로 적용됩니다.",
      g: "linear-gradient(104deg,#f6f7f8 0.6%,#9ec5fe 25.4%,#6f42c1 75.2%,#052c65 100%)",
      badges: <span className="flex h-[17px] items-center rounded-[4px] bg-[#6b6b6b] px-[4px] text-[11px] font-medium leading-[17px] text-white">다크</span>,
    },
  ];
  return (
    <div className="flex h-[800px] w-[800px] flex-col overflow-hidden rounded-[20px] border border-[#cfd3dd] bg-white text-[#212121]">
      <ModalHeader title="설정" desc="카테고리를 선택하여 수정 후 저장을 꼭 진행해주세요." />
      <div className={`flex min-h-0 flex-1 bg-[#f6f7f8] py-[10px] pr-[10px] ${tr}`}>
        <nav className="flex w-[200px] shrink-0 flex-col gap-[8px] border-r border-[#cfd3dd] bg-[#f6f7f8] px-[10px] py-[20px]">
          <p className="pl-[8px] text-[14px] font-bold leading-[21px] text-[#949daf]">설정</p>
          <div className="flex flex-col gap-[2px]">
            {menu.map(({ t, Icon }) => {
              const on = t === "테마 설정";
              return (
                <p
                  key={t}
                  className={`flex items-center gap-[14px] rounded-[4px] px-[10px] py-[8px] text-[14px] leading-[21px] ${
                    on ? "bg-[#e7f2fd] font-semibold text-[#097bed]" : "text-[#6b768c]"
                  }`}
                >
                  <Icon size={18} className="shrink-0" />
                  {t}
                </p>
              );
            })}
          </div>
        </nav>
        <div className="flex flex-1 flex-col gap-[20px] bg-white px-[16px] py-[10px]">
          <div>
            <p className="text-[18px] font-semibold leading-[27px]">테마 설정</p>
            <p className="text-[14px] leading-[21px] text-[#6b768c]">사용자의 테마를 설정합니다.</p>
          </div>
          <div className="flex flex-col gap-[14px]">
            <div className="flex items-center justify-between">
              <div className="flex rounded-[6px] bg-[#e7f2fd] p-[4px]">
                {tabs.map(([t, n]) => {
                  const on = t === "전체";
                  return (
                    <span
                      key={t}
                      className={`flex items-center gap-[10px] rounded-[4px] px-[12px] py-[6px] text-[14px] leading-[21px] ${
                        on ? "bg-white font-semibold text-[#097bed]" : "font-medium text-[#6b768c]"
                      }`}
                    >
                      {t}
                      <i
                        className={`flex h-[17px] items-center rounded-[4px] px-[4px] text-[11px] font-medium not-italic leading-[17px] tracking-normal ${
                          on ? "bg-[#0d6efd] text-white" : "bg-[#cfe2ff] text-[#0d6efd]"
                        }`}
                      >
                        {n}
                      </i>
                    </span>
                  );
                })}
              </div>
              <Btn>미리보기</Btn>
            </div>
            <div className="flex gap-[14px]">
              {cards.map((c) => (
                <div key={c.n} className="flex w-[272px] flex-col gap-[14px] rounded-[8px] border border-[#cfd3dd] p-[10px]">
                  <div className="flex items-center justify-between">
                    <i className="h-[45px] w-[45px] rounded-[8px]" style={{ background: c.g }} />
                    <span className="flex h-[24px] w-[24px] items-center justify-center">
                      <i className="h-[22px] w-[22px] rounded-[3px] border border-[#cfd3dd] bg-white" />
                    </span>
                  </div>
                  <div className="flex flex-col gap-[4px]">
                    <div className="flex items-center gap-[10px] tracking-normal">
                      <span className={`text-[16px] font-semibold leading-[24px] ${tr}`}>{c.n}</span>
                      {c.badges}
                    </div>
                    <p className="text-[12px] leading-[18px] text-[#6b768c]">{c.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="flex shrink-0 items-center justify-end gap-[6px] border-t border-[#cfd3dd] bg-white px-[24px] py-[20px]">
        <Btn>취소</Btn>
        <Btn primary>저장</Btn>
      </div>
    </div>
  );
}
