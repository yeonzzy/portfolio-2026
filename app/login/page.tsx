import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Login" };

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center px-24">
      <div className="w-full max-w-384 space-y-24">
        <div>
          <h1 className="font-body-4xl-bold">김연지 포트폴리오</h1>
          <p className="mt-8 font-body-md-regular text-muted-foreground">전달받은 비밀번호를 입력해 주세요.</p>
        </div>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </main>
  );
}
