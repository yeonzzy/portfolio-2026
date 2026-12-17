"use client";

import { useState, type ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

/*
 * 01 프로젝트 "대시보드" 재구성 (실제 화면 캡처 아님 — 가상 데이터로 다시 그린 것)
 *
 *   기간별 사고 현황      → 세로 막대 (일별)
 *   보고서 작성 현황      → 카드 (작성 완료 / 작성 필요 / D-1)
 *   차종별 사고 현황      → 가로 막대 (차종은 대외비라 Data 01 …)
 *   사고 완료 처리 현황   → 반원 도넛 + 범례(건수)
 *   시간대별 사고 현황    → 곡선 그래프 (지역 선택)
 *   지역별 사고 현황      → 타일 지도(미국 · 한국 · 유럽), 한 가지 색의 진하기로 건수 표시
 *
 * 색 규칙 (dataviz 방법)
 *   - 막대 · 곡선: 한 계열이라 브랜드 파랑 한 가지
 *   - 처리 상태: 상태별 4색 — validate_palette.js로 검증(모든 항목 PASS).
 *     색만으로 구분하지 않도록 범례에 이름 + 건수를 함께 쓴다.
 *   - 지도: 파랑 한 가지 색의 밝음 → 어두움 5단계
 * 숫자는 모두 가상 데이터다.
 */

const BRAND = "#097bed"; // brand-primary-500
const GRID = "#e6e9ef";
const AXIS_TEXT = "#6b768c";
const SURFACE = "#ffffff";

// ───────────────────────────── 가상 데이터 ─────────────────────────────
const DAILY = [
  { label: "12/05", value: 14 },
  { label: "12/06", value: 9 },
  { label: "12/07", value: 6 },
  { label: "12/08", value: 17 },
  { label: "12/09", value: 21 },
  { label: "12/10", value: 12 },
  { label: "12/11", value: 15 },
];

const BY_MODEL = [
  { label: "Data 01", value: 32 },
  { label: "Data 02", value: 26 },
  { label: "Data 03", value: 19 },
  { label: "Data 04", value: 11 },
  { label: "Data 05", value: 6 },
];

const STATUS = [
  { label: "접수 대기", value: 18, color: "#8672fd" },
  { label: "검토 중", value: 24, color: "#3d8c40" },
  { label: "완료", value: 42, color: "#0d6efd" },
  { label: "재검토", value: 6, color: "#ff5252" },
];

const REPORTS = [
  { label: "초기 보고", done: 123, todo: 18, due: 5 },
  { label: "후속 보고", done: 98, todo: 12, due: 3 },
  { label: "업데이트 보고", done: 76, todo: 9, due: 2 },
];

const HOURLY_BASE = [
  2, 1, 1, 0, 1, 2, 5, 9, 12, 8, 6, 5, 6, 5, 6, 7, 10, 13, 11, 8, 6, 5, 4, 3,
];
const STATES = [
  { key: "CA", label: "California", factor: 1 },
  { key: "TX", label: "Texas", factor: 0.75 },
  { key: "NY", label: "New York", factor: 0.6 },
];

type Tile = { code: string; label?: string; row: number; col: number };
const US: Tile[] = (
  [
    ["AK", 0, 0],
    ["ME", 0, 10],
    ["VT", 1, 9],
    ["NH", 1, 10],
    ["WA", 2, 0],
    ["ID", 2, 1],
    ["MT", 2, 2],
    ["ND", 2, 3],
    ["MN", 2, 4],
    ["IL", 2, 5],
    ["WI", 2, 6],
    ["MI", 2, 7],
    ["NY", 2, 8],
    ["RI", 2, 9],
    ["MA", 2, 10],
    ["OR", 3, 0],
    ["NV", 3, 1],
    ["WY", 3, 2],
    ["SD", 3, 3],
    ["IA", 3, 4],
    ["IN", 3, 5],
    ["OH", 3, 6],
    ["PA", 3, 7],
    ["NJ", 3, 8],
    ["CT", 3, 9],
    ["CA", 4, 0],
    ["UT", 4, 1],
    ["CO", 4, 2],
    ["NE", 4, 3],
    ["MO", 4, 4],
    ["KY", 4, 5],
    ["WV", 4, 6],
    ["VA", 4, 7],
    ["MD", 4, 8],
    ["DE", 4, 9],
    ["AZ", 5, 1],
    ["NM", 5, 2],
    ["KS", 5, 3],
    ["AR", 5, 4],
    ["TN", 5, 5],
    ["NC", 5, 6],
    ["SC", 5, 7],
    ["DC", 5, 8],
    ["OK", 6, 3],
    ["LA", 6, 4],
    ["MS", 6, 5],
    ["AL", 6, 6],
    ["GA", 6, 7],
    ["HI", 7, 0],
    ["TX", 7, 3],
    ["FL", 7, 8],
  ] as const
).map(([code, row, col]) => ({ code, row, col }));

const KR: Tile[] = (
  [
    ["인천", 0, 0],
    ["서울", 0, 1],
    ["경기", 0, 2],
    ["강원", 0, 3],
    ["충남", 1, 0],
    ["세종", 1, 1],
    ["충북", 1, 2],
    ["경북", 1, 3],
    ["전북", 2, 0],
    ["대전", 2, 1],
    ["대구", 2, 2],
    ["울산", 2, 3],
    ["광주", 3, 0],
    ["전남", 3, 1],
    ["경남", 3, 2],
    ["부산", 3, 3],
    ["제주", 4, 0],
  ] as const
).map(([code, row, col]) => ({ code, row, col }));

const EU: Tile[] = (
  [
    ["IS", 0, 0],
    ["NO", 0, 3],
    ["SE", 0, 4],
    ["FI", 0, 5],
    ["IE", 1, 0],
    ["GB", 1, 1],
    ["DK", 1, 3],
    ["EE", 1, 5],
    ["NL", 2, 2],
    ["DE", 2, 3],
    ["PL", 2, 4],
    ["LV", 2, 5],
    ["BE", 3, 2],
    ["CZ", 3, 3],
    ["SK", 3, 4],
    ["LT", 3, 5],
    ["FR", 4, 1],
    ["LU", 4, 2],
    ["AT", 4, 3],
    ["HU", 4, 4],
    ["RO", 4, 5],
    ["PT", 5, 0],
    ["ES", 5, 1],
    ["CH", 5, 2],
    ["IT", 5, 3],
    ["SI", 5, 4],
    ["BG", 5, 5],
    ["HR", 6, 4],
    ["GR", 6, 5],
  ] as const
).map(([code, row, col]) => ({ code, row, col }));

const MAPS = [
  { key: "us", label: "미국", tiles: US, cols: 11 },
  { key: "kr", label: "한국", tiles: KR, cols: 4 },
  { key: "eu", label: "유럽", tiles: EU, cols: 6 },
] as const;

// 코드 → 가상 건수 (같은 코드는 항상 같은 값)
function fakeCount(code: string) {
  let h = 0;
  for (const ch of code) h = (h * 31 + ch.charCodeAt(0)) % 997;
  return h % 40;
}

// 한 가지 색(파랑) 5단계 — 밝음 → 어두움
const SEQ = ["#cfe2ff", "#9ec5fe", "#6ea8fe", "#0d6efd", "#084298"];
const BIN_EDGES = [8, 16, 24, 32]; // 0–7 / 8–15 / 16–23 / 24–31 / 32+
const binOf = (v: number) => BIN_EDGES.filter((e) => v >= e).length;

// ───────────────────────────── 공통 ─────────────────────────────
type Tip = { x: number; y: number; text: string } | null;

function Card({
  title,
  action,
  children,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col rounded-12 bg-background p-16">
      <div className="mb-12 flex items-center justify-between gap-8">
        <h4 className="font-body-md-semibold text-foreground">{title}</h4>
        {action}
      </div>
      {children}
    </section>
  );
}

// 마우스 위치 기준 툴팁 (차트 컨테이너 안에서)
function ChartArea({ tip, children }: { tip: Tip; children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      {tip && (
        <div
          role="status"
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-6 bg-foreground px-8 py-4 font-body-xs-medium text-background shadow"
          style={{ left: tip.x, top: tip.y - 8 }}
        >
          {tip.text}
        </div>
      )}
    </div>
  );
}

// 이벤트 좌표 → 컨테이너 기준 좌표
function localPoint(e: React.MouseEvent, el: Element) {
  const box = el.closest("div.relative")!.getBoundingClientRect();
  return { x: e.clientX - box.left, y: e.clientY - box.top };
}

// 위쪽 모서리만 4px 둥근 막대 (바닥은 기준선에 붙음)
function topRoundedBar(x: number, y: number, w: number, h: number, r = 4) {
  const rr = Math.min(r, w / 2, h);
  return `M${x} ${y + h}V${y + rr}Q${x} ${y} ${x + rr} ${y}H${x + w - rr}Q${x + w} ${y} ${x + w} ${y + rr}V${y + h}Z`;
}

// ───────────────────────────── 차트 ─────────────────────────────
function DailyBars() {
  const [tip, setTip] = useState<Tip>(null);
  const W = 320, // 3열 카드(약 290px) 폭에 맞춘 좌표계 — 글자가 실제 크기에 가깝게 보이도록
    H = 190,
    L = 28,
    B = 24,
    T = 12;
  const max = 25;
  const slot = (W - L) / DAILY.length;
  const y = (v: number) => T + (H - T - B) * (1 - v / max);
  return (
    <ChartArea tip={tip}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full"
        role="img"
        aria-label="기간별 사고 현황 세로 막대 그래프"
      >
        {[0, 10, 20].map((v) => (
          <g key={v}>
            <line
              x1={L}
              x2={W}
              y1={y(v)}
              y2={y(v)}
              stroke={GRID}
              strokeWidth="1"
            />
            <text
              x={L - 6}
              y={y(v) + 4}
              textAnchor="end"
              fontSize="11"
              fill={AXIS_TEXT}
            >
              {v}
            </text>
          </g>
        ))}
        {DAILY.map((d, i) => {
          const bw = slot * 0.46;
          const x = L + i * slot + (slot - bw) / 2;
          return (
            <g key={d.label}>
              <path
                d={topRoundedBar(x, y(d.value), bw, y(0) - y(d.value))}
                fill={BRAND}
              />
              {/* 막대보다 넓은 히트 영역 */}
              <rect
                x={L + i * slot}
                y={T}
                width={slot}
                height={H - T - B}
                fill="transparent"
                onMouseMove={(e) => {
                  const p = localPoint(e, e.currentTarget);
                  setTip({ x: p.x, y: p.y, text: `${d.label} · ${d.value}건` });
                }}
                onMouseLeave={() => setTip(null)}
              />
              <text
                x={L + i * slot + slot / 2}
                y={H - 6}
                textAnchor="middle"
                fontSize="11"
                fill={AXIS_TEXT}
              >
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </ChartArea>
  );
}

function ModelBars() {
  const [tip, setTip] = useState<Tip>(null);
  const max = Math.max(...BY_MODEL.map((d) => d.value));
  return (
    <ChartArea tip={tip}>
      <ul className="space-y-10">
        {BY_MODEL.map((d) => (
          <li
            key={d.label}
            className="grid grid-cols-[56px_minmax(0,1fr)_32px] items-center gap-8"
            onMouseMove={(e) => {
              const p = localPoint(e, e.currentTarget);
              setTip({ x: p.x, y: p.y, text: `${d.label} · ${d.value}건` });
            }}
            onMouseLeave={() => setTip(null)}
          >
            <span className="font-body-xs-medium text-muted-foreground">
              {d.label}
            </span>
            <span
              className="h-12 rounded-r-4"
              style={{ width: `${(d.value / max) * 100}%`, background: BRAND }}
            />
            <span className="text-right font-body-xs-semibold tabular-nums text-foreground">
              {d.value}
            </span>
          </li>
        ))}
      </ul>
    </ChartArea>
  );
}

// 반원 도넛 조각 경로 (각도: 180° = 왼쪽, 360° = 오른쪽)
function arcPath(
  cx: number,
  cy: number,
  r1: number,
  r2: number,
  a0: number,
  a1: number,
) {
  // 소수 둘째 자리로 반올림 — 서버와 브라우저의 마지막 자릿수 차이로 하이드레이션이 어긋나지 않게
  const p = (r: number, a: number) => [
    +(cx + r * Math.cos((a * Math.PI) / 180)).toFixed(2),
    +(cy + r * Math.sin((a * Math.PI) / 180)).toFixed(2),
  ];
  const [x0, y0] = p(r2, a0),
    [x1, y1] = p(r2, a1),
    [x2, y2] = p(r1, a1),
    [x3, y3] = p(r1, a0);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${x0} ${y0}A${r2} ${r2} 0 ${large} 1 ${x1} ${y1}L${x2} ${y2}A${r1} ${r1} 0 ${large} 0 ${x3} ${y3}Z`;
}

function StatusDonut() {
  const [tip, setTip] = useState<Tip>(null);
  const total = STATUS.reduce((s, d) => s + d.value, 0);
  // 각 조각의 시작 · 끝 각도를 미리 계산 (180° = 왼쪽 끝)
  const slices = STATUS.reduce<
    { d: (typeof STATUS)[number]; a0: number; a1: number }[]
  >((acc, d) => {
    const a0 = acc.length ? acc[acc.length - 1].a1 : 180;
    acc.push({ d, a0, a1: a0 + (d.value / total) * 180 });
    return acc;
  }, []);
  return (
    <div>
      <ChartArea tip={tip}>
        <svg
          viewBox="0 0 240 132"
          className="mx-auto h-auto w-full max-w-[280px]"
          role="img"
          aria-label="사고 완료 처리 현황 반원 도넛 차트"
        >
          {slices.map(({ d, a0, a1 }) => {
            return (
              <path
                key={d.label}
                d={arcPath(120, 120, 66, 108, a0, a1)}
                fill={d.color}
                stroke={SURFACE}
                strokeWidth="2"
                onMouseMove={(e) => {
                  const p = localPoint(e, e.currentTarget);
                  setTip({
                    x: p.x,
                    y: p.y,
                    text: `${d.label} · ${d.value}건 (${Math.round((d.value / total) * 100)}%)`,
                  });
                }}
                onMouseLeave={() => setTip(null)}
              />
            );
          })}
          <text
            x="120"
            y="104"
            textAnchor="middle"
            fontSize="22"
            fontWeight="700"
            fill="#1f2023"
          >
            {total}
          </text>
          <text
            x="120"
            y="122"
            textAnchor="middle"
            fontSize="11"
            fill={AXIS_TEXT}
          >
            전체 사고
          </text>
        </svg>
      </ChartArea>
      {/* 범례 = 이름 + 건수 (색만으로 구분하지 않음) */}
      <ul className="mt-12 divide-y divide-border">
        {STATUS.map((d) => (
          <li key={d.label} className="py-6">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-8 font-body-sm-regular text-foreground">
                <span
                  aria-hidden
                  className="size-10 rounded-2"
                  style={{ background: d.color }}
                />
                {d.label}
              </span>
              <span className="font-body-sm-semibold tabular-nums text-foreground">
                {d.value}건
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Catmull-Rom → 베지어로 부드러운 곡선.
// baseline(0의 y)보다 아래로 제어점이 내려가면 곡선이 0 밑으로 파고들므로 기준선에서 막는다.
function smoothPath(pts: [number, number][], baseline: number) {
  const clampY = (v: number) => Math.min(v, baseline);
  return pts
    .map((p, i) => {
      if (i === 0) return `M${p[0]} ${p[1]}`;
      const p0 = pts[i - 2] ?? pts[i - 1];
      const p1 = pts[i - 1];
      const p3 = pts[i + 1] ?? p;
      const c1 = [
        p1[0] + (p[0] - p0[0]) / 6,
        clampY(p1[1] + (p[1] - p0[1]) / 6),
      ];
      const c2 = [
        p[0] - (p3[0] - p1[0]) / 6,
        clampY(p[1] - (p3[1] - p1[1]) / 6),
      ];
      return `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`;
    })
    .join("");
}

function HourlyLine() {
  const [state, setState] = useState(STATES[0]);
  const [hover, setHover] = useState<number | null>(null);
  const data = HOURLY_BASE.map((v) => Math.round(v * state.factor));
  const W = 320, // 3열 카드 폭에 맞춘 좌표계
    H = 190,
    L = 28,
    B = 24,
    T = 12,
    R = 8;
  const max = 15;
  const x = (i: number) => L + (i / 23) * (W - L - R);
  const y = (v: number) => T + (H - T - B) * (1 - v / max);
  const pts = data.map((v, i) => [x(i), y(v)] as [number, number]);
  const line = smoothPath(pts, y(0));

  return (
    <Card
      title="시간대별 사고 현황"
      action={
        <label className="flex items-center gap-6 font-body-xs-regular text-muted-foreground">
          State
          <select
            value={state.key}
            onChange={(e) =>
              setState(
                STATES.find((s) => s.key === e.target.value) ?? STATES[0],
              )
            }
            className="rounded-6 border border-border bg-background px-6 py-2 font-body-xs-medium text-foreground"
          >
            {STATES.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      }
    >
      <div className="relative">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full"
          role="img"
          aria-label={`시간대별 사고 현황 곡선 그래프 (${state.label})`}
          onMouseMove={(e) => {
            const box = e.currentTarget.getBoundingClientRect();
            const vx = ((e.clientX - box.left) / box.width) * W;
            const i = Math.round(((vx - L) / (W - L - R)) * 23);
            setHover(Math.min(23, Math.max(0, i)));
          }}
          onMouseLeave={() => setHover(null)}
        >
          {[0, 5, 10, 15].map((v) => (
            <g key={v}>
              <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} stroke={GRID} />
              <text
                x={L - 6}
                y={y(v) + 4}
                textAnchor="end"
                fontSize="11"
                fill={AXIS_TEXT}
              >
                {v}
              </text>
            </g>
          ))}
          {[0, 6, 12, 18, 23].map((h) => (
            <text
              key={h}
              x={x(h)}
              y={H - 6}
              // 양 끝 라벨은 바깥으로 잘리지 않게 안쪽으로 정렬
              textAnchor={h === 0 ? "start" : h === 23 ? "end" : "middle"}
              fontSize="11"
              fill={AXIS_TEXT}
            >{`${h}시`}</text>
          ))}
          {/* 면(옅게) + 선 2px */}
          <path
            d={`${line}L${x(23)} ${y(0)}L${x(0)} ${y(0)}Z`}
            fill={BRAND}
            opacity="0.08"
          />
          <path
            d={line}
            fill="none"
            stroke={BRAND}
            strokeWidth="2"
            strokeLinecap="round"
          />
          {hover !== null && (
            <g>
              <line
                x1={x(hover)}
                x2={x(hover)}
                y1={T}
                y2={y(0)}
                stroke="#9ca3af"
                strokeDasharray="3 3"
              />
              <circle
                cx={x(hover)}
                cy={y(data[hover])}
                r="4.5"
                fill={BRAND}
                stroke={SURFACE}
                strokeWidth="2"
              />
            </g>
          )}
        </svg>
        {hover !== null && (
          <div
            role="status"
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 whitespace-nowrap rounded-6 bg-foreground px-8 py-4 font-body-xs-medium text-background shadow"
            style={{ left: `${(x(hover) / W) * 100}%` }}
          >
            {hover}시 · {data[hover]}건
          </div>
        )}
      </div>
    </Card>
  );
}

function RegionMap() {
  const [mapKey, setMapKey] = useState<(typeof MAPS)[number]["key"]>("us");
  const [tip, setTip] = useState<Tip>(null);
  const map = MAPS.find((m) => m.key === mapKey)!;
  const rows = Math.max(...map.tiles.map((t) => t.row)) + 1;

  return (
    <Card
      title="지역별 사고 현황"
      action={
        <div role="tablist" className="flex gap-4">
          {MAPS.map((m) => (
            <button
              key={m.key}
              role="tab"
              type="button"
              aria-selected={m.key === mapKey}
              onClick={() => setMapKey(m.key)}
              className={`rounded-6 border px-8 py-2 font-body-xs-medium ${
                m.key === mapKey
                  ? "border-brand-primary-500 bg-brand-primary-100 text-brand-primary-700"
                  : "border-border bg-background text-muted-foreground"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      }
    >
      <ChartArea tip={tip}>
        <div
          className="mx-auto grid gap-2"
          style={{
            gridTemplateColumns: `repeat(${map.cols}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${rows}, auto)`,
            maxWidth: map.cols * 44,
          }}
          role="img"
          aria-label={`지역별 사고 현황 타일 지도 (${map.label})`}
        >
          {map.tiles.map((t) => {
            const v = fakeCount(t.code);
            const bin = binOf(v);
            return (
              <div
                key={t.code}
                className="flex aspect-square items-center justify-center rounded-4 text-[10px] font-semibold leading-none"
                style={{
                  gridRow: t.row + 1,
                  gridColumn: t.col + 1,
                  background: SEQ[bin],
                  color: bin >= 3 ? "#ffffff" : "#1f2023",
                }}
                onMouseMove={(e) => {
                  const p = localPoint(e, e.currentTarget);
                  setTip({ x: p.x, y: p.y, text: `${t.code} · ${v}건` });
                }}
                onMouseLeave={() => setTip(null)}
              >
                {t.code}
              </div>
            );
          })}
        </div>
      </ChartArea>
      {/* 범례: 한 가지 색의 진하기 */}
      <div className="mt-12 flex items-center justify-center gap-8 font-body-xs-regular text-muted-foreground">
        <span>적음</span>
        <span className="flex gap-2">
          {SEQ.map((c, i) => (
            <span
              key={c}
              className="h-10 w-24 first:rounded-l-2 last:rounded-r-2"
              style={{ background: c }}
              title={["0–7", "8–15", "16–23", "24–31", "32+"][i]}
            />
          ))}
        </span>
        <span>많음</span>
      </div>
    </Card>
  );
}

function ReportStatus() {
  return (
    <Card title="보고서 작성 현황">
      <ul className="space-y-8">
        {REPORTS.map((r) => (
          <li key={r.label} className="rounded-8 bg-muted p-10">
            <p className="font-body-xs-medium text-muted-foreground">
              {r.label}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-6">
              <div className="rounded-6 bg-background px-10 py-6 text-center">
                <p className="font-body-xs-regular text-muted-foreground">
                  작성 완료
                </p>
                <p className="font-body-lg-bold tabular-nums text-foreground">
                  {r.done}
                </p>
              </div>
              {/* 작성 필요: 건수 옆에 [D-1] n 을 한 줄로 */}
              <div className="rounded-6 bg-background px-10 py-6 text-center">
                <p className="font-body-xs-regular text-muted-foreground">
                  작성 필요
                </p>
                <p className="flex items-center justify-center gap-6">
                  <span className="font-body-lg-bold tabular-nums text-foreground">
                    {r.todo}
                  </span>
                  <span className="flex items-center gap-4">
                    <Badge color="red" type="solid" size="sm">
                      D-1
                    </Badge>
                    <span className="font-body-md-bold tabular-nums text-palette-red-600">
                      {r.due}
                    </span>
                  </span>
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

// ───────────────────────────── 화면 ─────────────────────────────
export function DashboardDemo() {
  return (
    <figure className="my-32 rounded-12 border border-border bg-muted p-12 md:p-16 xl:-mx-128">
      <figcaption className="mb-12 flex flex-wrap items-center justify-between gap-8 px-4">
        <span className="font-body-md-semibold text-muted-foreground">
          [대외비 화면] 가상 데이터로 재구성하였습니다.
        </span>
        <span className="rounded-6 border border-border bg-background px-10 py-4 font-body-xs-medium text-muted-foreground">
          2026-12-05 ~ 2026-12-11
        </span>
      </figcaption>

      {/* lg 이상 2행 3열 / md 2열 / 모바일 1열 */}
      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
        {/* 1행: 추이 · 분포 그래프 (기간별 · 차종별 · 시간대별) */}
        <Card title="기간별 사고 현황">
          <DailyBars />
        </Card>
        <Card title="차종별 사고 현황">
          <ModelBars />
        </Card>
        <HourlyLine />
        {/* 2행: 처리 · 보고 · 지역 현황 */}
        <ReportStatus />
        <Card title="사고 완료 처리 현황">
          <StatusDonut />
        </Card>
        <RegionMap />
      </div>

      {/* 표로 보기 — 색 · 그래프 없이도 숫자를 확인할 수 있게 */}
      <details className="mt-12 rounded-8 bg-background px-12 py-8">
        <summary className="cursor-pointer font-body-sm-medium text-foreground">
          데이터 표로 보기
        </summary>
        <div className="mt-8 grid gap-16 font-body-xs-regular text-muted-foreground sm:grid-cols-3">
          <table className="w-full">
            <caption className="text-left font-body-xs-semibold text-foreground">
              기간별
            </caption>
            <tbody>
              {DAILY.map((d) => (
                <tr key={d.label}>
                  <td>{d.label}</td>
                  <td className="text-right tabular-nums">{d.value}건</td>
                </tr>
              ))}
            </tbody>
          </table>
          <table className="w-full">
            <caption className="text-left font-body-xs-semibold text-foreground">
              차종별
            </caption>
            <tbody>
              {BY_MODEL.map((d) => (
                <tr key={d.label}>
                  <td>{d.label}</td>
                  <td className="text-right tabular-nums">{d.value}건</td>
                </tr>
              ))}
            </tbody>
          </table>
          <table className="w-full">
            <caption className="text-left font-body-xs-semibold text-foreground">
              처리 현황
            </caption>
            <tbody>
              {STATUS.map((d) => (
                <tr key={d.label}>
                  <td>{d.label}</td>
                  <td className="text-right tabular-nums">{d.value}건</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
