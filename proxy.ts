import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE, isValidToken } from "@/lib/auth";

// 비밀번호 보호. (Next.js 16부터 middleware.ts → proxy.ts 로 이름이 바뀜)
export async function proxy(request: NextRequest) {
  // 제작 기간에는 비밀번호 없이 작업한다: 로컬 개발(npm run dev)에서 PORTFOLIO_PASSWORD가
  // 비어 있으면 보호를 건너뛴다. 포트폴리오 완성 후 .env.local에 값을 넣으면 그때부터 잠긴다.
  // 배포(production)에서는 값이 없어도 건너뛰지 않는다 — 설정을 빠뜨린 채 공개되는 것을 막기 위해.
  if (process.env.NODE_ENV !== "production" && !process.env.PORTFOLIO_PASSWORD) {
    return NextResponse.next();
  }

  const token = request.cookies.get(AUTH_COOKIE)?.value;
  if (await isValidToken(token)) return NextResponse.next();

  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("next", request.nextUrl.pathname);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  // 로그인 화면, Next 내부 정적 파일, robots.txt, favicon 은 제외. 나머지(이미지 포함)는 모두 보호.
  matcher: ["/((?!login|_next/static|_next/image|robots.txt|favicon.ico).*)"],
};
