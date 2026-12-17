import type { NextConfig } from "next";
import createMDX from "@next/mdx";

// GitHub Pages 배포: 정적 파일(out/)로 내보낸다.
// 주소가 https://<계정>.github.io/<저장소>/ 이면 빌드할 때 NEXT_PUBLIC_BASE_PATH=/<저장소> 를 준다.
// (https://<계정>.github.io/ 처럼 루트에 올리면 비워 둔다.) 자세한 건 README 참고.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // /about/ 처럼 폴더 + index.html 로 내보내야 정적 호스팅에서 새로고침해도 열린다
  trailingSlash: true,
  // 정적 내보내기에서는 이미지 최적화 서버를 쓸 수 없다
  images: { unoptimized: true },
  // .mdx 파일을 페이지/모듈로 사용
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
