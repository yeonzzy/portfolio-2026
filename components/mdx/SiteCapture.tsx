/*
 * 05 회사 홈페이지 리뉴얼 : 실제 화면 캡처. 대외 공개 사이트라 CLAUDE.md 예외 규칙으로 실제 캡처를 쓴다.
 * 이미지는 public/projects/ 아래에 둔다. 경로는 asset()을 거쳐 배포 하위 경로(basePath)를 붙인다.
 */
import Image from "next/image";
import { asset } from "@/lib/asset";

export function SiteCapture({
  src,
  alt,
  width,
  height,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  className?: string;
}) {
  return (
    <figure className={`my-24 ${className}`}>
      <Image
        src={asset(src)}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1024px) 960px, 100vw"
        className="h-auto w-full rounded-12 border border-border"
      />
      {caption && (
        <figcaption className="mt-8 font-body-sm-regular text-constant-base-800">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
