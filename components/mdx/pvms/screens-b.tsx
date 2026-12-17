import type { ReactNode } from "react";
import { AiFillCloseCircle, AiOutlinePlus } from "react-icons/ai";
import { BsChatDots } from "react-icons/bs";
import { IoCalendarClearOutline, IoSearch } from "react-icons/io5";
import { LuCheck, LuPlus } from "react-icons/lu";
import { MdClose, MdFilterList, MdKeyboardArrowDown, MdKeyboardArrowUp, MdMoreVert } from "react-icons/md";
import { RiAddCircleLine, RiArrowDropUpLine, RiArrowLeftSLine, RiArrowRightSLine, RiPushpin2Fill } from "react-icons/ri";
import { Avatar, ProjectShell, toneClass, type Tone } from "./ui";

/* ───────────────────────── 공통 조각 ───────────────────────── */

const T = "tracking-[-0.32px]";

/** Radio Button Group : bg primary-100 · p4 · r6 · h34 / 항목 px14 py4 r4 · 12px */
function Toggle({ items, on }: { items: string[]; on: string }) {
  return (
    <div className="flex h-[34px] rounded-[6px] bg-[#e7f2fd] p-[4px]">
      {items.map((t) => (
        <span
          key={t}
          className={`rounded-[4px] px-[14px] py-[4px] text-[12px] leading-[18px] ${t === on ? "bg-white font-semibold text-[#097bed]" : "font-medium text-[#6b768c]"}`}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

/** Select Chip (내 ○○만 보기) : h36 · px10 · r3 · 16 semibold */
function SelectChip({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-[36px] items-center gap-[6px] rounded-[3px] border border-[#cfd3dd] bg-white px-[10px] text-[16px] font-semibold leading-[24px] text-[#6b768c]">
      {children}
      <LuCheck size={12} className="text-[#6b768c]" />
    </span>
  );
}

/** Filter Button : h34 · px14 · r5 · border base-700 */
function FilterButton() {
  return (
    <span className="flex h-[34px] items-center gap-[6px] rounded-[5px] border border-[#949daf] bg-white px-[14px] text-[14px] leading-[21px]">
      <MdFilterList size={14} />
      필터
    </span>
  );
}

/** Text Button (등록) : h34 · px14 · r5 · primary 라인 */
function TextButton({ children }: { children: ReactNode }) {
  return (
    <span className="flex h-[34px] min-w-[52px] items-center justify-center rounded-[5px] border border-[#097bed] bg-white px-[14px] text-[14px] leading-[21px] text-[#097bed]">
      {children}
    </span>
  );
}

/** Outer Card 형태의 필터 박스 : p20 · r6 · gap16 */
function FilterBox({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-[16px] rounded-[6px] border border-[#cfd3dd] bg-white p-[20px]">{children}</div>;
}

/** 아바타 + 이름 (Avatar Profile : px6 py4 · gap8 · 14 regular) */
function Profile({ name, size = 32, badge }: { name: string; size?: 24 | 32 | 40; badge?: boolean }) {
  return (
    <span className="flex items-center gap-[8px] rounded-[4px] px-[6px] py-[4px] text-[14px] leading-[21px]">
      <Avatar name={name} size={size} badge={badge} />
      {name}
    </span>
  );
}

/* ───────────────────────── 일정 · 간트 ───────────────────────── */

type Row = { label: string; indent: 0 | 1 | 2; level: "group" | "item" | "leaf"; caret?: boolean };
const rows: Row[] = [
  { label: "T001 태스크", indent: 0, level: "group" },
  { label: "A001 액티비티", indent: 0, level: "group", caret: true },
  { label: "T002 태스크", indent: 1, level: "item" },
  { label: "P001 요구사항", indent: 0, level: "group", caret: true },
  { label: "A002 액티비티", indent: 1, level: "item", caret: true },
  { label: "T003 태스크", indent: 2, level: "leaf" },
  { label: "T004 태스크", indent: 2, level: "leaf" },
  { label: "T005 태스크", indent: 2, level: "leaf" },
  { label: "P001 요구사항", indent: 0, level: "group", caret: true },
  { label: "A001 액티비티", indent: 1, level: "item", caret: true },
  { label: "T006 태스크", indent: 2, level: "leaf" },
  { label: "T007 태스크", indent: 2, level: "leaf" },
];
const ganttPeople = ["홍길동", "홍길동", "김철수", "홍길동", "이영희", "김철수", "박민수", "이영희", "홍길동", "박민수", "김철수", "이영희"];

/** 타임라인(1044px) 기준 좌표. 값은 Figma Gantt Progress Bar 의 실제 막대 위치 */
type Bar = {
  row: number;
  left: number;
  width: number;
  base: string;
  fill?: string;
  prog?: number;
  text: string;
  pct?: string;
  tl?: number;
  dot?: "l" | "r";
  top?: number;
};
const bars: Bar[] = [
  { row: 0, left: 451, width: 280, base: "#fdba66", fill: "#fb8c00", prog: 53, text: "Task", pct: "30%" },
  { row: 2, left: -1, width: 502, base: "#6ea8fe", fill: "#0d6efd", prog: 360, text: "액티비티 1", pct: "70%", tl: 6 },
  { row: 3, left: 0, width: 258, base: "#94cf96", fill: "#4caf50", prog: 258, text: "Task 1-1", pct: "100%", dot: "r" },
  { row: 4, left: 289, width: 258, base: "#94cf96", fill: "#4caf50", text: "Task 1-2", pct: "0%", dot: "l" },
  { row: 5, left: 150, width: 370, base: "#fdba66", fill: "#fb8c00", prog: 339, text: "Task 1-3" },
  { row: 6, left: 494, width: 280, base: "#6ea8fe", fill: "#0d6efd", text: "액티비티2", pct: "0%", dot: "r", top: 9 },
  { row: 7, left: 494, width: 280, base: "#ffda6a", text: "Task2-1", pct: "0%" },
  { row: 9, left: 368, width: 449, base: "#6ea8fe", fill: "#0d6efd", prog: 233, text: "액티비티 1", pct: "50%", tl: 6 },
  { row: 10, left: 367, width: 173, base: "#ff9797", fill: "#ff5252", prog: 116, text: "Task 1", pct: "60%", dot: "r" },
  { row: 11, left: 603, width: 280, base: "#a98eda", fill: "#6f42c1", prog: 114, text: "Task2", pct: "40%", dot: "l" },
];
const processBars: { row: number; text: string; bg: string; color: string }[] = [
  { row: 1, text: "프로세스 1 : 요구사항", bg: "#cfe2ff", color: "#0d6efd" },
  { row: 8, text: "프로세스 2 : 요구사항", bg: "#e2d9f3", color: "#6f42c1" },
];

export function GanttScreen() {
  const ROW = 56;
  const months = ["4월", "5월", "6월", "7월", "8월"];
  const bodyH = ROW * rows.length;
  return (
    <ProjectShell tab="일정" height={1158}>
      <div className={T}>
        <FilterBox>
          <div className="flex items-start justify-between">
            <SelectChip>내 일정만 보기</SelectChip>
            <FilterButton />
          </div>
        </FilterBox>
        <div className="mt-[10px] flex items-center justify-between">
          <div className="flex gap-[10px]">
            <Toggle items={["간트", "타임라인", "캘린더"]} on="간트" />
            <Toggle items={["월간", "주간"]} on="월간" />
          </div>
          <span className="flex h-[34px] items-center rounded-[3px] border border-[#cfd3dd] bg-white px-[8px] text-[14px] font-semibold leading-[21px] text-[#6b768c]">
            TODAY
          </span>
        </div>

        <div className="relative mt-[16px] flex h-[757px] overflow-hidden rounded-[8px] border border-[#cfd3dd]">
          {/* 왼쪽 표 */}
          <div className="w-[464px] shrink-0 border-r border-[#cfd3dd]">
            <div className="flex h-[85px] items-center bg-[#e7f2fd] text-[16px] font-medium leading-[24px]">
              <span className="w-[300px] p-[12px]">태스크명</span>
              <span className="p-[12px]">담당자</span>
            </div>
            {rows.map((r, i) => (
              <div key={i} className={`flex h-[56px] items-center border-t border-[#cfd3dd] ${r.level === "group" ? "bg-[#f6f7f8]" : "bg-white"}`}>
                <span
                  className={`flex w-[300px] items-center gap-[8px] py-[12px] pr-[12px] text-[16px] leading-[24px] ${
                    r.level === "group" ? "font-semibold" : r.level === "leaf" ? "text-[#6b768c]" : ""
                  }`}
                  style={{ paddingLeft: [12, 28, 44][r.indent] }}
                >
                  <span className="flex w-[24px] shrink-0">{r.caret && <MdKeyboardArrowDown size={24} className="text-[#212121]" />}</span>
                  {r.label}
                </span>
                <span className="p-[12px]">
                  <Profile name={ganttPeople[i]} />
                </span>
              </div>
            ))}
          </div>

          {/* 오른쪽 타임라인 */}
          <div className="relative w-[1044px] shrink-0">
            <div className="flex h-[85px]">
              {months.map((m, i) => (
                <div key={m} className={`flex-1 ${i ? "border-l border-[#cfd3dd]" : ""}`}>
                  <p className="flex h-[48px] items-center justify-center bg-[#e7f2fd] text-[16px] font-medium leading-[24px]">{m}</p>
                  <div className="flex h-[37px] bg-[#f6f7f8] text-[14px] leading-[21px] text-[#6b768c]">
                    {["1주차", "2주차", "3주차", "4주차"].map((w) => (
                      <span key={w} className="flex flex-1 items-center justify-center">
                        {w}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="relative" style={{ height: bodyH }}>
              {rows.map((_, i) => (
                <i key={i} className="absolute left-0 w-full border-t border-[#cfd3dd]" style={{ top: i * ROW, height: ROW }} />
              ))}
              {processBars.map((p) => (
                <div
                  key={p.row}
                  className="absolute flex h-[33px] items-center rounded-[6px] border px-[10px] text-[14px] leading-[21px]"
                  style={{ left: 2, width: 1053, top: p.row * ROW + 10, background: p.bg, borderColor: p.color, color: p.color }}
                >
                  {p.text}
                </div>
              ))}
              {bars.map((b, i) => (
                <div key={i} className="absolute h-[33px]" style={{ left: b.left, width: b.width, top: b.row * ROW + (b.top ?? 10) }}>
                  <div className="relative h-full overflow-hidden rounded-[8px]" style={{ background: b.base }}>
                    {b.prog ? <i className="absolute left-0 top-0 h-full rounded-[8px]" style={{ width: b.prog, background: b.fill }} /> : null}
                    <span className="absolute top-1/2 -translate-y-1/2 text-[14px] leading-[21px] text-white" style={{ left: b.tl ?? 9 }}>
                      {b.text}
                    </span>
                    {b.pct && (
                      <span className="absolute right-[7px] top-1/2 -translate-y-1/2 rounded-full bg-white/50 px-[6px] py-[2px] text-[12px] font-medium leading-[18px] text-[#212121]">
                        {b.pct}
                      </span>
                    )}
                  </div>
                  {b.dot && (
                    <i
                      className="absolute top-1/2 h-[11px] w-[11px] -translate-y-1/2 rounded-full border border-white"
                      style={{ background: b.fill, ...(b.dot === "r" ? { right: -6 } : { left: -5 }) }}
                    />
                  )}
                </div>
              ))}
              {/* 선후행 연결선 · 마일스톤 화살표 */}
              <svg className="pointer-events-none absolute left-0 top-0" width={1044} height={bodyH} fill="none" stroke="#6b768c" strokeWidth={1}>
                <path d="M264 194.5H269V250.5H283" />
                <path d="M546 586.5H574V642.5H597" />
                <path d="M780 362H840" />
                <path d="M280 247.5L283.5 250.5L280 253.5M594 639.5L597.5 642.5L594 645.5M837 359L840.5 362L837 365" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="absolute grid h-[28.28px] w-[28.28px] place-items-center" style={{ left: 841, top: 6 * ROW + 12 }}>
                <i className="h-[20px] w-[20px] rotate-45 border border-white bg-[#3d8bfd]" />
              </span>
            </div>
            {/* Today 라인 */}
            <i className="absolute w-[2px] bg-[#ff5252]" style={{ left: 493, top: 70, height: 655 }} />
            <b className="absolute flex h-[17px] w-[39px] items-center justify-center rounded-[4px] bg-[#ff5252] text-[11px] font-medium leading-[17px] tracking-normal text-white" style={{ left: 474, top: 60 }}>
              Today
            </b>
          </div>
        </div>
      </div>
    </ProjectShell>
  );
}

/* ───────────────────────── 업무 · 칸반 ───────────────────────── */

const statusTone: [string, Tone, boolean][] = [
  ["예정", "gray", true],
  ["진행중", "blue", true],
  ["지연", "red", false],
  ["완료", "green", true],
  ["중단", "orange", false],
];

function Badge11({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`inline-flex h-[17px] items-center rounded-[4px] px-[4px] text-[11px] font-medium leading-[17px] tracking-normal ${toneClass[tone]}`}>{children}</span>;
}

function StdBadge() {
  return <span className="inline-flex h-[17px] items-center rounded-[4px] bg-[#ffc107] px-[4px] text-[11px] font-medium leading-[17px] tracking-normal text-white">표준</span>;
}

function CommentBtn() {
  return (
    <span className="flex h-[22px] items-center rounded-[4px] bg-[#e7f2fd] px-[4px]">
      <BsChatDots size={12} className="text-[#6b768c]" />
    </span>
  );
}

/** Kanban Item : px18 · py16 · r12 · gap10 */
function KanbanItem({ title, level, std, arrow, children }: { title: string; level?: boolean; std?: boolean; arrow?: "up" | "down"; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-[10px] rounded-[12px] border border-[#cfd3dd] bg-white px-[18px] py-[16px]">
      {level && (
        <p className="flex items-center gap-[10px]">
          {std && <StdBadge />}
          <span className="text-[12px] font-medium leading-[18px] text-[#6b768c]">P001 프로세스</span>
        </p>
      )}
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-[10px]">
          <span className="text-[16px] font-semibold leading-[24px]">{title}</span>
          <CommentBtn />
        </span>
        <span className="flex h-[24px] w-[24px]">
          {arrow === "down" && <MdKeyboardArrowDown size={24} />}
          {arrow === "up" && <MdKeyboardArrowUp size={24} />}
        </span>
      </div>
      {children}
    </div>
  );
}

export function KanbanScreen() {
  const cols: { name: string; count: number; bar: string; bg: string; fg: string }[] = [
    { name: "백로그", count: 4, bar: "#b7becd", bg: "#f2f2f2", fg: "#212121" },
    { name: "진행중", count: 4, bar: "#0d6efd", bg: "#cfe2ff", fg: "#3d8bfd" },
    { name: "검토", count: 3, bar: "#fb8c00", bg: "#fee8cc", fg: "#fca333" },
    { name: "완료", count: 2, bar: "#4caf50", bg: "#dbefdc", fg: "#70bf73" },
  ];
  return (
    <ProjectShell tab="업무" height={1222}>
      <div className={T}>
        <FilterBox>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-[10px]">
              <SelectChip>내 업무만 보기</SelectChip>
              <span className="flex h-[34px] items-center gap-[8px] rounded-[2px] border border-[#cfd3dd] bg-white px-[8px] text-[14px] leading-[16.8px]">
                <span className="flex gap-[5px]">
                  업무 카테고리 :<span className="text-[#6b768c]">전체</span>
                </span>
                <MdClose size={12} className="text-[#6b768c]" />
              </span>
            </div>
            <FilterButton />
          </div>
          <div className="flex items-center gap-[17px] border-t border-[#cfd3dd] pt-[14px] text-[14px] leading-[21px]">
            {[
              ["담당자", "담당자를 선택하세요.", true],
              ["업무 카테고리", "전체", false],
            ].map(([l, v, ph]) => (
              <div key={String(l)} className="flex flex-col gap-[6px]">
                {l}
                <span className="flex h-[34px] w-[200px] items-center justify-between rounded-[4px] border border-[#cfd3dd] bg-white px-[12px]">
                  <span className={ph ? "text-[#b7becd]" : ""}>{v}</span>
                  <MdKeyboardArrowDown size={16} />
                </span>
              </div>
            ))}
            <div className="flex flex-col gap-[6px]">
              마감일
              <span className="flex h-[34px] w-[200px] items-center justify-between rounded-[4px] border border-[#cfd3dd] bg-white px-[10px]">
                <span className="text-[#b7becd]">YYYY-MM-DD</span>
                <IoCalendarClearOutline size={14} />
              </span>
            </div>
          </div>
        </FilterBox>
        <div className="mt-[18px] flex items-center justify-between">
          <Toggle items={["칸반", "리스트", "테이블", "그래프"]} on="칸반" />
          <TextButton>등록</TextButton>
        </div>
        <div className="mt-[18px] flex gap-[14px]">
          {cols.map((c, ci) => (
            <div key={c.name} className="flex h-[704px] w-[366.5px] flex-col gap-[14px] rounded-[8px] bg-[#f6f7f8] px-[10px] py-[14px]">
              <div className="flex items-center gap-[16px] px-[10px] py-[8px]">
                <span className="flex items-center gap-[12px] text-[18px] font-semibold leading-[27px]">
                  <i className="h-[27px] w-[8px]" style={{ background: c.bar }} />
                  {c.name}
                </span>
                <span className="flex h-[20px] items-center rounded-[26px] px-[8px] text-[12px] font-medium leading-[18px]" style={{ background: c.bg, color: c.fg }}>
                  {c.count}
                </span>
              </div>
              <div className="flex flex-col gap-[10px]">
                <KanbanItem title="액티비티 업무 1" level std={ci === 2} arrow="down">
                  <ul className="flex flex-col gap-[4px]">
                    {statusTone.map(([s, t, cm], i) => (
                      <li key={s} className="flex h-[34px] items-center justify-between rounded-[4px] border border-[#cfd3dd] bg-[#f6f7f8] px-[8px] py-[6px]">
                        <span className="flex items-center gap-[6px]">
                          <span className="w-[40px]">
                            <Badge11 tone={t}>{s}</Badge11>
                          </span>
                          <span className="whitespace-pre text-[12px] leading-[18px]">{`태스크 업무명  ${i + 1}`}</span>
                        </span>
                        {cm && <CommentBtn />}
                      </li>
                    ))}
                  </ul>
                </KanbanItem>
                <KanbanItem title="태스크 업무 1" />
                <KanbanItem title="태스크 업무 2" level std={ci === 3} arrow="up" />
                <KanbanItem title="액티비티 업무 2" level std={ci === 3} arrow="up" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </ProjectShell>
  );
}

/* ───────────────────────── 채팅 ───────────────────────── */

function MoreButton() {
  return (
    <span className="flex h-[41px] w-full items-center justify-center gap-[6px] rounded-[6px] bg-[#cfe5fc] text-[14px] font-medium leading-[21px] text-[#6b768c]">
      <RiAddCircleLine size={16} />
      더보기
    </span>
  );
}

function Accordion({ title, count, children }: { title: string; count: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-[16px] rounded-[8px] border border-[#cfd3dd] bg-white px-[14px] py-[18px]">
      <div className="flex items-center justify-between px-[4px]">
        <span className="flex items-center gap-[6px]">
          <b className="text-[14px] font-semibold leading-[21px]">{title}</b>
          <span className="flex h-[16px] items-center rounded-[26px] bg-[#f2f3f5] px-[8px] text-[11px] font-medium leading-[17px] tracking-normal">{count}</span>
        </span>
        <MdKeyboardArrowUp size={24} />
      </div>
      {children}
      <MoreButton />
    </div>
  );
}

type Msg = { me?: boolean; text: string };
const msgs: Msg[] = [{ text: "확인했습니다. 결재 진행할게요." }, { text: "확인했습니다. 결재 진행할게요." }, { me: true, text: "확인했습니다. 결재 진행할게요." }, { text: "네. 감사합니다." }];

export function ChatScreen() {
  return (
    <ProjectShell tab="채팅" height={1080} gap={10}>
      <div className={`flex h-[784px] ${T}`}>
        {/* 채팅방 목록 */}
        <aside className="flex w-[252px] shrink-0 flex-col gap-[18px] rounded-l-[10px] border-r border-[#cfd3dd] bg-[#f6f7f8] p-[10px] text-[14px] leading-[21px]">
          <div className="flex flex-col gap-[4px]">
            <p className="flex items-center justify-between pl-[8px]">
              <b className="font-bold text-[#949daf]">채팅방</b>
              <span className="grid h-[28px] w-[28px] place-items-center rounded-[4px] border border-[#949daf] bg-white">
                <AiOutlinePlus size={12} />
              </span>
            </p>
            <ul className="flex flex-col gap-[2px]">
              {(
                [
                  ["일반", 0],
                  ["공지사항", 3],
                  ["개발", 3],
                  ["디자인", 0],
                  ["QA", 3],
                ] as const
              ).map(([n, c]) => (
                <li key={n} className={`flex items-center justify-between rounded-[4px] px-[10px] py-[8px] ${n === "디자인" ? "bg-[#e7f2fd]" : ""}`}>
                  <span className="flex items-center gap-[14px]">
                    <b className="font-bold text-[#b7becd]">#</b>
                    <span className={n === "디자인" ? "font-semibold text-[#097bed]" : ""}>{n}</span>
                  </span>
                  {c > 0 && (
                    <span className="grid h-[21px] w-[21px] place-items-center rounded-full bg-[#ff5252] text-[11px] font-medium leading-[17px] tracking-normal text-white">{c}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-[8px]">
            <p className="flex items-center gap-[4px] pl-[8px] text-[#949daf]">
              <b className="font-bold">다이렉트 메세지</b>
              <span className="text-[12px] font-medium leading-[18px]">(4)</span>
            </p>
            <ul className="flex flex-col gap-[6px]">
              {["홍길동", "김철수", "이영희", "박민수"].map((n) => (
                <li key={n}>
                  <Profile name={n} badge />
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* 채팅방 */}
        <section className="flex w-[644px] shrink-0 flex-col justify-between border-r border-[#cfd3dd] px-[16px]">
          <div className="flex flex-col gap-[10px]">
            <div className="flex flex-col gap-[8px]">
              <div className="flex flex-col gap-[10px] border-b border-[#cfd3dd] pb-[8px] pt-[12px]">
                <div className="flex items-center justify-between">
                  <b className="text-[18px] font-bold leading-[27px]">디자인</b>
                  <span className="flex items-center gap-[4px] text-[16px] leading-[24px]">
                    <span className="flex">
                      {["홍길동", "김철수", "이영희"].map((n, i) => (
                        <span key={n} className={`flex rounded-full ring-[1.33px] ring-white ${i < 2 ? "-mr-[11px]" : ""}`}>
                          <Avatar name={n} size={24} />
                        </span>
                      ))}
                    </span>
                    +1
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-[8px] border border-[#cfd3dd] bg-white p-[8px]">
                  <span className="flex items-center gap-[6px] px-[4px] text-[16px] leading-[24px] text-[#b7becd]">
                    <IoSearch size={12} />
                    검색어를 입력해주세요.
                  </span>
                  <AiFillCloseCircle size={16} className="text-[#b7becd]" />
                </div>
              </div>
              <div className="flex items-center gap-[8px] rounded-[4px] bg-[#e7f2fd] p-[8px]">
                <span className="flex flex-1 items-center gap-[4px] text-[14px] leading-[21px]">
                  <RiPushpin2Fill size={18} className="text-[#097bed]" />
                  마일스톤 M2 일정 - 이번 주 금요일까지
                </span>
                <RiArrowDropUpLine size={20} className="text-[#9ca3af]" />
              </div>
            </div>
            <div className="flex flex-col items-center gap-[20px]">
              <span className="flex h-[17px] items-center rounded-full bg-[#f2f3f5] px-[4px] text-[11px] font-medium leading-[17px] tracking-normal text-[#6b768c]">2026년 6월 10일</span>
              <div className="flex w-full flex-col gap-[16px] px-[10px]">
                {msgs.map((m, i) =>
                  m.me ? (
                    <div key={i} className="flex items-end justify-end gap-[10px]">
                      <span className="flex flex-col items-end text-[12px] leading-[18px] text-[#6b768c]">
                        <span className="flex items-center gap-[4px] text-[#097bed]">
                          <RiArrowLeftSLine size={16} />
                          읽음 1
                        </span>
                        오전 10:24
                      </span>
                      <span className="max-w-[200px] whitespace-nowrap rounded-[8px] bg-[#e7f2fd] p-[10px] text-[14px] leading-[21px]">{m.text}</span>
                    </div>
                  ) : (
                    <div key={i} className="flex items-end gap-[10px]">
                      <div className="flex items-start gap-[5px]">
                        <Avatar name="홍길동" size={40} />
                        <div className="flex flex-col items-start gap-[5px]">
                          <p className="flex gap-[2px] text-[14px] font-medium leading-[21px]">
                            홍길동 <span>/</span> 책임
                          </p>
                          <span className="whitespace-nowrap rounded-[8px] bg-[#f6f7f8] p-[10px] text-[14px] leading-[21px]">{m.text}</span>
                        </div>
                      </div>
                      <span className="flex flex-col text-[12px] leading-[18px] text-[#6b768c]">
                        <span className="flex items-center gap-[4px]">
                          읽음 1
                          <RiArrowRightSLine size={16} />
                        </span>
                        오전 10:24
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>
          <div className="flex h-[106px] flex-col justify-between rounded-[10px] bg-[#e7f2fd] px-[10px] py-[8px]">
            <p className="text-[14px] leading-[21px] text-[#b7becd]">메세지를 입력해주세요. (Enter : 전송 / Shift+Enter : 줄바꿈)</p>
            <span className="py-[4px]">
              <span className="grid h-[25px] w-[25px] place-items-center rounded-full bg-[#f6f7f8]">
                <LuPlus size={16} className="text-[#6b768c]" />
              </span>
            </span>
          </div>
        </section>

        {/* 공유파일 · 북마크 */}
        <aside className="flex w-[612px] shrink-0 flex-col gap-[10px] pl-[16px]">
          <Accordion title="공유파일" count="280개 / 1GB">
            <div className="flex flex-col gap-[8px]">
              {[
                ["PDF", "UI 설계_시작일변경.pdf"],
                ["JPG", "UI 설계_시작일변경.jpg"],
              ].map(([k, n]) => (
                <div key={k} className="flex items-center justify-between text-[12px] leading-[18px]">
                  <span className="flex items-center gap-[10px]">
                    <span className="flex h-[17px] items-center rounded-[4px] bg-[#6b6b6b] px-[4px] text-[11px] font-medium leading-[17px] tracking-normal text-white">{k}</span>
                    <span className="flex w-[109px] flex-col whitespace-nowrap">
                      <span className="text-[#6b768c]">2026.04.17</span>
                      {n}
                    </span>
                  </span>
                  <span className="flex items-center gap-[14px] text-[#6b768c]">
                    1.1MB
                    <span className="rounded-[4px] bg-white px-[4px] py-[2px] font-semibold">다운로드</span>
                  </span>
                </div>
              ))}
            </div>
          </Accordion>
          <Accordion title="북마크 메세지" count="13개">
            <div className="flex flex-col gap-[8px] text-[12px] leading-[18px]">
              {[
                ["요구 사항정의서 v1.2 첨부했어요.", "김철수"],
                ["M2 일정 확인 부탁드립니다.", "이영희"],
              ].map(([t, w]) => (
                <div key={t} className="flex flex-col rounded-[4px] bg-[#f6f7f8] px-[8px] py-[4px]">
                  {t}
                  <span className="flex gap-[2px] text-[#6b768c]">
                    {w} <span>책임</span>
                  </span>
                </div>
              ))}
            </div>
          </Accordion>
        </aside>
      </div>
    </ProjectShell>
  );
}

/* ───────────────────────── 멤버 ───────────────────────── */

const statusBadge = {
  활성: "border-[#3d8bfd] bg-[#cfe2ff] text-[#0d6efd]",
  부분: "border-[#fca333] bg-[#fee8cc] text-[#fb8c00]",
} as const;

export function MemberScreen() {
  const m: { role: string; tone: Tone | "solid"; dept: string; mail: string; rate: number; color: string; st: keyof typeof statusBadge }[] = [
    { role: "PM", tone: "solid", dept: "기획팀", mail: "kim", rate: 75, color: "#0766c5", st: "활성" },
    { role: "프론트엔드", tone: "red", dept: "개발팀", mail: "lee", rate: 75, color: "#0766c5", st: "활성" },
    { role: "백엔드", tone: "blue", dept: "개발팀", mail: "park", rate: 75, color: "#0766c5", st: "활성" },
    { role: "디자이너", tone: "pink", dept: "디자인팀", mail: "choi", rate: 50, color: "#4caf50", st: "활성" },
    { role: "QA", tone: "orange", dept: "품질팀", mail: "jung", rate: 50, color: "#4caf50", st: "활성" },
    { role: "데이터분석", tone: "green", dept: "분석팀", mail: "kang", rate: 50, color: "#4caf50", st: "활성" },
    { role: "DevOps", tone: "purple", dept: "인프라팀", mail: "yun", rate: 25, color: "#ff5252", st: "부분" },
    { role: "백엔드", tone: "blue", dept: "개발팀", mail: "im", rate: 25, color: "#ff5252", st: "활성" },
  ];
  const cols = "grid-cols-[200px_200px_200px_200px_200px_200px_200px_160px]";
  const cell = "flex h-full items-center overflow-hidden p-[12px]";
  return (
    <ProjectShell tab="멤버" height={1140} gap={10}>
      <div className={T}>
        <div className="flex items-center justify-between">
          <p className="flex gap-[6px] text-[16px] font-semibold leading-[24px]">
            전체 <span className="text-[#097bed]">8</span>
          </p>
          <TextButton>등록</TextButton>
        </div>
        <div className="mt-[10px] overflow-hidden rounded-[8px] border border-[#cfd3dd]">
          <div className={`grid h-[48px] w-[1560px] ${cols} bg-[#e7f2fd] text-[16px] font-medium leading-[24px]`}>
            {["이름", "역할", "소속", "이메일", "참여기간", "가동률", "상태", "관리"].map((h) => (
              <span key={h} className={cell}>
                {h}
              </span>
            ))}
          </div>
          {m.map((r, i) => (
            <div key={i} className={`grid h-[56px] w-[1560px] ${cols} border-t border-[#cfd3dd] text-[16px] leading-[24px] ${i % 2 ? "bg-[#f6f7f8]" : "bg-white"}`}>
              <span className={cell}>
                <Profile name="홍길동" />
              </span>
              <span className={cell}>
                <span
                  className={`flex h-[25px] items-center rounded-full px-[6px] text-[14px] font-medium leading-[21px] ${r.tone === "solid" ? "bg-[#0d6efd] text-white" : toneClass[r.tone]}`}
                >
                  {r.role}
                </span>
              </span>
              <span className={cell}>{r.dept}</span>
              <span className={cell}>{r.mail}@example.com</span>
              <span className={`${cell} whitespace-nowrap`}>2026-01-01 ~ 2026-12-31</span>
              <span className={`${cell} gap-[7px]`}>
                <i className="relative h-[8px] flex-1 overflow-hidden rounded-full border border-[#cfd3dd] bg-[#f2f3f5] shadow-[inset_0_1.5px_2px_0_#0000001a]">
                  <b className="absolute -inset-y-px -left-px block" style={{ width: `calc(${r.rate}% + 1px)`, background: r.color }} />
                </i>
                <b className="w-[38px] text-right text-[14px] font-bold leading-[21px]" style={{ color: r.color }}>
                  {r.rate}%
                </b>
              </span>
              <span className={cell}>
                <span className={`flex h-[25px] items-center rounded-[4px] border px-[6px] text-[14px] font-medium leading-[21px] ${statusBadge[r.st]}`}>{r.st}</span>
              </span>
              <span className={cell}>
                <span className="grid h-[28px] w-[28px] place-items-center rounded-[4px] border border-[#949daf] bg-white">
                  <MdMoreVert size={12} />
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </ProjectShell>
  );
}
