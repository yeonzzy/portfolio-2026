import { Badge } from "@/components/ui/badge";

/*
 * 02 프로젝트 관리 시스템 "업무 흐름" 플로우차트 : HTML/CSS 로 그린 것 (이미지 아님).
 *
 * 근거 : 실제 화면 구조(src/pages)와 화면 기획서의 진입 경로 · 상태 정의를 읽고 정리했다.
 *   1 표준 정의  : 관리자가 표준 관리에서 태스크 → 액티비티 → 프로세스 → 프로젝트 템플릿을 구성한다.
 *   2 프로젝트 생성 : 새 프로젝트 생성은 4단계 마법사 (기본정보 → 템플릿 매핑 → 팀 · 권한 → 최종 생성)
 *   3 업무 수행  : 프로젝트 상세 탭(일정 · 업무 · 게시판 · 채팅 · 산출물)에서 업무 상태(예정 · 진행 · 지연 · 완료)를 갱신한다.
 *   4 현황 확인  : 홈 위젯, 프로젝트 대시보드, 전체 프로젝트로 진행 현황을 본다.
 * 대외비 : 실제 메뉴 이름 중 고객사 · 제품명이 들어간 것은 없다. 데이터는 쓰지 않는다.
 */

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-6 border border-border bg-background px-10 py-4 font-body-sm-medium text-foreground">
      {children}
    </span>
  );
}

function Next() {
  return (
    <span aria-hidden className="font-body-sm-medium text-constant-base-500">
      →
    </span>
  );
}

function Chain({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-8">
      {items.map((item, i) => (
        <span key={item} className="flex items-center gap-8">
          {i > 0 && <Next />}
          <Chip>{item}</Chip>
        </span>
      ))}
    </div>
  );
}

function Stage({
  no,
  title,
  desc,
  children,
}: {
  no: string;
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-12 border border-border bg-background p-16 md:p-20">
      <div className="flex flex-wrap items-baseline gap-x-8 gap-y-4">
        <span className="font-body-xs-medium text-muted-foreground">{no}</span>
        <span className="font-body-lg-semibold text-foreground">{title}</span>
        <span className="font-body-sm-medium text-constant-base-800">
          {desc}
        </span>
      </div>
      <div className="mt-16 space-y-12">{children}</div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-6 font-body-xs-medium text-muted-foreground">
      {children}
    </p>
  );
}

export function ProjectFlow() {
  return (
    <figure className="my-24 space-y-12 rounded-12 border border-border bg-muted/30 p-16 md:p-24">
      <figcaption className="font-body-md-semibold text-constant-base-800">
        프로젝트 관리 시스템 업무 흐름
      </figcaption>

      <Stage
        no="01"
        title="표준 정의"
        desc="관리자가 업무 단위를 표준으로 만들어 둡니다."
      >
        <div>
          <Label>템플릿 구성 (작은 단위부터 쌓기)</Label>
          <Chain
            items={["태스크", "액티비티", "프로세스", "프로젝트 템플릿"]}
          />
        </div>
        <div>
          <Label>함께 관리</Label>
          <div className="flex flex-wrap gap-8">
            <Chip>테마</Chip>
            <Chip>위젯</Chip>
          </div>
        </div>
      </Stage>


      <Stage
        no="02"
        title="프로젝트 생성"
        desc="템플릿을 골라 새 프로젝트를 4단계로 만듭니다."
      >
        <Chain
          items={["기본정보", "템플릿 매핑", "팀 · 권한 부여", "최종 생성"]}
        />
      </Stage>


      <Stage
        no="03"
        title="업무 수행"
        desc="담당자가 프로젝트 안에서 업무를 진행하고 공유합니다."
      >
        <div>
          <Label>프로젝트 상세 탭</Label>
          <div className="flex flex-wrap gap-8">
            {["일정", "업무", "게시판", "채팅", "산출물"].map((tab) => (
              <Chip key={tab}>{tab}</Chip>
            ))}
          </div>
        </div>
        <div>
          <Label>업무 상태</Label>
          <div className="flex flex-wrap items-center gap-8">
            <Badge color="gray" type="soft" size="md">
              예정
            </Badge>
            <Next />
            <Badge color="blue" type="soft" size="md">
              진행
            </Badge>
            <Next />
            <Badge color="green" type="soft" size="md">
              완료
            </Badge>
            <span aria-hidden className="font-body-sm-medium text-constant-base-500">
              /
            </span>
            <span className="flex items-center gap-6 font-body-sm-regular text-constant-base-800">
              <Badge color="red" type="soft" size="md">
                지연
              </Badge>
              상태도 따로 관리
            </span>
          </div>
        </div>
      </Stage>


      <Stage
        no="04"
        title="현황 확인"
        desc="묻지 않아도 진행 상황을 한눈에 확인합니다."
      >
        <div className="flex flex-wrap gap-8">
          {["홈 위젯", "프로젝트 대시보드", "전체 프로젝트", "전체 대시보드"].map(
            (v) => (
              <Chip key={v}>{v}</Chip>
            ),
          )}
        </div>
      </Stage>
    </figure>
  );
}
