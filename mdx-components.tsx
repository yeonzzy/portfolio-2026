import type { MDXComponents } from "mdx/types";
import { DashboardDemo } from "@/components/mdx/DashboardDemo";
import { DriverControlDemo } from "@/components/mdx/DriverControlDemo";
import { ProjectFlow } from "@/components/mdx/ProjectFlow";
import { Badge } from "@/components/ui/badge";
import { SiteCapture } from "@/components/mdx/SiteCapture";
import { SiteVideo } from "@/components/mdx/SiteVideo";
import { SiteMap } from "@/components/mdx/SiteMap";
import { IconLink } from "@/components/mdx/IconLink";
import { PatternTemplate } from "@/components/mdx/PatternTemplate";
import { DesignSystemHierarchy } from "@/components/mdx/DesignSystemHierarchy";
import { TokenPlayground } from "@/components/mdx/TokenPlayground";
import { TokenFoundations, TokenPipeline } from "@/components/mdx/TokenFoundations";
import { PvmsViewer } from "@/components/mdx/pvms/PvmsViewer";
import { IaDiagram } from "@/components/mdx/IaDiagram";
import { ImageSlot } from "@/components/mdx/ImageSlot";
import { IncidentFlow } from "@/components/mdx/IncidentFlow";
import { Summary, SummaryItem } from "@/components/mdx/Summary";
import { VehicleStatusDemo } from "@/components/mdx/VehicleStatusDemo";

// MDX 본문 요소 스타일. 디자인 확정 후 컴포넌트로 교체 예정.
// ImageSlot 등 커스텀 컴포넌트는 MDX에서 import 없이 바로 쓸 수 있다.
const components: MDXComponents = {
  ImageSlot,
  Summary,
  SummaryItem,
  IaDiagram,
  IncidentFlow,
  VehicleStatusDemo,
  DashboardDemo,
  DriverControlDemo,
  PvmsViewer,
  ProjectFlow,
  TokenFoundations,
  TokenPipeline,
  TokenPlayground,
  PatternTemplate,
  DesignSystemHierarchy,
  SiteCapture,
  SiteVideo,
  SiteMap,
  IconLink,
  Badge,
  h4: (props) => <h4 className="mb-8 mt-24 font-body-lg-semibold text-constant-black" {...props} />,
  h3: (props) => <h3 className="mb-12 mt-32 font-body-xl-semibold text-constant-black" {...props} />,
  ol: (props) => (
    <ol
      className="my-16 list-decimal space-y-4 pl-20 font-body-lg-regular text-constant-base-800 marker:text-constant-black"
      {...props}
    />
  ),
  a: (props) => (
    <a
      className="text-constant-black underline underline-offset-4"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    />
  ),
  strong: (props) => <strong className="font-semibold text-constant-black" {...props} />,
  h2: (props) => <h2 className="mb-16 mt-64 font-body-3xl-bold text-constant-black" {...props} />,
  /* 문단이 이어질 때는 줄바꿈과 같은 줄간격(24px)을 유지한다. 그림 · 제목 · 목록과 만날 때만 여백을 둔다. */
  p: (props) => (
    <p
      className="my-16 font-body-lg-regular text-constant-base-800 [&:has(+p)]:mb-0 [p+&]:mt-0"
      {...props}
    />
  ),
  ul: (props) => (
    <ul
      className="my-16 list-disc space-y-4 pl-20 font-body-lg-regular text-constant-base-800"
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
