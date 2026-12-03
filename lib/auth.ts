// 인증 쿠키 관련 공용 로직 (proxy.ts, 로그인 Server Action에서 사용)

export const AUTH_COOKIE = "portfolio_auth";

// 쿠키에는 비밀번호 원문 대신 해시값을 저장한다.
export async function authToken(password: string): Promise<string> {
  const data = new TextEncoder().encode(`portfolio:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function isValidToken(token: string | undefined): Promise<boolean> {
  const password = process.env.PORTFOLIO_PASSWORD;
  if (!password || !token) return false;
  return token === (await authToken(password));
}
