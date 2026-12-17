/*
 * 04 사내 디자인 시스템 : Foundations(토큰) 요약과 변환 흐름 시각화. HTML/CSS 로 그린 것 (이미지 아님).
 *
 * 근거 : 사내 디자인 가이드 사이트의 Foundations(개요 · Color · Typography · Spacing · Radius · Layout · Motion · Icon)를 읽고 요약했다.
 * 대외비 : 토큰 이름은 Figma 계층 이름을 그대로 쓰는 일반적인 형태(brand-primary-500 등)만 썼고,
 *          회사 브랜드 색 값은 넣지 않았다. 예시 값은 임의의 값이다. 개수는 가이드 사이트의 집계 기준이다.
 */

function Card({
  title,
  sub,
  children,
  className = "",
}: {
  title: string;
  sub: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-12 border border-border bg-background p-16 ${className}`}>
      <p className="font-body-lg-semibold text-foreground">{title}</p>
      <p className="mt-4 font-body-sm-medium text-constant-base-800">{sub}</p>
      {children && <div className="mt-12">{children}</div>}
    </div>
  );
}

const STEPS = ["100", "200", "300", "400", "500", "600", "700", "800", "900"];
const STEP_BG = [
  "bg-palette-blue-100",
  "bg-palette-blue-200",
  "bg-palette-blue-300",
  "bg-palette-blue-400",
  "bg-palette-blue-500",
  "bg-palette-blue-600",
  "bg-palette-blue-700",
  "bg-palette-blue-800",
  "bg-palette-blue-900",
];

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-6 border border-border bg-muted/40 px-8 py-2 font-body-xs-medium text-constant-base-800">
      {children}
    </span>
  );
}

export function TokenFoundations() {
  return (
    <figure className="my-24 rounded-12 border border-border bg-muted/30 p-16 md:p-24">
      <figcaption className="mb-16 font-body-md-semibold text-constant-base-800">
        Foundations : 디자인 토큰 구성
      </figcaption>

      <div className="grid gap-12 md:grid-cols-2">
        <Card
          title="Color"
          sub="색은 세 계층으로 나눠 관리합니다. 팔레트 색은 100부터 900까지 9단계입니다."
          className="md:col-span-2"
        >
          <div className="flex flex-wrap items-center gap-8">
            <Tag>Primitive : 고정 값</Tag>
            <span aria-hidden className="text-constant-base-500">
              →
            </span>
            <Tag>Mode : 라이트 · 다크 자동 전환</Tag>
            <span aria-hidden className="text-constant-base-500">
              →
            </span>
            <Tag>Semantic : 역할 색</Tag>
          </div>
          <div className="mt-12 flex overflow-hidden rounded-8">
            {STEPS.map((s, i) => (
              <div key={s} className="flex-1">
                <div className={`h-32 ${STEP_BG[i]}`} />
                <p className="bg-background py-4 text-center font-body-xs-medium text-constant-base-800">
                  {s}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card
          title="Typography"
          sub="Heading · Body 텍스트 스타일로 묶어 쓰고, 값은 단계별 스케일로 관리합니다."
        >
          <div className="space-y-4">
            <p className="font-heading-lg-bold text-foreground">Heading</p>
            <p className="font-body-md-regular text-constant-base-800">
              Body 14 / 21
            </p>
          </div>
          <div className="mt-12 flex flex-wrap gap-6">
            <Tag>font-size 15단계</Tag>
            <Tag>line-height 15단계</Tag>
            <Tag>letter-spacing 3단계</Tag>
            <Tag>font-weight 4단계</Tag>
          </div>
        </Card>

        <Card
          title="Spacing · Sizing"
          sub="1단위가 1px입니다. Figma의 간격 값과 코드의 클래스 숫자가 1 : 1로 맞습니다."
        >
          <div className="flex items-end gap-12">
            {[4, 8, 16, 24, 32].map((n) => (
              <div key={n} className="text-center">
                <div
                  className="mx-auto rounded-2 bg-palette-blue-300"
                  style={{ width: n, height: n }}
                />
                <p className="mt-4 font-body-xs-medium text-constant-base-800">
                  {n}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card
          title="Radius · Border · Shadow"
          sub="모서리 10단계, 테두리 두께 3단계, 그림자 2종을 토큰으로 정의했습니다."
        >
          <div className="flex items-end gap-12">
            {[2, 4, 8, 12, 20].map((r) => (
              <div key={r} className="text-center">
                <div
                  className="size-32 border border-constant-base-400 bg-background"
                  style={{ borderRadius: r }}
                />
                <p className="mt-4 font-body-xs-medium text-constant-base-800">
                  {r}
                </p>
              </div>
            ))}
            <div className="ml-8 text-center">
              <div
                className="size-32 rounded-8 bg-background"
                style={{ boxShadow: "0 0 20px rgba(0,0,0,0.1)" }}
              />
              <p className="mt-4 font-body-xs-medium text-constant-base-800">
                shadow
              </p>
            </div>
          </div>
        </Card>

        <Card
          title="Layout"
          sub="공통 화면(App shell), 페이지 틀, 화면 유형, 반응형 기준, 드로어와 모달을 정리했습니다."
        >
          <div className="flex flex-wrap gap-6">
            <Tag>App shell</Tag>
            <Tag>페이지 틀</Tag>
            <Tag>화면 유형</Tag>
            <Tag>반응형 기준</Tag>
            <Tag>드로어 · 모달</Tag>
          </div>
        </Card>

        <Card
          title="Motion · Icon"
          sub="애니메이션과 움직임 줄이기 규칙, 아이콘 크기 기준을 정했습니다."
          className="md:col-span-2"
        >
          <div className="flex flex-wrap gap-6">
            <Tag>애니메이션</Tag>
            <Tag>움직임 줄이기</Tag>
            <Tag>아이콘 크기</Tag>
          </div>
        </Card>
      </div>
    </figure>
  );
}

/* ───────────────────────── 변환 흐름 ───────────────────────── */

function Code({ children }: { children: string }) {
  return (
    <pre className="overflow-x-auto rounded-8 bg-constant-base-100 px-12 py-8 font-mono text-[12px] leading-[18px] text-constant-base-800">
      {children}
    </pre>
  );
}

function Step({
  no,
  title,
  desc,
  code,
}: {
  no: string;
  title: string;
  desc: string;
  code?: string;
}) {
  return (
    <div className="rounded-12 border border-border bg-background p-16 md:p-20">
      <div className="flex flex-wrap items-baseline gap-x-8 gap-y-4">
        <span className="font-body-xs-medium text-muted-foreground">{no}</span>
        <span className="font-body-lg-semibold text-foreground">{title}</span>
        <span className="font-body-sm-medium text-constant-base-800">{desc}</span>
      </div>
      {code && (
        <div className="mt-12">
          <Code>{code}</Code>
        </div>
      )}
    </div>
  );
}

export function TokenPipeline() {
  return (
    <figure className="my-24 space-y-12 rounded-12 border border-border bg-muted/30 p-16 md:p-24">
      <figcaption className="font-body-md-semibold text-constant-base-800">
        토큰 변환 흐름 : Figma에서 화면까지
      </figcaption>
      <Step
        no="01"
        title="Figma Variables"
        desc="디자인 기준값을 계층 이름으로 정의합니다."
        code={"brand / primary / 500"}
      />
      <Step
        no="02"
        title="Primitive 토큰"
        desc="같은 이름의 CSS 변수로 옮깁니다. 값은 이 한 곳에서만 정의합니다."
        code={":root {\n  --color-brand-primary-500: #3b82f6;\n}"}
      />
      <Step
        no="03"
        title="Semantic 토큰"
        desc="역할 이름으로 다시 묶고, 라이트 · 다크에 따라 값이 바뀝니다."
        code={":root  { --primary: var(--color-brand-primary-500); }\n.dark  { --primary: var(--color-brand-primary-300); }"}
      />
      <Step
        no="04"
        title="Tailwind 유틸리티"
        desc="토큰 이름을 클래스로 만들어, 개발자가 이름만 보고 쓸 수 있게 합니다."
        code={"bg-primary   font-body-md-medium   rounded-8"}
      />
      <Step
        no="05"
        title="화면 UI"
        desc="컴포넌트와 화면은 값을 직접 쓰지 않고 토큰 클래스만 사용합니다."
      />
      <div className="rounded-12 border border-palette-blue-300 bg-palette-blue-100/40 p-16">
        <p className="font-body-lg-semibold text-foreground">지키는 규칙</p>
        <ul className="mt-8 list-disc space-y-4 pl-20 font-body-md-medium text-constant-base-800">
          <li>Figma 이름을 바꾸거나 단계를 줄이지 않습니다.</li>
          <li>값을 코드에 직접 쓰지 않고 토큰만 사용합니다.</li>
          <li>토큰과 가이드 문서의 값이 같은지 명령어 한 번으로 검사합니다.</li>
        </ul>
      </div>
    </figure>
  );
}
