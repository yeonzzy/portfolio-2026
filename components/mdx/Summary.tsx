import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

/*
 * 프로젝트 글 "요약" 블록 (제품 · 사용자 · 역할 · 기간 · 핵심 성과).
 * rules.md : 본문색은 text-constant-base-800, 강조색은 text-constant-black.
 *   - 항목 이름("제품 :" 등)은 본문색
 *   - 항목 내용은 검정(text-constant-black)으로 표시해 한눈에 읽히게 한다
 *
 * 사용법 (MDX)
 *   <Summary>
 *     <SummaryItem label="제품">...</SummaryItem>
 *     <SummaryItem label="역할 · 기여도" badges={[{ label: "디자인", value: "80%" }]} />
 *     <SummaryItem label="핵심 성과" items={[{ label: "...", text: "..." }]} />   // 번호 목록
 *   </Summary>
 */

export function Summary({ children }: { children: ReactNode }) {
  return (
    <ul className="my-16 list-disc space-y-8 pl-20 font-body-lg-regular text-constant-base-800">
      {children}
    </ul>
  );
}

type SummaryPoint = { label?: string; text: string }; // label 이 없으면 문장만 표시
type SummaryBadge = { label: string; value: string; color?: "blue" | "red" }; // color 기본값은 blue

export function SummaryItem({
  label,
  items,
  badges,
  children,
}: {
  label: string;
  items?: SummaryPoint[]; // 핵심 성과처럼 번호를 붙여 나열할 하위 항목
  badges?: SummaryBadge[]; // "디자인 [80%]"처럼 이름 옆에 수치를 Badge로 표시
  children?: ReactNode;
}) {
  return (
    <li>
      <span>{label} :</span>{" "}
      {children && <span className="text-constant-black">{children}</span>}
      {badges && (
        <span className="inline-flex flex-wrap items-center gap-x-16 gap-y-4 align-middle text-constant-black">
          {badges.map((b) => (
            <span key={b.label} className="inline-flex items-center gap-6">
              {b.label}
              <Badge color={b.color ?? "blue"} type="soft" size="md">
                {b.value}
              </Badge>
            </span>
          ))}
        </span>
      )}
      {items && (
        <ol className="mt-6 list-decimal space-y-6 pl-20 text-constant-base-800 marker:text-constant-black">
          {items.map((item) => (
            <li key={item.text}>
              {item.label ? (
                <>
                  <span className="font-body-lg-semibold text-constant-black">{item.label}</span> : {item.text}
                </>
              ) : (
                item.text
              )}
            </li>
          ))}
        </ol>
      )}
    </li>
  );
}
