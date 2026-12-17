"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";

/*
 * 01 프로젝트 "차량 상태" 화면 재구성 (실제 화면 캡처 아님 — 가상 데이터로 다시 그린 것)
 *
 *   ┌ 차량 다이어그램 ──────────────┐ ┌ 오른쪽 패널 ────────┐
 *   │ 왼쪽 라벨 · 차량(SVG) · 오른쪽 라벨 │ │ More Vehicle Status │
 *   │ 필터(충돌 · 문잠김 · 문열림 · …)   │ │ 사고 / 차량 / 에어백 │
 *   │ 재생 타임라인(이벤트 구간 표시)   │ │ 문열림 / 안전벨트    │
 *   └────────────────────────────┘ └──────────────────┘
 *
 * 대외비: 차종 · 연식 · 고객사 고유 기능명 · 내부 용어는 Data 01, 02 … 로 바꿨다.
 * 다이어그램 주변 항목(에어백 · 도어 · 안전벨트 등)은 일반 차량 용어라 그대로 둔다.
 */

type Group = "crash" | "lock" | "door" | "airbag" | "belt";

const FILTERS: { key: Group; label: string }[] = [
  { key: "crash", label: "충돌" },
  { key: "lock", label: "문잠김" },
  { key: "door", label: "문열림" },
  { key: "airbag", label: "에어백" },
  { key: "belt", label: "안전벨트" },
];

type Status = { label: string; value: string; alert?: boolean; group: Group };

// 차량 왼쪽 · 오른쪽에 세로로 놓이는 라벨 (위에서 아래 순서 = 차 앞에서 뒤)
const LEFT: Status[] = [
  {
    label: "Left Side Airbag",
    value: "Detected",
    alert: true,
    group: "airbag",
  },
  { label: "Left Crash", value: "Off", group: "crash" },
  { label: "Driver Airbag", value: "Detected", alert: true, group: "airbag" },
  { label: "Seat Belt", value: "Off", group: "belt" },
  { label: "FL Door", value: "Open", alert: true, group: "door" },
  { label: "FL Door Lock", value: "Lock", group: "lock" },
  { label: "RL Door", value: "Close", group: "door" },
  { label: "RL Door Lock", value: "Unlock", alert: true, group: "lock" },
  { label: "2nd Row Left Seat Belt", value: "Off", group: "belt" },
];
const RIGHT: Status[] = [
  {
    label: "Right Side Airbag",
    value: "Detected",
    alert: true,
    group: "airbag",
  },
  { label: "Right Crash", value: "Off", group: "crash" },
  {
    label: "Assistant Airbag",
    value: "Detected",
    alert: true,
    group: "airbag",
  },
  { label: "Assistant Seat Belt", value: "On", alert: true, group: "belt" },
  { label: "FR Door", value: "Close", group: "door" },
  { label: "FR Door Lock", value: "Lock", group: "lock" },
  { label: "RR Door", value: "Open", alert: true, group: "door" },
  { label: "RR Door Lock", value: "Lock", group: "lock" },
  { label: "2nd Row Right Seat Belt", value: "Off", group: "belt" },
];
const TOP: Status[] = [
  { label: "Front Crash", value: "Detected", alert: true, group: "crash" },
];
const BOTTOM: Status[] = [
  { label: "2nd Row Center Seat Belt", value: "Off", group: "belt" },
  { label: "Trunk/Tailgate", value: "Open", alert: true, group: "door" },
  { label: "Trunk/Tailgate Lock", value: "Lock", group: "lock" },
  { label: "Rear Crash", value: "Off", group: "crash" },
];

const MORE: Status[] = [
  {
    label: "3rd Row Left Side Airbag",
    value: "Detected",
    alert: true,
    group: "airbag",
  },
  {
    label: "3rd Row Right Side Airbag",
    value: "Detected",
    alert: true,
    group: "airbag",
  },
  {
    label: "4th Row Left Side Airbag",
    value: "Detected",
    alert: true,
    group: "airbag",
  },
  {
    label: "4th Row Right Side Airbag",
    value: "Detected",
    alert: true,
    group: "airbag",
  },
  {
    label: "2nd Row Center Seat Belt",
    value: "On",
    alert: true,
    group: "belt",
  },
  { label: "3rd Row Left Seat Belt", value: "On", alert: true, group: "belt" },
  {
    label: "3rd Row Center Seat Belt",
    value: "On",
    alert: true,
    group: "belt",
  },
  { label: "3rd Row Right Seat Belt", value: "On", alert: true, group: "belt" },
];

// 오른쪽 패널 — 보안에 걸리는 이름은 Data 01, 02 …
const INFO: { title: string; rows: [string, string][] }[] = [
  {
    title: "사고 정보",
    rows: [
      ["E-Call", "O"],
      ["주행 속도 (사고 시점)", "50 km/h"],
      ["Data 01", "5회"],
    ],
  },
  {
    title: "차량 정보",
    rows: [
      ["차종", "Data 02"],
      ["연식", "Data 03"],
      ["운전자 보조 기능", "Data 04"],
    ],
  },
  {
    title: "에어백",
    rows: [
      ["전방 충돌", "First Stage Only"],
      ["측면 충돌", "Driver Side"],
      ["전복", "-"],
      ["측면 충돌 (문 잠금 해제)", "-"],
      ["Data 05", "O"],
      ["Data 06", "O"],
    ],
  },
  {
    title: "문열림",
    rows: [
      ["운전석", "Open"],
      ["조수석", "Close"],
      ["2열 좌측", "Close"],
      ["2열 우측", "Close"],
    ],
  },
  {
    title: "안전벨트",
    rows: [
      ["운전석", "Belt"],
      ["1열 중앙", "Belt"],
      ["조수석", "Unbelt"],
      ["2열 좌측", "Belt"],
      ["2열 중앙", "Belt"],
      ["2열 우측", "Belt"],
    ],
  },
];

// 타임라인 이벤트 구간 (0~30초 중 비율)
const DURATION = 30;
const EVENTS = [
  { from: 0.3, to: 0.36 },
  { from: 0.76, to: 0.79 },
];

function StatusPill({ s, hidden }: { s: Status; hidden: boolean }) {
  return (
    <li
      // 좁은 칸에서는 값이 다음 줄로 내려가도록 wrap (글자를 자르지 않는다)
      className={`flex flex-wrap items-center justify-between gap-x-8 gap-y-2 rounded-6 border border-border bg-background px-8 py-4 transition-opacity ${
        hidden ? "opacity-20" : ""
      }`}
    >
      <span className="flex min-w-0 items-center gap-6">
        <span
          aria-hidden
          className={`size-6 shrink-0 rounded-full ${s.alert ? "bg-palette-red-500" : "bg-constant-base-500"}`}
        />
        <span className="font-body-xs-medium text-foreground">{s.label}</span>
      </span>
      <span
        className={`shrink-0 font-body-xs-regular ${s.alert ? "text-palette-red-600" : "text-muted-foreground"}`}
      >
        {s.value}
      </span>
    </li>
  );
}

// 위에서 본 차량 — 충돌 구간 · 열린 문 · 좌석(안전벨트)을 색으로 표시
function CarTopView() {
  const red = "#ffbaba"; // palette-red-200
  const redLine = "#ff7575"; // palette-red-400
  const gray = "#e6e9ef";
  const body = "#cfd3dd";
  return (
    <svg
      viewBox="0 0 240 400"
      className="mx-auto h-auto w-full max-w-[220px]"
      role="img"
      aria-label="차량 상태 다이어그램"
    >
      {/* 충돌 구간 막대: 전방 감지(빨강), 좌 · 우 · 후방 미감지(회색) */}
      <rect x="60" y="4" width="120" height="8" rx="4" fill={red} />
      <rect x="14" y="70" width="8" height="260" rx="4" fill={gray} />
      <rect x="218" y="70" width="8" height="260" rx="4" fill={gray} />
      <rect x="60" y="388" width="120" height="8" rx="4" fill={gray} />

      {/* 열린 문: 운전석(FL) · 2열 우측(RR) */}
      <path
        d="M52 142 L20 206 L28 212 L56 160 Z"
        fill={red}
        stroke={redLine}
        strokeWidth="1.5"
      />
      <path
        d="M188 236 L220 300 L212 306 L184 254 Z"
        fill={red}
        stroke={redLine}
        strokeWidth="1.5"
      />

      {/* 차체 */}
      <rect
        x="52"
        y="24"
        width="136"
        height="352"
        rx="56"
        fill="#fff"
        stroke={body}
        strokeWidth="2"
      />
      {/* 앞 유리 · 뒷 유리 */}
      <path
        d="M72 104 Q120 84 168 104 L160 130 Q120 118 80 130 Z"
        fill="#f2f3f5"
        stroke={body}
      />
      <path
        d="M80 322 Q120 332 160 322 L166 344 Q120 358 74 344 Z"
        fill="#f2f3f5"
        stroke={body}
      />
      {/* 트렁크 열림 */}
      <path
        d="M78 352 Q120 372 162 352 L158 368 Q120 384 82 368 Z"
        fill={red}
        stroke={redLine}
      />

      {/* 1열 좌석 + 핸들 */}
      <rect
        x="74"
        y="150"
        width="34"
        height="44"
        rx="8"
        fill={red}
        stroke={redLine}
      />
      <rect
        x="132"
        y="150"
        width="34"
        height="44"
        rx="8"
        fill={red}
        stroke={redLine}
      />
      <circle
        cx="91"
        cy="138"
        r="9"
        fill="#fff"
        stroke="#6b768c"
        strokeWidth="2"
      />
      <line
        x1="82"
        y1="138"
        x2="100"
        y2="138"
        stroke="#6b768c"
        strokeWidth="2"
      />
      {/* 2열 좌석 3개 */}
      {[70, 103, 136].map((x) => (
        <rect
          key={x}
          x={x}
          y="232"
          width="30"
          height="42"
          rx="8"
          fill={red}
          stroke={redLine}
        />
      ))}
      {/* 사이드미러 */}
      <rect x="40" y="128" width="12" height="8" rx="3" fill={body} />
      <rect x="188" y="128" width="12" height="8" rx="3" fill={body} />
    </svg>
  );
}

export function VehicleStatusDemo() {
  const [active, setActive] = useState<Set<Group>>(
    new Set(FILTERS.map((f) => f.key)),
  );
  const [moreOpen, setMoreOpen] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);

  // 재생: 30초짜리 기록을 6초 동안 훑는다 (데모용)
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setTime((t) => {
        const next = t + 0.5;
        if (next >= DURATION) {
          setPlaying(false);
          return DURATION;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [playing]);

  const toggle = (g: Group) =>
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(g)) next.delete(g);
      else next.add(g);
      return next;
    });

  const isHidden = (s: Status) => !active.has(s.group);
  const progress = time / DURATION;
  const fmt = (t: number) => `00:${String(Math.floor(t)).padStart(2, "0")}`;

  return (
    <figure className="my-32 rounded-12 border border-border bg-muted p-12 md:p-16 xl:-mx-128">
      <figcaption className="mb-12 flex items-center justify-between px-4">
        <span className="font-body-md-semibold text-muted-foreground">
          [대외비 화면] 가상 데이터로 재구성하였습니다.
        </span>
      </figcaption>

      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
        {/* 왼쪽: 다이어그램 */}
        <div className="flex flex-col rounded-12 bg-background p-16">
          <div className="flex justify-end">
            <Badge color="red" type="solid" emphasize size="md">
              Rollover
            </Badge>
          </div>

          <ul className="mx-auto mt-4 w-full max-w-[220px]">
            {TOP.map((s) => (
              <StatusPill key={s.label} s={s} hidden={isHidden(s)} />
            ))}
          </ul>

          {/* sm 이상: 왼쪽 라벨 · 차량 · 오른쪽 라벨 3열 / sm 미만: 차량을 위에 두고 라벨을 2열로 */}
          <div className="mt-8 grid grid-cols-2 items-center gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1fr)]">
            <ul className="space-y-6">
              {LEFT.map((s) => (
                <StatusPill key={s.label} s={s} hidden={isHidden(s)} />
              ))}
            </ul>
            <div className="order-first col-span-2 sm:order-none sm:col-span-1">
              <CarTopView />
            </div>
            <ul className="space-y-6">
              {RIGHT.map((s) => (
                <StatusPill key={s.label} s={s} hidden={isHidden(s)} />
              ))}
            </ul>
          </div>

          <ul className="mx-auto mt-8 grid w-full max-w-[460px] grid-cols-2 gap-6">
            {BOTTOM.map((s) => (
              <StatusPill key={s.label} s={s} hidden={isHidden(s)} />
            ))}
          </ul>

          {/* 필터 */}
          <div className="mt-16 flex flex-wrap justify-center gap-6">
            {FILTERS.map((f) => {
              const on = active.has(f.key);
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(f.key)}
                  className={`inline-flex items-center gap-4 rounded-6 border px-10 py-4 font-body-sm-medium transition-colors ${
                    on
                      ? "border-brand-primary-500 bg-brand-primary-100 text-brand-primary-700"
                      : "border-border bg-background text-muted-foreground"
                  }`}
                >
                  {f.label}
                  <svg
                    viewBox="0 0 16 16"
                    className={`size-12 ${on ? "" : "opacity-0"}`}
                    fill="none"
                    aria-hidden
                  >
                    <path
                      d="m3.5 8.5 3 3 6-7"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              );
            })}
          </div>

          {/* 타임라인 */}
          <div className="mt-16 flex items-center gap-12 rounded-8 border border-border px-12 py-10">
            <button
              type="button"
              onClick={() => {
                if (time >= DURATION) setTime(0);
                setPlaying((p) => !p);
              }}
              aria-label={playing ? "일시정지" : "재생"}
              className="flex size-28 shrink-0 items-center justify-center rounded-full bg-foreground text-background"
            >
              <svg
                viewBox="0 0 16 16"
                className="size-12"
                fill="currentColor"
                aria-hidden
              >
                {playing ? (
                  <path d="M4 3h3v10H4zM9 3h3v10H9z" />
                ) : (
                  <path d="M5 3l8 5-8 5z" />
                )}
              </svg>
            </button>
            <span className="w-40 shrink-0 font-body-xs-medium tabular-nums text-muted-foreground">
              {fmt(time)}
            </span>
            <div className="relative h-16 flex-1">
              <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-constant-base-300" />
              {EVENTS.map((e) => (
                <div
                  key={e.from}
                  className="absolute top-1/2 h-4 -translate-y-1/2 rounded-full bg-palette-red-500"
                  style={{
                    left: `${e.from * 100}%`,
                    width: `${(e.to - e.from) * 100}%`,
                  }}
                />
              ))}
              <div
                className="absolute top-1/2 size-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-brand-primary-600 shadow"
                style={{ left: `${progress * 100}%` }}
              />
            </div>
            <span className="w-40 shrink-0 text-right font-body-xs-medium tabular-nums text-muted-foreground">
              {fmt(DURATION)}
            </span>
          </div>
        </div>

        {/* 오른쪽: More Vehicle Status + 정보 패널 */}
        <div className="flex max-h-[640px] flex-col gap-12 overflow-y-auto rounded-12 bg-background p-16">
          <section className="rounded-8 border border-border">
            <button
              type="button"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((o) => !o)}
              className="flex w-full items-center justify-between px-12 py-10 font-body-md-semibold text-foreground"
            >
              More Vehicle Status
              <svg
                viewBox="0 0 16 16"
                className={`size-14 transition-transform ${moreOpen ? "" : "rotate-180"}`}
                fill="none"
                aria-hidden
              >
                <path
                  d="m4 10 4-4 4 4"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {moreOpen && (
              <ul className="space-y-6 border-t border-border p-8">
                {MORE.map((s) => (
                  <StatusPill key={s.label} s={s} hidden={isHidden(s)} />
                ))}
              </ul>
            )}
          </section>

          {INFO.map((block) => (
            <section key={block.title}>
              <h4 className="font-body-md-semibold text-foreground">
                {block.title}
              </h4>
              <dl className="mt-6 space-y-4">
                {block.rows.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-12">
                    <dt className="font-body-sm-regular text-muted-foreground">
                      {k}
                    </dt>
                    <dd className="font-body-sm-medium text-foreground">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </div>
    </figure>
  );
}
