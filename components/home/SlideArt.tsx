import { Badge } from "@/components/ui/badge/Badge";

/*
 * 홈 슬라이드 패널 안에 직접 그리는 그림 (01~04).
 * 실제 화면·데이터를 쓰지 않고, 각 프로젝트의 성격만 보이게 단순화한 가상 구성이다.
 *
 * 구성: 패널 위쪽 번호 아래에서 시작해 아래쪽으로 잘려 나가는 "화면 조각" 카드.
 * 아래는 패널 배경색으로 서서히 덮어, 그 위에 놓이는 제목이 읽히게 한다.
 * Tailwind가 클래스를 찾을 수 있도록 색 클래스는 전체 이름을 문자열 그대로 적는다.
 */

// 카드 — 번호(위) 아래에서 시작, 좌우 여백 12, 아래는 잘려 나감
function Screen({ tone, children }: { tone: string; children: React.ReactNode }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-x-12 bottom-0 top-36 flex flex-col gap-8 overflow-hidden rounded-t-4 bg-white/90 p-10 shadow-sm">
        {children}
      </div>
      {/* 아래쪽 페이드 — 제목 가독성 */}
      <div
        className="absolute inset-x-0 bottom-0 h-[110px]"
        style={{
          background: `linear-gradient(to top, var(--color-palette-${tone}-100) 35%, transparent)`,
        }}
      />
    </div>
  );
}

// 01 · 주행 데이터 — 상태 칩 + 신호 그래프 2개 + 이벤트 목록
function DrivingDataArt() {
  const events = [
    ["bg-palette-red-500", "w-3/4", "w-6"],
    ["bg-palette-orange-500", "w-1/2", "w-4"],
    ["bg-palette-blue-500", "w-2/3", "w-5"],
    ["bg-palette-green-500", "w-3/5", "w-4"],
    ["bg-palette-blue-500", "w-1/2", "w-6"],
  ];
  return (
    <Screen tone="blue">
      <div className="flex gap-4">
        <Badge color="green" type="soft" size="sm">정상</Badge>
        <Badge color="orange" type="soft" size="sm">경고</Badge>
        <Badge color="red" type="soft" size="sm">사고</Badge>
      </div>
      <div className="rounded-2 border border-foreground/10 p-6">
        <svg viewBox="0 0 100 56" className="h-auto w-full" fill="none">
          {[14, 28, 42].map((y) => (
            <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="currentColor" strokeOpacity="0.1" />
          ))}
          <polyline
            points="0,40 8,34 16,38 24,22 32,28 40,10 48,16 56,34 64,26 72,30 80,18 90,24 100,14"
            stroke="#3b82f6"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <polyline
            points="0,48 14,46 28,50 42,42 56,48 70,40 84,46 100,42"
            stroke="#a1a1aa"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="48" y1="0" x2="48" y2="56" stroke="#ef4444" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
      </div>
      <div className="flex gap-6">
        {[
          ["bg-palette-blue-100", "w-2/3"],
          ["bg-palette-orange-100", "w-1/2"],
        ].map(([bg, w], i) => (
          <div key={i} className={`flex h-36 flex-1 flex-col justify-between rounded-2 p-6 ${bg}`}>
            <span className={`h-4 rounded-full bg-foreground/30 ${w}`} />
            <span className="h-8 w-1/2 rounded-full bg-foreground/60" />
          </div>
        ))}
      </div>
      <ul className="flex flex-col gap-8">
        {events.map(([dot, bar, tail], i) => (
          <li key={i} className="flex items-center gap-6">
            <span className={`size-6 shrink-0 rounded-full ${dot}`} />
            <span className={`h-4 rounded-full bg-foreground/15 ${bar}`} />
            <span className={`ml-auto h-4 rounded-full bg-foreground/10 ${tail}`} />
          </li>
        ))}
      </ul>
    </Screen>
  );
}

// 02 · 프로젝트 관리 — 간트 막대 + 마일스톤 + 오늘선
function ScheduleArt() {
  const rows = [
    ["left-0", "w-1/2", "bg-palette-green-500"],
    ["left-[18%]", "w-[40%]", "bg-palette-blue-500"],
    ["left-[30%]", "w-[55%]", "bg-palette-green-700"],
    ["left-[8%]", "w-[28%]", "bg-palette-orange-500"],
    ["left-[52%]", "w-[42%]", "bg-palette-blue-700"],
    ["left-[28%]", "w-[34%]", "bg-palette-green-500"],
    ["left-[60%]", "w-[36%]", "bg-palette-orange-500"],
    ["left-[12%]", "w-[44%]", "bg-palette-blue-500"],
    ["left-[40%]", "w-[50%]", "bg-palette-green-700"],
    ["left-[70%]", "w-[26%]", "bg-palette-blue-700"],
  ];
  return (
    <Screen tone="green">
      <div className="flex gap-4">
        <Badge color="green" type="soft" size="sm">진행</Badge>
        <Badge color="blue" type="soft" size="sm">예정</Badge>
        <Badge color="gray" type="soft" size="sm">완료</Badge>
      </div>
      <div className="flex justify-between text-[9px] text-muted-foreground">
        <span>1주</span>
        <span>2주</span>
        <span>3주</span>
        <span>4주</span>
      </div>
      <div className="relative flex flex-col gap-8">
        {/* 주 구분선 */}
        {["left-1/4", "left-1/2", "left-3/4"].map((l) => (
          <span key={l} aria-hidden className={`absolute inset-y-0 w-px bg-foreground/10 ${l}`} />
        ))}
        {/* 오늘선 */}
        <span aria-hidden className="absolute -inset-y-2 left-[45%] w-px bg-palette-red-500" />
        {rows.map(([left, width, color], i) => (
          <div key={i} className="relative h-8">
            <span className={`absolute top-0 h-8 rounded-full ${left} ${width} ${color}`} />
          </div>
        ))}
        {/* 마일스톤 */}
        <span aria-hidden className="absolute -bottom-4 left-[72%] size-8 rotate-45 bg-foreground" />
        <span aria-hidden className="absolute -bottom-4 left-[26%] size-8 rotate-45 bg-foreground/40" />
      </div>
    </Screen>
  );
}

// 03 · ABOUT ME — 이름 타이포 (패널 가운데에 크게)
function AboutArt() {
  return (
    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-8" aria-hidden>
      <span className="absolute size-[190px] rounded-full border border-foreground/15" />
      <span className="absolute size-[130px] rounded-full border border-foreground/25" />
      <span className="relative font-heading-4 text-foreground">김연지</span>
      <span className="relative font-body-sm-medium text-muted-foreground">UI/UX Designer</span>
    </div>
  );
}

// 04 · 디자인 시스템 — 팔레트 + 컴포넌트 샘플
function DesignSystemArt() {
  const swatches = [
    "bg-palette-blue-100",
    "bg-palette-blue-400",
    "bg-palette-blue-500",
    "bg-palette-blue-700",
    "bg-palette-green-500",
    "bg-palette-orange-500",
    "bg-palette-red-500",
    "bg-palette-purple-500",
    "bg-palette-pink-500",
    "bg-palette-yellow-500",
    "bg-palette-teal-500",
    "bg-palette-indigo-500",
  ];
  return (
    <Screen tone="orange">
      <div className="grid grid-cols-4 gap-4">
        {swatches.map((s) => (
          <span key={s} className={`aspect-[4/3] rounded-2 ${s}`} />
        ))}
      </div>
      <div className="flex flex-wrap gap-4">
        <Badge color="blue" type="solid" size="sm">Solid</Badge>
        <Badge color="blue" type="soft" size="sm">Soft</Badge>
        <Badge color="blue" type="outline" size="sm">Outline</Badge>
      </div>
      <span className="flex h-24 shrink-0 items-center justify-center rounded-4 bg-palette-blue-500 text-[10px] font-medium text-white">
        Button
      </span>
      <span className="flex h-24 shrink-0 items-center rounded-4 border border-foreground/20 bg-white px-8 text-[10px] text-muted-foreground">
        Input
      </span>
      <div className="flex items-center gap-8">
        <span className="relative h-12 w-24 shrink-0 rounded-full bg-palette-blue-500">
          <span className="absolute right-2 top-2 size-8 rounded-full bg-white" />
        </span>
        <span className="size-12 shrink-0 rounded-2 border border-palette-blue-500 bg-palette-blue-500" />
        <span className="size-12 shrink-0 rounded-2 border border-foreground/30 bg-white" />
        <span className="h-4 flex-1 rounded-full bg-foreground/15" />
      </div>
    </Screen>
  );
}

const ARTS: Record<string, () => React.ReactElement> = {
  "/projects/driving-data": DrivingDataArt,
  "/projects/project-management": ScheduleArt,
  "/about": AboutArt,
  "/projects/design-system": DesignSystemArt,
};

export function SlideArt({ href }: { href: string }) {
  const Art = ARTS[href];
  return Art ? <Art /> : null;
}
