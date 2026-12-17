/*
 * 04 사내 디자인 시스템 : 계층 구조 그림. HTML/CSS 로 그린 것.
 * 근거 : 사내 디자인 시스템 구축 문서의 전체 구성 요약. 이름은 일반화한 예시이며 실제 화면이 아니다.
 */

const SOURCES = ["Tokens", "Components", "Patterns", "Templates", "Schema"];
const PROJECTS = ["Project A", "Project B", "Project C", "..."];
const FOLDERS = ["Base", "Custom"];

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-6 bg-primary px-12 py-6 font-body-sm-semibold text-constant-white">
      {children}
    </span>
  );
}

function Box({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-6 border border-border bg-background px-12 py-6 font-body-sm-semibold text-constant-black">
      {children}
    </span>
  );
}

function Arrow({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-6 font-body-xs-medium text-constant-base-800">
      <svg width="12" height="14" viewBox="0 0 12 14" fill="none" aria-hidden>
        <path
          d="M6 1v11M2 8.5l4 4 4-4"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {label && <span>{label}</span>}
    </div>
  );
}

export function DesignSystemHierarchy() {
  return (
    <figure className="my-24 flex flex-col items-center gap-12 rounded-12 border border-border bg-muted/30 p-16 md:p-24">
      <figcaption className="font-body-xs-medium text-constant-base-800">
        Token Master
      </figcaption>

      <div className="flex flex-wrap justify-center gap-8">
        {SOURCES.map((name) => (
          <Pill key={name}>{name}</Pill>
        ))}
      </div>

      <Arrow label="버전 선택 (쓰는 버전 기록)" />

      <div className="flex flex-wrap justify-center gap-8">
        {PROJECTS.map((name) => (
          <Box key={name}>{name}</Box>
        ))}
      </div>

      <Arrow />

      <div className="flex flex-wrap justify-center gap-8">
        {FOLDERS.map((name) => (
          <Box key={name}>{name}</Box>
        ))}
      </div>

      <Arrow />

      <Pill>AI 화면 생성</Pill>
    </figure>
  );
}
