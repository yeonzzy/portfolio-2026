import type { Metadata } from "next";
import Link from "next/link";
import { LuLink2 } from "react-icons/lu"; // Lucide link-horizontal(구 이름 link-2)과 같은 아이콘
import { PageContainer } from "@/components/PageContainer";
import { SkillGroupList } from "@/components/skill";
import { Badge } from "@/components/ui/badge";
import { skillGroups } from "@/lib/skills";
import {
  careers,
  certificates,
  educations,
  formatPeriod,
  internships,
  latestFirst,
  TAG_DEFAULT_COLOR,
  tagColors,
  trainings,
  type HistoryItem,
} from "@/lib/profile";

export const metadata: Metadata = { title: "About" };

// 짧은 소개 — 지원 직무(UI/UX 디자인)에 맞춰 다듬은 문장.
// 고객사명은 대외비 원칙에 따라 일반화한다(PORTFOLIO_PLAN.md 4장).
const intro = [
  "안녕하세요. 사용자의 Pain Point에 공감하고, 복잡한 업무 흐름을 직관적인 화면으로 풀어내는 6년 차 UI/UX 디자이너 김연지입니다.",
  "Figma Variables와 JSON 데이터를 연동한 디자인 시스템을 구축해 디자인과 개발 사이의 커뮤니케이션을 개선했고, React, Next.js, Vue 등 다양한 프레임워크 기반 프로젝트에서 UI/UX 설계부터 퍼블리싱, 프론트엔드 개발까지 폭넓게 경험했습니다. 화면이 실제로 어떻게 구현되는지 이해한 상태에서 설계하는 것이 저의 강점입니다.",
  "여러 프로젝트를 경험하면서 백엔드 로직 구현까지 참여하며, 단순히 화면을 그리는 것을 넘어 서비스 전반의 구조와 기술적 흐름을 이해하는 시야를 쌓았습니다.",
  "디자인과 개발의 경계를 유연하게 넘나들며, 사용자에게는 배려 깊은 경험을, 동료에게는 신뢰할 수 있는 협업을 제공하는 UI/UX 디자이너로 성장하고 있습니다.",
];

// 기간 열 + 내용 열로 된 한 줄
function HistoryRow({
  period,
  children,
}: {
  period: string;
  children: React.ReactNode;
}) {
  return (
    <li className="grid gap-4 md:grid-cols-[176px_minmax(0,1fr)] md:gap-24">
      <span className="font-body-md-regular text-muted-foreground md:pt-1">
        {period}
      </span>
      <div>{children}</div>
    </li>
  );
}

function HistorySection({
  title,
  items,
  dateOnly = false,
}: {
  title: string;
  items: HistoryItem[];
  dateOnly?: boolean; // 자격증처럼 취득일만 있는 경우
}) {
  return (
    <section>
      <h2 className="font-body-2xl-bold">{title}</h2>
      <ul className="mt-16 space-y-12">
        {latestFirst(items).map((item) => (
          <HistoryRow
            key={item.title}
            period={dateOnly ? item.start : formatPeriod(item)}
          >
            <span className="font-body-lg-medium">{item.title}</span>
            {item.issuer && (
              <span className="ml-8 font-body-lg-regular text-muted-foreground">
                {item.issuer}
              </span>
            )}
          </HistoryRow>
        ))}
      </ul>
    </section>
  );
}

export default function AboutPage() {
  return (
    // data-nav-label: 헤더 섹션 탭에 나오는 이름 (SiteHeader가 찾아 목록을 만든다)
    <PageContainer narrow className="space-y-48">
      <section data-nav-label="About">
        <h1 className="font-heading-6">About</h1>
        <div className="mt-24 space-y-16 font-body-lg-regular text-constant-base-800">
          {intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section data-nav-label="스킬">
        <h2 className="font-body-2xl-bold">스킬</h2>
        <div className="mt-16">
          <SkillGroupList groups={skillGroups} />
        </div>
      </section>

      <section data-nav-label="경력">
        <h2 className="font-body-2xl-bold">경력</h2>
        {latestFirst(careers).map((career) => (
          <div key={career.company} className="mt-16">
            <div className="flex flex-wrap items-baseline gap-x-12 gap-y-4">
              <span className="font-body-xl-bold">{career.company}</span>
              <span className="font-body-md-regular text-muted-foreground">
                {formatPeriod(career, "재직 중")}
              </span>
            </div>
            <ul className="mt-16 space-y-12 border-l border-border pl-16 md:pl-24">
              {latestFirst(career.projects).map((project) => (
                <HistoryRow key={project.title} period={formatPeriod(project)}>
                  <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                    {project.slug ? (
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-4 font-body-lg-medium hover:underline hover:underline-offset-4"
                      >
                        <LuLink2 aria-hidden className="size-16 shrink-0 text-constant-black" />
                        {project.title}
                      </Link>
                    ) : (
                      <span className="font-body-lg-medium">{project.title}</span>
                    )}
                    {project.tags?.map((tag) => (
                      <Badge
                        key={tag}
                        color={tagColors[tag] ?? TAG_DEFAULT_COLOR}
                        type="soft"
                        size="md"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </HistoryRow>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* 학력~자격은 탭 하나로 묶는다 */}
      <div data-nav-label="학력·인턴·교육·자격" className="space-y-48">
        <HistorySection title="학력" items={educations} />
        <HistorySection title="인턴" items={internships} />
        <HistorySection title="교육" items={trainings} />
        <HistorySection title="자격 · 어학" items={certificates} dateOnly />
      </div>
    </PageContainer>
  );
}
