/*
 * 04 사내 디자인 시스템 : 패턴 · 템플릿(진행중) 설명용 그림. HTML/CSS 로 그린 것.
 * 근거 : 사내 디자인 시스템 구축 문서의 patterns / templates 항목. 이름과 값은 일반화한 예시이며 실제 화면이 아니다.
 */
import { Badge } from "@/components/ui/badge";

function Block({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`grid place-items-center rounded-6 border border-dashed border-constant-base-400 py-8 font-body-xs-medium text-constant-base-800 ${className}`}
    >
      {children}
    </div>
  );
}

export function PatternTemplate() {
  return (
    <figure className="my-24 grid gap-12 rounded-12 border border-border bg-muted/30 p-16 md:grid-cols-2 md:p-24">
      <div className="rounded-12 border border-border bg-background p-16">
        <div className="flex items-center gap-8">
          <p className="font-body-lg-semibold text-foreground">Patterns</p>
        </div>
        <p className="mt-4 font-body-sm-medium text-constant-base-800">
          컴포넌트를 조합한 구성 단위입니다. 어떤 컴포넌트를 쓰는지, 어떻게
          끼우는지, 화면에서 채울 값이 무엇인지를 적습니다.
        </p>
        <div className="mt-12 rounded-8 border border-border p-12">
          <p className="font-body-sm-semibold text-foreground">
            탭이 있는 테이블 카드
          </p>
          <div className="mt-8 space-y-6">
            <Block>Card : 제목</Block>
            <Block>Tabs : 목록 / 내용</Block>
          </div>
        </div>
        <ul className="mt-12 list-disc space-y-4 pl-20 font-body-sm-medium text-constant-base-800">
          <li>uses : 사용하는 컴포넌트와 버전</li>
          <li>structure : 끼우는 구조</li>
          <li>params : 화면에서 채울 값</li>
        </ul>
      </div>

      <div className="rounded-12 border border-border bg-background p-16">
        <div className="flex items-center gap-8">
          <p className="font-body-lg-semibold text-foreground">Templates</p>
        </div>
        <p className="mt-4 font-body-sm-medium text-constant-base-800">
          페이지 전체 영역의 배치를 정합니다. 목록형과 입력형 2개를 먼저 정의할
          예정입니다.
        </p>
        <div className="mt-12 rounded-8 border border-border p-12">
          <p className="font-body-sm-semibold text-foreground">
            목록 화면 : 영역 구성
          </p>
          <div className="mt-8 space-y-6">
            <div className="grid grid-cols-[2fr_1fr] gap-6">
              <Block>header</Block>
              <Block>actions</Block>
            </div>
            <Block>filter</Block>
            <Block className="py-24">content</Block>
          </div>
        </div>
        <ul className="mt-12 list-disc space-y-4 pl-20 font-body-sm-medium text-constant-base-800">
          <li>regions : 화면의 영역 이름</li>
          <li>layout : 영역의 배치와 간격(토큰 참조)</li>
        </ul>
      </div>
    </figure>
  );
}
