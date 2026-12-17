// public/ 안의 파일 경로(예: "/home/a.jpg")에 배포 하위 경로(basePath)를 붙인다.
//
// GitHub Pages에 `https://<계정>.github.io/<저장소>/` 로 올리면 사이트가 하위 경로에서 동작한다.
// next/link, next/image 는 basePath 를 자동으로 붙이지만, 일반 <img>, <video> 의 src 는 그렇지 않아 이 함수를 거친다.
// 값은 next.config.ts 와 같은 환경변수 NEXT_PUBLIC_BASE_PATH 하나로 정한다(비어 있으면 아무것도 붙이지 않는다).
export function asset(path: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return path.startsWith("/") ? `${base}${path}` : path;
}
