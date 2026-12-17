import { Badge } from "@/components/ui/badge";

/*
 * 01 프로젝트 "사고 처리 흐름" 플로우차트 — HTML/CSS로 그린 것 (이미지 아님).
 *   - md 이상: 접수 대기 → 검토 중(보고 단계) → 완료 가로 흐름, 재검토는 검토 중 아래에서 오가는 분기
 *   - md 미만: 세로로 쌓고 화살표를 아래 방향으로
 *
 * 근거: 실제 화면의 처리 상태(접수 대기 · 검토 중 · 완료 · 재검토)와
 *       보고서 종류별 마감 D-1 표시. 상태 색은 실제 목록의 상태 칩 색(검토 중 초록, 재검토 빨강, 완료 파랑)을 따랐다.
 * 재검토 후 다시 검토 중으로 돌아가는 흐름은 사용자 확인 완료(2026-12-11).
 * 대외비: 규제 보고서 이름은 '초기 보고 / 후속 보고 / 업데이트 보고'로 일반화했다.
 */

type Tone = "gray" | "green" | "blue" | "red";

const TONE: Record<Tone, { dot: string; box: string }> = {
  gray: { dot: "bg-palette-gray-500", box: "border-border bg-background" },
  green: {
    dot: "bg-palette-green-500",
    box: "border-palette-green-300 bg-palette-green-100/40",
  },
  blue: {
    dot: "bg-palette-blue-500",
    box: "border-palette-blue-300 bg-palette-blue-100/40",
  },
  red: {
    dot: "bg-palette-red-500",
    box: "border-palette-red-300 bg-palette-red-100/40",
  },
};

const REPORTS = ["초기 보고", "후속 보고", "업데이트 보고"];

function Step({
  no,
  title,
  desc,
  tone,
  children,
  className = "",
}: {
  no?: string;
  title: string;
  desc: string;
  tone: Tone;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-12 border p-16 ${TONE[tone].box} ${className}`}>
      <div className="flex items-center gap-8">
        <span
          aria-hidden
          className={`size-8 shrink-0 rounded-full ${TONE[tone].dot}`}
        />
        {no && (
          <span className="font-body-xs-medium text-muted-foreground">
            {no}
          </span>
        )}
        <span className="font-body-lg-semibold text-foreground">{title}</span>
      </div>
      <p className="mt-6 font-body-sm-medium text-constant-base-800">{desc}</p>
      {children}
    </div>
  );
}

// 화살표: 모바일은 아래, md 이상은 오른쪽
function Arrow() {
  return (
    // md 이상에서는 단계 상자 윗부분(제목 높이)에 맞춘다
    <div
      aria-hidden
      className="flex items-center justify-center text-constant-base-500 md:mt-40"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-20 rotate-90 md:rotate-0"
        fill="none"
      >
        <path
          d="M4 12h15m-5-5 5 5-5 5"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/*
 * 검토 중 ↔ 재검토 연결.
 * 화살표 2개를 한 SVG에 정확한 좌표로 그린다(56px 높이, 위·아래 상자에 딱 붙음).
 *   - 왼쪽 ↓ (빨강): 보완 필요 → 재검토
 *   - 오른쪽 ↑ (초록): 보완 후 다시 검토
 * 몸통만 점선이고 화살촉은 채운 삼각형이라, 점선 간격과 상관없이 끝이 또렷하다.
 * 점선은 화살촉 쪽에서 시작하게 그려, 화살촉 바로 앞에서 끊겨 보이지 않게 한다.
 */
function ReviewLoop() {
  const H = 56; // 연결부 높이(px)
  const HEAD = 7; // 화살촉 길이
  return (
    <div
      aria-hidden
      className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-8"
    >
      <span className="text-right font-body-xs-medium text-palette-red-500">
        보완 필요
      </span>
      <svg
        width="32"
        height={H}
        viewBox={`0 0 32 ${H}`}
        fill="none"
        className="block"
      >
        {/* ↓ 보완 필요 (빨강) */}
        <g className="text-palette-red-400">
          <line
            x1="10"
            y1={H - HEAD}
            x2="10"
            y2="0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <path
            d={`M10 ${H} L5.5 ${H - HEAD - 1} L14.5 ${H - HEAD - 1} Z`}
            fill="currentColor"
          />
        </g>
        {/* ↑ 다시 검토 (초록) */}
        <g className="text-palette-green-500">
          <line
            x1="22"
            y1={HEAD}
            x2="22"
            y2={H}
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <path
            d={`M22 0 L17.5 ${HEAD + 1} L26.5 ${HEAD + 1} Z`}
            fill="currentColor"
          />
        </g>
      </svg>
      <span className="font-body-xs-medium text-palette-green-600">
        다시 검토
      </span>
    </div>
  );
}

export function IncidentFlow() {
  return (
    <figure className="my-24 rounded-12 border border-border bg-background p-20 md:p-32">
      <div className="flex flex-wrap items-center justify-between gap-8">
        <figcaption className="font-body-md-semibold text-constant-base-800">
          사고 처리 흐름
        </figcaption>
        <p className="flex items-center gap-6 font-body-sm-regular text-constant-base-800">
          <Badge color="red" type="soft" size="sm">
            D-1
          </Badge>
          보고 마감 하루 전 강조
        </p>
      </div>

      {/* 메인 흐름 */}
      {/* 재검토 분기는 검토 중 열 안에 둔다 — 모바일에서도 검토 중 바로 아래에 오게 */}
      <div className="mt-24 grid items-start gap-8 md:grid-cols-[minmax(0,1fr)_24px_minmax(0,1.6fr)_24px_minmax(0,1fr)]">
        <Step
          no="01"
          title="접수 대기"
          desc="등록된 사고가 담당자 확인을 기다리는 단계"
          tone="gray"
        />
        <Arrow />
        <div className="flex flex-col items-center">
          <Step
            no="02"
            title="검토 중"
            desc="사고 데이터를 검토하고 보고서별 기한에 맞춰 작성하는 단계"
            tone="green"
            className="w-full"
          >
            <ul className="mt-12 space-y-6">
              {REPORTS.map((report) => (
                <li
                  key={report}
                  className="flex items-center justify-between gap-8 rounded-8 border border-border bg-background px-10 py-6"
                >
                  <span className="font-body-sm-medium text-foreground">
                    {report}
                  </span>
                  <Badge color="red" type="soft" size="sm">
                    D-1
                  </Badge>
                </li>
              ))}
            </ul>
          </Step>
          <ReviewLoop />
          <Step
            title="재검토"
            desc="검토 결과 보완이 필요한 사고를 다시 확인하는 단계"
            tone="red"
            className="w-full"
          />
        </div>
        <Arrow />
        <Step no="03" title="완료" desc="보고가 끝난 사고" tone="blue" />
      </div>
    </figure>
  );
}
