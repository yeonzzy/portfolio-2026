import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { AiOutlinePlus } from "react-icons/ai";
import { IoMdRefresh } from "react-icons/io";
import { LuChevronDown, LuChevronLeft, LuChevronRight, LuEllipsis } from "react-icons/lu";
import { MdOutlineDragIndicator, MdOutlineWidgets, MdShowChart } from "react-icons/md";
import { RiAddCircleLine, RiLockFill } from "react-icons/ri";
import alarmApproval from "./assets/alarm-approval.png";
import alarmCalendar from "./assets/alarm-calendar.png";
import alarmComment from "./assets/alarm-comment.png";
import alarmDone from "./assets/alarm-done.png";
import alarmMention from "./assets/alarm-mention.png";
import calendarDay from "./assets/calendar-day.png";
import { Avatar, ProjectShell, Screen, type Tone } from "./ui";

/* ───────── 공통 아톰 (Figma 컴포넌트 기준) ───────── */

const tr = "tracking-[-0.32px]";

const badgeTone: Record<Tone, { bg: string; fg: string; bd: string }> = {
  blue: { bg: "#cfe2ff", fg: "#0d6efd", bd: "#3d8bfd" },
  red: { bg: "#ffdcdc", fg: "#ff5252", bd: "#ff7575" },
  green: { bg: "#dbefdc", fg: "#4caf50", bd: "#70bf73" },
  gray: { bg: "#f2f2f2", fg: "#6b6b6b", bd: "#b5b5b5" },
  orange: { bg: "#fee8cc", fg: "#fb8c00", bd: "#fcaf4d" },
  purple: { bg: "#e7e3ff", fg: "#8672fd", bd: "#9e8efd" },
  pink: { bg: "#fcdcec", fg: "#e0408c", bd: "#e866a3" },
};

/** Badge : small = h17 · px4 · 11/17 medium · r4  /  medium = h22 · px6 py2 · 12/18 medium · r5 */
function Badge({ tone, children, size = "small", outline = false }: { tone: Tone; children: ReactNode; size?: "small" | "medium"; outline?: boolean }) {
  const c = badgeTone[tone];
  const box =
    size === "small"
      ? "h-[17px] rounded-[4px] px-[4px] text-[11px] leading-[17px]"
      : `h-[22px] rounded-[5px] px-[6px] py-[2px] text-[12px] leading-[18px] ${tr}`;
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap font-medium ${box} ${outline ? "border" : ""}`}
      style={{ background: c.bg, color: c.fg, borderColor: outline ? c.bd : undefined }}
    >
      {children}
    </span>
  );
}

/** Inline Button : h22 · px4 py2 · r4 · 12/18 semibold */
function InlineButton({ children, bg = "#ffffff", color = "#6b768c", gap = 2 }: { children: ReactNode; bg?: string; color?: string; gap?: number }) {
  return (
    <span
      className={`inline-flex h-[22px] shrink-0 items-center justify-center whitespace-nowrap rounded-[4px] px-[4px] py-[2px] text-[12px] font-semibold leading-[18px] ${tr}`}
      style={{ background: bg, color, gap }}
    >
      {children}
    </span>
  );
}

function Dot({ color }: { color: string }) {
  return <i aria-hidden className="block h-[5px] w-[5px] shrink-0 rounded-full" style={{ background: color }} />;
}

/** Progress bar : h8 · 테두리 #cfd3dd · 바탕 #f2f3f5 · 안쪽 그림자 */
function ProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="relative h-[8px] min-w-0 flex-1 overflow-hidden rounded-full border border-[#cfd3dd] bg-[#f2f3f5] shadow-[inset_0_1.5px_2px_0_#0000001a]">
      <i className="absolute -bottom-px -left-px -top-px block" style={{ width: `calc(${value}% + 2px)`, background: value ? color : "transparent" }} />
    </div>
  );
}

/** Select Icon Atoms (16) */
function SelectChevron() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden className="shrink-0">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        fill="#212121"
        d="M3.34424 6.56854C3.5457 6.35365 3.88322 6.34277 4.0981 6.54422L8 10.2023L11.9019 6.54422C12.1168 6.34277 12.4543 6.35365 12.6558 6.56854C12.8572 6.78343 12.8463 7.12094 12.6315 7.32239L8.36476 11.3224C8.15961 11.5147 7.84038 11.5147 7.63523 11.3224L3.36856 7.32239C3.15367 7.12094 3.14279 6.78343 3.34424 6.56854Z"
      />
    </svg>
  );
}

/** Search Field Icon Atoms (14) */
function SearchIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="shrink-0">
      <path
        fill="#212121"
        d="M5.98706 11.9735C7.31543 11.9732 8.60551 11.5285 9.65189 10.7103L12.9418 14L14 12.9418L10.7101 9.65213C11.5288 8.60569 11.9738 7.31538 11.9741 5.98674C11.9741 2.6858 9.28818 0 5.98706 0C2.68595 0 0 2.6858 0 5.98674C0 9.28768 2.68595 11.9735 5.98706 11.9735ZM5.98706 1.49669C8.46346 1.49669 10.4774 3.51048 10.4774 5.98674C10.4774 8.46301 8.46346 10.4768 5.98706 10.4768C3.51066 10.4768 1.49677 8.46301 1.49677 5.98674C1.49677 3.51048 3.51066 1.49669 5.98706 1.49669Z"
      />
    </svg>
  );
}

/** Select : h34 · px12 · r4 · 14/21 regular */
function SelectBox({ value, className = "" }: { value: string; className?: string }) {
  return (
    <span className={`flex h-[34px] items-center justify-between rounded-[4px] border border-[#cfd3dd] bg-white px-[12px] text-[14px] leading-[21px] text-[#212121] ${tr} ${className}`}>
      {value}
      <SelectChevron />
    </span>
  );
}

/* ───────── 홈 ───────── */

/** 홈 위젯 Card : r12 · px20 py16 · 흰 80% · 카드 그림자 0 0 20 */
function WidgetCard({ title, action, children }: { title: string; action?: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex h-[388px] min-w-0 flex-1 flex-col gap-[14px] overflow-hidden rounded-[12px] border border-white bg-[#ffffffcc] px-[20px] py-[16px] shadow-[0_0_20px_0_#0000001a]">
      <div className="flex shrink-0 items-center justify-between border-b border-[#cfd3dd] pb-[16px] pt-[8px]">
        <p className={`whitespace-nowrap text-[18px] font-semibold leading-[27px] text-[#212121] ${tr}`}>{title}</p>
        <div className="flex items-center gap-[10px]">
          {action}
          <MdOutlineDragIndicator size={24} color="#b7becd" className="shrink-0" />
        </div>
      </div>
      {children}
    </div>
  );
}

function EmptyWidget() {
  return (
    <div className="flex min-h-0 flex-1 items-center justify-center">
      <p className={`text-[14px] font-medium leading-[21px] text-black ${tr}`}>내용입니다</p>
    </div>
  );
}

export function HomeScreen() {
  const tasks: [string, string, string][] = [
    ["요구사항 정의서 검토", "검토", "#6f42c1"],
    ["API 연동 명세 작성", "대기", "#6b6b6b"],
    ["테스트 시나리오 작성", "진행", "#4caf50"],
    ["통합 테스트 계획", "완료", "#0d6efd"],
  ];
  const alarms: [string, string, StaticImageData][] = [
    ["멘션", "‘담당자 A’님이 회원님을 멘션했습니다.", alarmMention],
    ["결재", "‘정산서’ 승인 요청이 있습니다.", alarmApproval],
    ["일정", "ERP 마감 D-2 변경", alarmCalendar],
    ["댓글", "‘요청사항’에 댓글이 달렸습니다.", alarmComment],
    ["완료", "로그인 API 배포 빌드 완료", alarmDone],
  ];
  /* [이름, 상태, 배지 톤, 진행률, 진행률 글자색, 막대색] */
  const projects: [string, string, Tone, number, string, string][] = [
    ["차세대 ERP 구축", "진행", "blue", 0, "#097bed", "#0766c5"],
    ["모바일 앱 개편", "지연", "red", 50, "#ff5252", "#ff5252"],
    ["AI 분석 플랫폼", "진행", "blue", 25, "#097bed", "#0766c5"],
    ["데이터 마이그레이션", "완료임박", "green", 75, "#4caf50", "#4caf50"],
    ["보안 강화", "진행", "blue", 25, "#097bed", "#0766c5"],
  ];
  const days = ["월 15", "화 16", "수 17", "목 18", "금 19", "토 20", "일 21"];
  return (
    <Screen height={1080} active="home" bg="linear-gradient(135deg,#fff3cd 0%,#9eccfa 50%,#f7d6e6 100%)">
      <div className="mx-auto flex w-[1400px] flex-col gap-[18px] py-[20px]">
        {/* 인사말 + 위젯 설정 */}
        <div className="flex items-end justify-between">
          <div className={`flex w-[306px] flex-col gap-[10px] font-medium ${tr}`}>
            <p className="text-[20px] leading-[30px] text-[#212121]">안녕하세요, 길동님 😊</p>
            <p className="text-[16px] leading-[24px] text-[#6b768c]">오늘 5건의 할 일과 3건의 멘션이 기다리고 있어요.</p>
          </div>
          <span className="flex h-[37px] items-center gap-[4px] rounded-[4px] bg-[#f6f7f8] px-[16px] py-[8px]">
            <MdOutlineWidgets size={18} color="#6b768c" />
            <span className={`flex items-center gap-[6px] text-[14px] font-medium leading-[21px] text-[#6b768c] ${tr}`}>
              위젯 설정
              <LuChevronDown size={12} color="#6b768c" strokeWidth={2} />
            </span>
          </span>
        </div>

        {/* 요약 카드 */}
        <div className="flex gap-[17px]">
          {[
            ["오늘의 할일", "5", "#0d6efd"],
            ["이번주 마감", "3", "#ff5252"],
            ["결제 대기", "2", "#4caf50"],
            ["새 멘션", "3", "#fb8c00"],
          ].map(([l, n, c]) => (
            <div
              key={l}
              className="flex min-w-0 flex-1 flex-col gap-px rounded-[8px] border border-white bg-[#ffffff66] pb-[6px] pl-[16px] pr-[12px] pt-[10px] shadow-[0_0_20px_0_#0000001a]"
            >
              <p className={`text-[18px] font-semibold leading-[27px] text-[#6b768c] ${tr}`}>{l}</p>
              <p className="text-[30px] font-bold leading-[45px] tracking-[-0.48px]" style={{ color: c }}>
                {n}
              </p>
            </div>
          ))}
        </div>

        {/* 1행 */}
        <div className="flex gap-[22px]">
          <WidgetCard title="담당 업무" action={<InlineButton>전체보기</InlineButton>}>
            <div className="flex flex-col gap-[10px]">
              <div className="flex items-center gap-[9px] whitespace-nowrap">
                <b className="text-[28px] font-bold leading-[42px] tracking-[-0.48px] text-[#212121]">36</b>
                <span className="text-[11px] leading-[17px] text-[#949daf]">대기 6 · 진행 5 · 검토 23 · 완료 2</span>
              </div>
              <ul className="flex flex-col gap-[10px]">
                {tasks.map(([t, s, c]) => (
                  <li key={t} className="flex h-[41px] items-center justify-between rounded-[4px] border border-[#cfd3dd] bg-[#f6f7f8] pl-[14px] pr-[10px]">
                    <span className={`flex items-center gap-[10px] text-[14px] font-medium leading-[21px] text-[#6b768c] ${tr}`}>
                      <Dot color={c} />
                      {t}
                    </span>
                    <b className={`text-[12px] font-bold leading-[18px] text-[#6b768c] ${tr}`}>{s}</b>
                  </li>
                ))}
              </ul>
            </div>
          </WidgetCard>

          <WidgetCard
            title="위젯 1"
            action={
              <InlineButton bg="#f6f7f8" color="#4fa3f8">
                <AiOutlinePlus size={12} color="#4fa3f8" />
                추가
              </InlineButton>
            }
          >
            <EmptyWidget />
          </WidgetCard>

          <WidgetCard
            title="알림 · 멘션"
            action={
              <InlineButton bg="#f6f7f8">
                <IoMdRefresh size={12} color="#cfd3dd" />
              </InlineButton>
            }
          >
            <ul className="flex min-h-0 flex-1 flex-col gap-[10px] overflow-hidden">
              {alarms.map(([t, d, icon]) => (
                <li key={t} className="flex h-[51px] shrink-0 items-center gap-[10px] rounded-[4px] border border-[#cfd3dd] bg-[#e7f2fd] px-[10px] py-[6px]">
                  <span className="grid h-[28px] w-[28px] shrink-0 place-items-center rounded-[5px] bg-white">
                    <Image src={icon} alt="" width={20} height={20} />
                  </span>
                  <div className={`min-w-0 flex-1 ${tr}`}>
                    <p className="text-[14px] font-medium leading-[21px] text-[#212121]">{t}</p>
                    <p className="whitespace-nowrap text-[12px] leading-[18px] text-[#6b768c]">{d}</p>
                  </div>
                  <span className="shrink-0 text-[11px] leading-[17px] text-[#9ca3af]">5분전</span>
                </li>
              ))}
            </ul>
          </WidgetCard>
        </div>

        {/* 2행 */}
        <div className="flex gap-[22px]">
          <WidgetCard title="프로젝트 진행률" action={<InlineButton>내 프로젝트</InlineButton>}>
            <ul className="flex flex-col gap-[14px]">
              {projects.map(([n, s, tone, p, c, bar]) => (
                <li key={n} className="flex h-[36px] flex-col gap-[5px]">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-[7px]">
                      <span className={`whitespace-nowrap text-[16px] font-medium leading-[24px] text-[#6b768c] ${tr}`}>{n}</span>
                      <Badge tone={tone} outline>
                        {s}
                      </Badge>
                    </span>
                    <b className={`text-[12px] font-bold leading-[18px] ${tr}`} style={{ color: c }}>
                      {p}%
                    </b>
                  </div>
                  <div className="flex items-center gap-[7px]">
                    <ProgressBar value={p} color={bar} />
                  </div>
                </li>
              ))}
            </ul>
          </WidgetCard>

          <WidgetCard title="캘린더">
            <div className="flex flex-col gap-[14px]">
              <div className="flex gap-[14px]">
                {days.map((d, i) => {
                  const [w, n] = d.split(" ");
                  const on = i === 0;
                  return (
                    <div
                      key={d}
                      className={`flex min-w-0 flex-1 flex-col items-center gap-[2px] rounded-[5px] px-[12px] pb-[4px] pt-[6px] text-center ${tr} ${on ? "bg-[#cfe5fc]" : "bg-white"}`}
                    >
                      <p className={`w-full text-[12px] font-semibold leading-[18px] ${on ? "text-[#097bed]" : "text-[#6b768c]"}`}>{w}</p>
                      <p className={`w-full text-[16px] leading-[24px] ${on ? "text-[#0d6efd]" : i === 6 ? "text-[#ff5252]" : "text-[#212121]"}`}>{n}</p>
                    </div>
                  );
                })}
              </div>
              <ul className="flex flex-col gap-[10px]">
                {[
                  ["요구사항 리뷰", "10:00", "#6f42c1"],
                  ["주간보고", "15:00", "#0d6efd"],
                ].map(([t, h, c]) => (
                  <li key={t} className="flex items-center justify-between rounded-[4px] bg-[#f6f7f8] px-[8px] py-[6px]">
                    <span className={`flex items-center gap-[6px] text-[14px] font-medium leading-[21px] text-[#6b768c] ${tr}`}>
                      <i className="block h-[15px] w-[5px] shrink-0" style={{ background: c }} />
                      {t}
                    </span>
                    <span className={`text-[12px] leading-[18px] text-[#9ca3af] ${tr}`}>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </WidgetCard>

          <WidgetCard title="위젯 2" action={<InlineButton>전체보기</InlineButton>}>
            <EmptyWidget />
          </WidgetCard>
        </div>
      </div>
    </Screen>
  );
}

/* ───────── 프로젝트 관리 목록 ───────── */

type ListItem = {
  n: string;
  st: string;
  tone: Tone;
  pct: number;
  all: number;
  d: [number, number, number];
  /** 카드 테두리 · 프로젝트명 색 */
  line: string;
  /** 진행률 막대 · 숫자 색 */
  bar: string;
  dday?: string;
  over?: boolean;
  locked?: boolean;
};

export function ProjectListScreen() {
  const items: ListItem[] = [
    { n: "차세대 ERP 구축", st: "진행중", tone: "blue", pct: 75, all: 42, d: [20, 10, 5], line: "#097bed", bar: "#0766c5", dday: "D-218" },
    { n: "모바일 앱 개편", st: "지연", tone: "red", pct: 50, all: 28, d: [12, 6, 10], line: "#ff5252", bar: "#ff5252", dday: "D+12", over: true, locked: true },
    { n: "보안 강화 프로젝트", st: "진행중", tone: "blue", pct: 50, all: 42, d: [20, 10, 5], line: "#097bed", bar: "#0766c5", dday: "D-218", locked: true },
    { n: "글로벌 정산 시스템", st: "예정", tone: "gray", pct: 0, all: 35, d: [0, 0, 0], line: "#6b6b6b", bar: "#6b6b6b" },
    { n: "인사 통합 플랫폼", st: "완료", tone: "green", pct: 100, all: 50, d: [15, 0, 0], line: "#4caf50", bar: "#4caf50", locked: true },
    { n: "스마트 물류 시스템", st: "진행중", tone: "orange", pct: 0, all: 42, d: [20, 10, 5], line: "#fb8c00", bar: "#fb8c00", dday: "D-218", locked: true },
  ];
  /* [라벨, 수, 배경, 테두리, 글자색] — 첫 카드만 고정폭 294.8 */
  const summary: [string, number, string, string, string][] = [
    ["전체", 13, "#6b768c", "#cfd3dd", "#ffffff"],
    ["진행중", 5, "#097bed", "#097bed", "#ffffff"],
    ["지연", 3, "#ff5252", "#ff5252", "#ffffff"],
    ["중단", 2, "#fb8c00", "#ff5252", "#ffffff"],
    ["완료", 2, "#4caf50", "#4caf50", "#ffffff"],
    ["예정", 3, "#e6e9ef", "#b7becd", "#6b768c"],
  ];
  return (
    <Screen height={1080} active="all">
      <div className="flex flex-col gap-[20px] p-[20px]">
        <div className="flex items-center justify-between">
          <h3 className={`text-[26px] font-semibold leading-[39px] text-[#212121] ${tr}`}>프로젝트 관리</h3>
          <div className="flex items-center gap-[6px]">
            <SelectBox value="2026" className="w-[93px]" />
            <SelectBox value="전체" className="w-[93px]" />
            <span className={`flex h-[34px] min-w-[52px] items-center justify-center rounded-[5px] border border-[#097bed] bg-white px-[14px] py-[6px] text-[14px] leading-[21px] text-[#097bed] ${tr}`}>
              등록
            </span>
          </div>
        </div>

        <div className="flex h-[85px] gap-[9px]">
          {summary.map(([l, n, bg, bd, fg], i) => (
            <div
              key={l}
              className={`flex items-center justify-between whitespace-nowrap rounded-[8px] border px-[32px] py-[14px] ${i === 0 ? "w-[294.8px] shrink-0" : "min-w-0 flex-1"}`}
              style={{ background: bg, borderColor: bd, color: fg }}
            >
              <p className={`text-[20px] font-semibold leading-[30px] ${tr}`}>{l}</p>
              <p className="text-[38px] font-bold leading-[57px] tracking-[-0.48px]">{n}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-x-[14px] gap-y-[28px]">
          {items.map((p) => (
            <div
              key={p.n}
              className="flex h-[214px] flex-col items-end gap-[9px] rounded-[12px] border bg-white px-[18px] py-[16px] [filter:drop-shadow(0_0_10px_#0000001a)]"
              style={{ borderColor: p.line }}
            >
              <div className="flex w-full flex-col gap-[12px] border-b border-[#cfd3dd] pb-[14px]">
                <div className="flex items-center justify-between">
                  <Badge tone={p.tone} size="medium">
                    {p.st}
                  </Badge>
                  <span className={`whitespace-nowrap text-[14px] leading-[21px] text-[#6b768c] ${tr}`}>현재 단계 : M2</span>
                </div>

                <div className="flex flex-col gap-[2px]">
                  <div className={`flex items-center gap-[10px] whitespace-nowrap ${tr}`}>
                    <b className="text-[20px] font-bold leading-[30px]" style={{ color: p.line === "#6b6b6b" ? "#212121" : p.line }}>
                      {p.n}
                    </b>
                    <span className="text-[14px] leading-[21px] text-[#6b768c]">부서 A · PM : 홍길동</span>
                  </div>
                  <div className="flex items-center gap-[7px]">
                    <ProgressBar value={p.pct} color={p.bar} />
                    <span className={`flex w-[38px] shrink-0 justify-end text-[14px] font-bold leading-[21px] ${tr}`} style={{ color: p.bar }}>
                      {p.pct}%
                    </span>
                  </div>
                  <div className={`flex items-center gap-[8px] whitespace-nowrap text-[12px] leading-[18px] ${tr}`}>
                    <span className="flex items-center gap-[5px]" style={{ color: p.over ? "#ff5252" : "#6b768c" }}>
                      <Image src={calendarDay} alt="" width={14} height={14} />
                      2026-01-01 ~ 2026-12-31
                    </span>
                    {p.dday && (
                      <b className="font-semibold" style={{ color: p.over ? "#ff5252" : "#212121" }}>
                        {p.dday}
                      </b>
                    )}
                    {p.over && (
                      <span className="flex h-[17px] items-center rounded-[4px] border border-[#ff5252] bg-white px-[4px] text-[11px] font-medium leading-[17px] tracking-normal text-[#ff5252]">
                        마감초과
                      </span>
                    )}
                  </div>
                </div>

                <div className={`flex items-center gap-[10px] whitespace-nowrap text-[12px] leading-[18px] text-[#6b768c] ${tr}`}>
                  <span className="flex gap-[2px] font-semibold">
                    <span>전체</span>
                    <span>{p.all}</span>
                  </span>
                  <span className="flex items-center gap-[6px] font-medium">
                    {(
                      [
                        ["완료", "#4caf50", p.d[0]],
                        ["진행중", "#0d6efd", p.d[1]],
                        ["지연", "#ff5252", p.d[2]],
                      ] as const
                    ).map(([l, c, n]) => (
                      <span key={l} className="flex items-center gap-[4px]">
                        <Dot color={c} />
                        <span className="flex gap-[2px]">
                          <span>{l}</span>
                          <span>{n}</span>
                        </span>
                      </span>
                    ))}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-[4px]">
                {p.locked ? (
                  <>
                    <InlineButton bg="#f6f7f8" color="#cfd3dd" gap={4}>
                      <RiLockFill size={12} color="#cfd3dd" />
                      상세보기
                    </InlineButton>
                    <InlineButton bg="#e7f2fd" color="#4fa3f8">
                      권한요청
                    </InlineButton>
                  </>
                ) : (
                  <InlineButton bg="#e7f2fd" color="#6b768c" gap={4}>
                    상세보기
                  </InlineButton>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Screen>
  );
}

/* ───────── 프로젝트 관리 - 대시보드 ───────── */

/* [이름, 날짜, 마름모 x, 이름 x, 날짜 x, 상태] — Figma 좌표 그대로 */
const milestones: [string, string, number, number, number, "done" | "now" | "todo"][] = [
  ["요건 정의", "02-28", 29, 19, 23, "done"],
  ["아키텍처", "04-15", 397, 391, 391, "done"],
  ["1차 개발", "06-30", 765, 755, 759, "now"],
  ["통합 테스트", "08-15", 1133, 1119, 1127, "todo"],
  ["오픈/안정화", "09-30", 1501, 1487, 1495, "todo"],
];
const msColor = { done: "#22c55e", now: "#3b82f6", todo: "#e2e8f0" } as const;
const msGlyph = { done: "✓", now: "●", todo: "○" } as const;

function FieldLabel({ children }: { children: ReactNode }) {
  return <p className={`whitespace-nowrap text-[14px] leading-[21px] text-[#212121] ${tr}`}>{children}</p>;
}

export function ProjectDashboardScreen() {
  const rows: [string, string, string, Tone, string, string, string][] = [
    ["와이어프레임 작성", "고객사 A", "김철수", "blue", "진행", "60%", "#212121"],
    ["요구사항 정의서 검토", "고객사 A", "이영희", "red", "지연", "50%", "#ff5252"],
    ["API 설계 문서 작성", "고객사 A", "박민수", "gray", "예정", "0%", "#6b768c"],
    ["DB 스키마 검토", "고객사 A", "정다은", "green", "완료", "100%", "#212121"],
  ];
  const acts: [string, string][] = [
    ["김철수", "업무 '결제 모듈 개발' 상태를 [완료]로 변경"],
    ["이영희", "산출물 '화면설계서_v2.pdf' 파일탭에 업로드"],
    ["박민수", "마일스톤 '1차 개발' 기간 3일 연장 처리"],
    ["정다은", "업무 '단위테스트 계획' 착수 등록"],
    ["홍길동", "업무 '결제 모듈 개발' 상태를 [완료]로 변경"],
  ];
  const cols = "grid grid-cols-[minmax(0,1fr)_160px_160px_100px_100px]";
  const innerCard = "flex flex-col gap-[16px] rounded-[8px] border border-[#cfd3dd] bg-white px-[14px] py-[18px] [filter:drop-shadow(0_0_10px_#0000001a)]";
  const stateCard = "flex h-[147px] min-w-0 flex-1 flex-col items-start justify-between rounded-[8px] border py-[14px] pl-[20px] pr-[12px]";
  const stateLabel = `text-[20px] font-semibold leading-[30px] ${tr}`;
  const stateValue = "text-[38px] font-bold leading-[57px] tracking-[-0.48px]";
  const stateSub = `whitespace-nowrap text-[16px] font-bold leading-[24px] ${tr}`;
  return (
    <ProjectShell tab="대시보드" height={1164}>
      {/* Dashboard State Card × 4 */}
      <div className="flex gap-[20px]">
        <div className={`${stateCard} border-[#097bed] bg-[#097bed] text-white`}>
          <p className={stateLabel}>진척율</p>
          <p className={stateValue}>78%</p>
          <div className="flex items-start gap-[10px]">
            <p className={stateSub}>전주대비 +6%p</p>
            <MdShowChart size={24} color="#ffffff" />
          </div>
        </div>
        <div className={`${stateCard} border-[#cfd3dd] bg-white`}>
          <p className={`${stateLabel} text-[#212121]`}>마감까지</p>
          <p className={`${stateValue} text-[#ff5252]`}>D-12</p>
          <p className={`${stateSub} text-[#6b768c]`}>2026-06-22</p>
        </div>
        <div className={`${stateCard} border-[#cfd3dd] bg-white`}>
          <p className={`${stateLabel} text-[#212121]`}>나의 업무</p>
          <p className={`${stateValue} text-[#097bed]`}>5</p>
          <div className={`flex items-center gap-[8px] text-[12px] font-bold leading-[18px] text-[#6b768c] ${tr}`}>
            {(
              [
                ["예정", "2", "#6b6b6b"],
                ["지연", "3", "#ff5252"],
              ] as const
            ).map(([l, n, c]) => (
              <span key={l} className="flex items-center gap-[4px]">
                <Dot color={c} />
                <span className="flex gap-[2px]">
                  <span>{l}</span>
                  <span>{n}</span>
                </span>
              </span>
            ))}
          </div>
        </div>
        <div className={`${stateCard} border-[#cfd3dd] bg-white`}>
          <p className={`${stateLabel} text-[#212121]`}>이슈</p>
          <p className={`${stateValue} text-[#fb8c00]`}>5</p>
          <p className={`${stateSub} text-[#6b768c]`}>긴급 1건 포함</p>
        </div>
      </div>

      {/* 마일스톤 타임라인 */}
      <div className="relative mt-[18px] h-[217px] overflow-hidden rounded-[8px] border border-[#cfd3dd] bg-white shadow-[0_0_20px_0_#0000001a]">
        <p className={`absolute left-[17px] top-[18px] whitespace-nowrap text-[16px] font-bold leading-[24px] text-[#212121] ${tr}`}>마일스톤 타임라인</p>
        <i className="absolute left-[39px] top-[152px] block h-[3px] w-[1512px] bg-[#e2e8f0]" />
        <i className="absolute left-[39px] top-[152px] block h-[3px] w-[680.4px] bg-[#3b82f6]" />
        <i className="absolute left-[701.4px] top-[68px] block h-[120px] w-[2px] bg-[#3b82f699]" />
        <b className="absolute left-[687.4px] top-[56px] whitespace-nowrap text-[10px] font-bold leading-normal text-[#3b82f6]">TODAY</b>
        {milestones.map(([n, d, x, nx, dx, s], i) => (
          <div key={n}>
            <span className="absolute top-[127.86px] flex h-[28.284px] w-[28.284px] items-center justify-center" style={{ left: x }}>
              <i className="block h-[20px] w-[20px] -rotate-45 rounded-[2px]" style={{ background: msColor[s] }} />
            </span>
            <b className="absolute top-[146px] whitespace-nowrap text-[10px] font-bold leading-normal text-white" style={{ left: x + 5 }}>
              {msGlyph[s]}
            </b>
            <b
              className="absolute whitespace-nowrap text-[12px] font-bold leading-normal"
              style={{ left: nx, top: i % 2 ? 176 : 114, color: s === "now" ? "#3b82f6" : "#0f172a" }}
            >
              {n}
            </b>
            <span className="absolute whitespace-nowrap text-[11px] font-bold leading-normal text-[#64748b]" style={{ left: dx, top: i % 2 ? 114 : 176 }}>
              {d}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-[14px] flex gap-[14px]">
        {/* 프로세스 목록 */}
        <div className={`${innerCard} h-[457px] w-[937px]`}>
          <div className="flex items-center px-[4px]">
            <p className={`text-[16px] font-semibold leading-[24px] text-[#212121] ${tr}`}>프로세스 목록</p>
          </div>
          <div className="flex items-start gap-[16px]">
            {["프로세스명", "주관사", "주관담당자"].map((l, i) => (
              <div key={l} className="flex min-w-0 flex-1 flex-col gap-[6px]">
                <FieldLabel>{l}</FieldLabel>
                <span className="flex h-[34px] items-center justify-between rounded-[4px] border border-[#cfd3dd] bg-white px-[10px]">
                  <span className={`whitespace-nowrap text-[14px] leading-[21px] text-[#b7becd] ${tr}`}>프로세스명을 입력하세요.</span>
                  {i > 0 && <SearchIcon />}
                </span>
              </div>
            ))}
            <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
              <FieldLabel>상태</FieldLabel>
              <SelectBox value="전체" />
            </div>
          </div>
          <p className={`flex gap-[6px] text-[14px] font-semibold leading-[21px] ${tr}`}>
            <span className="text-[#212121]">전체</span>
            <span className="text-[#097bed]">6</span>
          </p>
          <div className="flex min-h-0 flex-1 flex-col justify-between">
            <div className={`overflow-hidden rounded-[6px] border border-[#cfd3dd] text-[14px] leading-[21px] text-[#212121] ${tr}`}>
              <div className={`${cols} bg-[#e7f2fd] font-medium`}>
                {["업무명", "주관사", "담당자", "상태", "진척률"].map((h) => (
                  <span key={h} className="flex h-[37px] items-center p-[8px]">
                    {h}
                  </span>
                ))}
              </div>
              {rows.map(([n, c, p, t, s, pct, col]) => (
                <div key={n} className={`${cols} border-t border-[#cfd3dd] bg-white`}>
                  <span className="flex h-[36px] items-center p-[8px]">{n}</span>
                  <span className="flex h-[36px] items-center p-[8px]">{c}</span>
                  <span className="flex h-[36px] items-center p-[8px]">{p}</span>
                  <span className="flex h-[36px] items-center p-[8px]">
                    <Badge tone={t}>{s}</Badge>
                  </span>
                  <span className="flex h-[36px] items-center p-[8px]" style={{ color: col }}>
                    {pct}
                  </span>
                </div>
              ))}
            </div>
            {/* Pagination */}
            <div className={`flex items-center justify-center gap-[4px] text-[12px] leading-[18px] ${tr}`}>
              <span className="flex h-[30px] items-center gap-[4px] rounded-[4px] px-[6px] py-[2px] font-medium text-[#6b768c]">
                <LuChevronLeft size={14} color="#6b768c" strokeWidth={1.7} />
                Previous
              </span>
              {["1", "2", "3"].map((n) => (
                <span
                  key={n}
                  className={`flex h-[30px] w-[30px] items-center justify-center rounded-[6px] px-[4px] py-[2px] text-[#212121] ${n === "3" ? "border border-[#097bed]" : ""}`}
                >
                  {n}
                </span>
              ))}
              <span className="flex items-center justify-center rounded-[4px] px-[8px] py-[6px]">
                <LuEllipsis size={16} color="#212121" strokeWidth={2} />
              </span>
              <span className="flex h-[30px] items-center gap-[4px] rounded-[4px] px-[6px] py-[6px] font-medium text-[#6b768c]">
                Next
                <LuChevronRight size={14} color="#6b768c" strokeWidth={1.7} />
              </span>
            </div>
          </div>
        </div>

        {/* 최근 활동 내역 */}
        <div className={`${innerCard} h-[457px] w-[557px]`}>
          <div className="flex items-center px-[4px]">
            <p className={`text-[16px] font-semibold leading-[24px] text-[#212121] ${tr}`}>최근 활동 내역</p>
          </div>
          <ul className="flex h-[381px] shrink-0 flex-col gap-[11px] overflow-hidden">
            {acts.map(([n, t]) => (
              <li key={n} className="flex h-[60px] shrink-0 items-start gap-[8px] rounded-[6px] bg-[#e7f2fd] px-[8px] py-[10px]">
                <div className="flex min-w-0 flex-1 items-start gap-[10px]">
                  <Avatar name={n} size={40} />
                  <div className={`min-w-0 flex-1 ${tr}`}>
                    <p className="text-[14px] font-semibold leading-[21px] text-[#212121]">{n}</p>
                    <p className="text-[12px] font-bold leading-[18px] text-[#6b768c]">{t}</p>
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap text-[11px] font-bold leading-[17px] text-[#6b768c]">오전 9:00</span>
              </li>
            ))}
            <li className="flex min-h-[41px] shrink-0 items-start justify-center rounded-[6px] bg-[#cfe5fc] px-[8px] py-[10px]">
              <span className={`flex items-center gap-[6px] text-[14px] font-bold leading-[21px] text-[#6b768c] ${tr}`}>
                <RiAddCircleLine size={16} color="#6b768c" />
                더보기
              </span>
            </li>
          </ul>
        </div>
      </div>
    </ProjectShell>
  );
}
