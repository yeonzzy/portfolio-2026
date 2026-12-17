"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";

/*
 * 01 프로젝트 "사고 발생 시 운전석 제어 상태" 재구성 (실제 화면 캡처 아님 — 가상 데이터)
 *
 *   ┌ 자차 정보 · 기능 정보 ┐┌ 운전자 개입 여부(운전석) ┐┌ 카메라 4개 ┐
 *   └──────────────────────────────────────────────────────────┘
 *   └ 기능별 작동 타임라인 + 재생 슬라이더 ───────────────────────┘
 *
 * 핵심: 재생 시점(time) 하나로 모든 패널이 함께 움직인다.
 *   - 현재 차속, 기능별 활성 여부, 운전석 경고(전방 주시 · 핸들 미파지 · 브레이크),
 *     카메라 시간 표시, 타임라인 재생선이 같은 시점을 가리킨다.
 *
 * 대외비: 기능명 · 경고명 · 운전대 버튼명은 Data 01~07로, 카메라 이름은 Camera 01~04로 바꿨다.
 *   (원래 이름은 코드에 남기지 않는다. gaze · handsOff 키로만 구분)
 */

const DURATION = 30; // 기록 길이(초)
const TRIGGER = 10; // 사고 트리거 시점(초)

type Feature = {
  name: string;
  key?: "gaze" | "handsOff";
  spans: [number, number][];
};

// 기능별 작동 구간 (초) — 가상 데이터
const FEATURES: Feature[] = [
  { name: "Data 01", spans: [[2, 9.6]] },
  { name: "Data 02", spans: [[0, 9.4]] },
  { name: "Data 03", spans: [[0, 9.6]] },
  { name: "Data 04", key: "gaze", spans: [[8.2, 11.5]] },
  { name: "Data 05", key: "handsOff", spans: [[8.8, 10.6]] },
  { name: "Data 06", spans: [[9.6, 12]] },
  { name: "Data 07", spans: [] },
];

const isOn = (f: Feature, t: number) =>
  f.spans.some(([a, b]) => t >= a && t <= b);
const byKey = (k: "gaze" | "handsOff") => FEATURES.find((f) => f.key === k)!;

// 차속(km/h): 트리거 직전까지 고속 주행, 이후 급감속
function speedAt(t: number) {
  if (t <= 9) return 92 - t * 0.4;
  if (t <= 13) return Math.max(0, 88.4 - (t - 9) * 24);
  return 0;
}
const TRIGGER_SPEED = Math.round(speedAt(TRIGGER));

const fmt = (t: number) =>
  `00:${String(Math.floor(t)).padStart(2, "0")}.${Math.floor((t % 1) * 10)}`;

// ───────────────────────────── 운전석 일러스트 ─────────────────────────────
function Cockpit({ t, mirrored }: { t: number; mirrored: boolean }) {
  const gaze = isOn(byKey("gaze"), t);
  const handsOff = isOn(byKey("handsOff"), t);
  const braking = t >= TRIGGER && t <= 13;
  const red = "#ff5252";
  const redFill = "#ffdcdc";
  const line = "#cfd3dd";
  return (
    <svg
      viewBox="0 0 320 220"
      className="h-auto w-full"
      role="img"
      aria-label="운전자 개입 여부 — 운전석 일러스트"
      style={mirrored ? { transform: "scaleX(-1)" } : undefined}
    >
      {/* 앞 유리: 전방 주시 경고 중이면 노랑 */}
      <path
        d="M20 18 L300 18 Q310 60 270 86 L60 86 Q20 70 20 18 Z"
        fill={gaze ? "#fff3cd" : "#f6f7f8"}
        stroke={gaze ? "#ffc107" : line}
        strokeWidth="1.5"
      />
      {/* 대시보드 */}
      <path
        d="M0 104 Q160 84 320 104 L320 220 L0 220 Z"
        fill="#fff"
        stroke={line}
      />
      <path d="M190 120 h90 v60 h-90 z" fill="#f6f7f8" stroke={line} rx="8" />
      {/* 핸들: 미파지 경고 중이면 빨간 링 */}
      <circle
        cx="96"
        cy="150"
        r="46"
        fill={handsOff ? redFill : "#fff"}
        stroke={handsOff ? red : "#9ca3af"}
        strokeWidth={handsOff ? 6 : 4}
      />
      <circle
        cx="96"
        cy="150"
        r="26"
        fill="#fff"
        stroke="#9ca3af"
        strokeWidth="3"
      />
      <path
        d="M70 150 H122 M96 150 V196"
        stroke="#9ca3af"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* 시선 방향 화살표 (경고 중) */}
      {gaze && (
        <path
          d="M58 100 l-14 14 m0 0 l2 -9 m-2 9 l9 -2"
          stroke={red}
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      )}
      {/* 페달: 브레이크(왼쪽) 작동 시 빨강, 가속(오른쪽) */}
      <rect
        x="70"
        y="200"
        width="30"
        height="16"
        rx="4"
        fill={braking ? red : "#e6e9ef"}
      />
      <rect
        x="112"
        y="198"
        width="16"
        height="20"
        rx="4"
        fill={!braking && t < TRIGGER ? "#9ca3af" : "#e6e9ef"}
      />
    </svg>
  );
}

// 카메라 화면 — 하늘 · 땅 · 도로로 단순하게 그린 가상 장면 + 시간
// view: front(전방) · rear(후방)는 도로가 소실점으로 모이고, left · right(측방)는 도로가 옆으로 지나간다.
// 차선 점선은 재생 시점(t)에 따라 흘러가 영상이 재생되는 느낌을 준다.
type CameraView = "front" | "rear" | "left" | "right";

const SCENE = {
  skyTop: "#e7f2fd",
  skyBottom: "#cfe2ff",
  ground: "#b7dfb9",
  groundFar: "#94cf96",
  road: "#8790a1",
  edge: "#f6f7f8",
  tree: "#4caf50",
  cloud: "#ffffff",
};

function CameraScene({ view, t }: { view: CameraView; t: number }) {
  const id = `sky-${view}`;
  const flow = -((t * 24) % 20); // 차선 점선 흐름
  const horizon = 44;
  return (
    <svg
      viewBox="0 0 160 100"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={SCENE.skyTop} />
          <stop offset="1" stopColor={SCENE.skyBottom} />
        </linearGradient>
      </defs>
      {/* 하늘 · 구름 */}
      <rect width="160" height={horizon} fill={`url(#${id})`} />
      <ellipse
        cx={view === "rear" ? 120 : 40}
        cy="16"
        rx="14"
        ry="4"
        fill={SCENE.cloud}
        opacity="0.9"
      />
      <ellipse
        cx={view === "rear" ? 132 : 52}
        cy="13"
        rx="9"
        ry="3.5"
        fill={SCENE.cloud}
        opacity="0.9"
      />
      <ellipse
        cx={view === "rear" ? 40 : 118}
        cy="24"
        rx="10"
        ry="3"
        fill={SCENE.cloud}
        opacity="0.7"
      />
      {/* 땅 (먼 쪽은 조금 진하게) */}
      <rect
        y={horizon}
        width="160"
        height={100 - horizon}
        fill={SCENE.ground}
      />
      <rect y={horizon} width="160" height="4" fill={SCENE.groundFar} />

      {view === "front" || view === "rear" ? (
        <g>
          {/* 소실점으로 모이는 도로 */}
          <path d={`M76 ${horizon} H84 L150 100 H10 Z`} fill={SCENE.road} />
          <path
            d={`M76 ${horizon} L10 100 M84 ${horizon} L150 100`}
            stroke={SCENE.edge}
            strokeWidth="1.2"
          />
          <line
            x1="80"
            y1={horizon + 2}
            x2="80"
            y2="100"
            stroke={SCENE.edge}
            strokeWidth="1.6"
            strokeDasharray="6 6"
            strokeDashoffset={flow}
          />
          {/* 길가 나무 */}
          {[
            [24, 60, 4],
            [12, 72, 6],
            [138, 62, 4.5],
            [150, 76, 6],
          ].map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={SCENE.tree} />
          ))}
        </g>
      ) : (
        <g
          transform={
            view === "right" ? "translate(160 0) scale(-1 1)" : undefined
          }
        >
          {/* 옆으로 지나가는 도로 (측방) */}
          <path d="M0 66 L160 58 V100 H0 Z" fill={SCENE.road} />
          <path d="M0 66 L160 58" stroke={SCENE.edge} strokeWidth="1.2" />
          <line
            x1="0"
            y1="84"
            x2="160"
            y2="80"
            stroke={SCENE.edge}
            strokeWidth="1.6"
            strokeDasharray="10 8"
            strokeDashoffset={flow}
          />
          {[
            [20, 52, 5],
            [46, 54, 4],
            [96, 51, 5],
            [134, 50, 4],
          ].map(([x, y, r]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={SCENE.tree} />
          ))}
        </g>
      )}
    </svg>
  );
}

function CameraTile({
  label,
  view,
  t,
  wide = false,
}: {
  label: string;
  view: CameraView;
  t: number;
  wide?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-8 bg-constant-base-200 ${wide ? "col-span-2 aspect-[16/6]" : "aspect-[16/10]"}`}
    >
      <CameraScene view={view} t={t} />
      <span className="absolute right-6 top-6 rounded-4 bg-constant-base-700 px-6 py-1 font-body-xs-medium text-white">
        {label}
      </span>
      <span className="absolute bottom-6 left-6 rounded-4 bg-black/50 px-6 py-1 font-body-xs-regular tabular-nums text-white">
        {fmt(t)}
      </span>
    </div>
  );
}

// ───────────────────────────── 화면 ─────────────────────────────
export function DriverControlDemo() {
  const [time, setTime] = useState(TRIGGER);
  const [playing, setPlaying] = useState(false);
  const [mirrored, setMirrored] = useState(false);

  // 재생: 실제 속도의 3배
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setTime((t) => {
        const next = +(t + 0.3).toFixed(1);
        if (next >= DURATION) {
          setPlaying(false);
          return DURATION;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(id);
  }, [playing]);

  const speedNow = Math.round(speedAt(time));
  const gaze = isOn(byKey("gaze"), time);
  const handsOff = isOn(byKey("handsOff"), time);
  const pct = (s: number) => `${(s / DURATION) * 100}%`;

  // 운전대 버튼 조작 이벤트 (가상): 해당 시점 근처에서 강조
  const buttons = [
    { label: "Data 02 on/off", at: 7.6 },
    { label: "Data 02 pause", at: 8.4 },
    { label: "Data 03 on/off", at: 9.2 },
  ];

  return (
    <figure className="my-32 rounded-12 border border-border bg-muted p-12 md:p-16 xl:-mx-128">
      <figcaption className="mb-12 flex flex-wrap items-center justify-between gap-8 px-4">
        <span className="font-body-md-semibold text-muted-foreground">
          [대외비 화면] 가상 데이터로 재구성하였습니다.
        </span>
        <span className="font-body-xs-medium text-constant-base-800">
          재생버튼 클릭 또는 슬라이더 움직임으로 시간축에 묶인 차량 제어기
          신호의 상태를 나타냅니다.
        </span>
      </figcaption>

      <div className="grid gap-12 lg:grid-cols-3">
        {/* 1열: 자차 정보 · 기능 정보
            lg 이상: 이 열은 높이를 차지하지 않고(absolute) 2 · 3열 높이에 맞춘다.
            넘치는 기능 목록은 아래 ul 안에서 스크롤한다. */}
        <div className="lg:relative">
          <section className="flex flex-col gap-12 rounded-12 bg-background p-16 lg:absolute lg:inset-0">
            <h4 className="font-body-md-semibold text-foreground">자차 정보</h4>
            <div className="grid grid-cols-2 gap-8">
              <div className="rounded-8 border-2 border-palette-red-400 p-10">
                <p className="font-body-sm-semibold text-foreground">
                  트리거 차속
                </p>
                <p className="mt-4 font-body-xl-bold tabular-nums text-foreground">
                  {TRIGGER_SPEED}
                  <span className="ml-2 font-body-xs-regular text-muted-foreground">
                    km/h
                  </span>
                </p>
                <p className="mt-2 font-body-xs-regular text-muted-foreground">
                  트리거 이벤트 시점
                </p>
              </div>
              <div className="rounded-8 border border-border p-10">
                <p className="font-body-sm-semibold text-foreground">
                  현재 차속
                </p>
                <p className="mt-4 font-body-xl-bold tabular-nums text-palette-green-600">
                  {speedNow}
                  <span className="ml-2 font-body-xs-regular text-muted-foreground">
                    km/h
                  </span>
                </p>
                <p className="mt-2 font-body-xs-regular text-muted-foreground">
                  재생 시점
                </p>
              </div>
            </div>

            <div className="flex items-baseline justify-between">
              <h4 className="font-body-md-semibold text-foreground">
                기능 정보
              </h4>
              <span className="font-body-xs-regular tabular-nums text-muted-foreground">
                {fmt(time)} 기준
              </span>
            </div>
            <ul className="min-h-0 flex-1 space-y-6 overflow-y-auto pr-4">
              {FEATURES.map((f) => {
                const on = isOn(f, time);
                return (
                  <li
                    key={f.name}
                    className={`flex items-center justify-between rounded-8 border px-10 py-6 ${on ? "border-brand-primary-300 bg-brand-primary-100/40" : "border-border"}`}
                  >
                    <span className="font-body-sm-medium text-foreground">
                      {f.name}
                    </span>
                    <Badge color={on ? "blue" : "gray"} type="soft" size="sm">
                      {on ? "활성" : "비활성"}
                    </Badge>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        {/* 2열: 운전자 개입 여부 */}
        <section className="rounded-12 bg-background p-16">
          <div className="flex items-center justify-between gap-8">
            <h4 className="font-body-md-semibold text-foreground">
              운전자 개입 여부
            </h4>
            <button
              type="button"
              onClick={() => setMirrored((m) => !m)}
              className="rounded-6 border border-border px-8 py-2 font-body-xs-medium text-foreground hover:bg-muted"
            >
              {mirrored ? "왼쪽 좌석 보기" : "오른쪽 좌석 보기"}
            </button>
          </div>
          <div className="relative mt-12 overflow-hidden rounded-8 border border-border">
            <Cockpit t={time} mirrored={mirrored} />
            {gaze && (
              <span className="absolute right-8 top-8 inline-flex items-center gap-4 rounded-full bg-foreground px-8 py-2 font-body-xs-medium text-background">
                <span
                  aria-hidden
                  className="size-6 rounded-full bg-palette-yellow-500"
                />
                Data 04 경고
              </span>
            )}
          </div>
          {/* 상태 요약 — 색만으로 구분하지 않도록 글자로도 */}
          <ul className="mt-12 grid grid-cols-3 gap-6 text-center">
            {[
              { label: "전방 주시", alert: gaze, text: gaze ? "경고" : "정상" },
              {
                label: "핸들 파지",
                alert: handsOff,
                text: handsOff ? "미파지" : "파지",
              },
              {
                label: "브레이크",
                alert: time >= TRIGGER && time <= 13,
                text: time >= TRIGGER && time <= 13 ? "작동" : "-",
              },
            ].map((s) => (
              <li
                key={s.label}
                className={`rounded-6 px-6 py-6 ${s.alert ? "bg-palette-red-100" : "bg-muted"}`}
              >
                <p className="font-body-xs-regular text-constant-base-800">
                  {s.label}
                </p>
                <p
                  className={`font-body-sm-semibold ${s.alert ? "text-palette-red-700" : "text-foreground"}`}
                >
                  {s.text}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-12 font-body-xs-medium text-muted-foreground">
            운전대 버튼 조작
          </p>
          <ul className="mt-6 flex flex-wrap gap-6">
            {buttons.map((b) => {
              const hit = Math.abs(time - b.at) < 0.4;
              return (
                <li
                  key={b.label}
                  className={`rounded-6 px-8 py-4 font-body-xs-medium ${hit ? "bg-brand-primary-700 text-white" : "bg-brand-primary-100 text-brand-primary-700"}`}
                >
                  {b.label}
                </li>
              );
            })}
          </ul>
        </section>

        {/* 3열: 카메라 4개 */}
        <section className="rounded-12 bg-background p-16">
          <h4 className="font-body-md-semibold text-foreground">카메라</h4>
          <div className="mt-12 grid grid-cols-2 gap-6">
            <CameraTile label="Camera 01" view="front" t={time} wide />
            <CameraTile label="Camera 02" view="left" t={time} />
            <CameraTile label="Camera 03" view="right" t={time} />
            <CameraTile label="Camera 04" view="rear" t={time} wide />
          </div>
        </section>
      </div>

      {/* 타임라인 */}
      <section className="mt-12 rounded-12 bg-background p-16">
        <div className="relative">
          <ul className="space-y-6">
            {FEATURES.map((f) => (
              <li
                key={f.name}
                className="grid grid-cols-[112px_minmax(0,1fr)_44px] items-center gap-8"
              >
                <span className="truncate font-body-xs-medium text-muted-foreground">
                  {f.name}
                </span>
                <span className="relative h-6 rounded-full bg-constant-base-200">
                  {f.spans.map(([a, b]) => (
                    <span
                      key={a}
                      className="absolute inset-y-0 rounded-full bg-palette-orange-500"
                      style={{ left: pct(a), width: pct(b - a) }}
                    />
                  ))}
                </span>
                <span
                  className={`text-right font-body-xs-medium ${isOn(f, time) ? "text-brand-primary-600" : "text-muted-foreground"}`}
                >
                  {isOn(f, time) ? "활성" : "-"}
                </span>
              </li>
            ))}
          </ul>
          {/* 트리거 · 재생 위치 세로선 (트랙 영역 기준: 라벨 112px + gap 8px, 오른쪽 44px + 8px) */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-[120px] right-[52px]"
          >
            <span
              className="absolute inset-y-[-4px] w-[2px] -translate-x-1/2 bg-palette-red-500"
              style={{ left: pct(TRIGGER) }}
            />
            <span
              className="absolute inset-y-[-4px] w-[2px] -translate-x-1/2 bg-foreground"
              style={{ left: pct(time) }}
            />
          </div>
        </div>

        {/* 재생 컨트롤 */}
        <div className="mt-12 flex items-center gap-12">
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
          <span className="w-56 shrink-0 font-body-xs-medium tabular-nums text-foreground">
            {fmt(time)}
          </span>
          <input
            type="range"
            min={0}
            max={DURATION}
            step={0.1}
            value={time}
            onChange={(e) => {
              setPlaying(false);
              setTime(Number(e.target.value));
            }}
            aria-label="재생 위치"
            className="h-4 flex-1 cursor-pointer accent-[#097bed]"
          />
          <span className="flex shrink-0 items-center gap-6 font-body-xs-regular text-muted-foreground">
            <span aria-hidden className="h-10 w-2 bg-palette-red-500" />
            트리거 00:10
          </span>
        </div>
      </section>
    </figure>
  );
}
