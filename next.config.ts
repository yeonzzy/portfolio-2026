import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // .mdx 파일을 페이지/모듈로 사용
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  // 모든 응답에 검색 엔진 수집 차단 헤더
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
