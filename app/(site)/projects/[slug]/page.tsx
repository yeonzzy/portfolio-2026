import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConfidentialNotice } from "@/components/ConfidentialNotice";
import { PageContainer } from "@/components/PageContainer";
import { getProject, projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

// 목록에 없는 slug는 아래 notFound()로 404 처리
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: getProject(slug)?.title.replace(/\n/g, " ") };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  // 본문: content/projects/[slug].mdx
  const { default: Content } = await import(`@/content/projects/${slug}.mdx`);

  return (
    <PageContainer narrow>
      <article>
        <h1 className="whitespace-pre-line font-heading-6">{project.title}</h1>
        <div className="mt-24">
          <ConfidentialNotice />
        </div>
        <Content />
      </article>
    </PageContainer>
  );
}
