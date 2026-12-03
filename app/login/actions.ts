"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AUTH_COOKIE, authToken } from "@/lib/auth";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const expected = process.env.PORTFOLIO_PASSWORD;
  if (!expected) return { error: "서버에 비밀번호가 설정되지 않았습니다." };

  const password = String(formData.get("password") ?? "");
  if (password !== expected) return { error: "비밀번호가 올바르지 않습니다." };

  (await cookies()).set(AUTH_COOKIE, await authToken(expected), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7일
  });

  // 외부 주소로의 리다이렉트 방지: 내부 경로만 허용
  const next = String(formData.get("next") ?? "/");
  redirect(next.startsWith("/") && !next.startsWith("//") ? next : "/");
}
