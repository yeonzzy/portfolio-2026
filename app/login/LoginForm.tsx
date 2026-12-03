"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { login, type LoginState } from "./actions";

export function LoginForm() {
  const next = useSearchParams().get("next") ?? "/";
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});

  return (
    <form action={action} className="space-y-12">
      <input type="hidden" name="next" value={next} />
      <label htmlFor="password" className="block font-body-md-medium">
        비밀번호
      </label>
      <input
        id="password"
        name="password"
        type="password"
        required
        autoFocus
        autoComplete="current-password"
        className="w-full rounded-6 border border-input bg-background px-12 py-8 font-body-lg-regular outline-none focus:border-primary"
      />
      {state.error && <p className="font-body-md-regular text-destructive">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-6 bg-primary px-12 py-10 font-body-lg-semibold text-primary-foreground disabled:opacity-60"
      >
        {pending ? "확인 중…" : "입장"}
      </button>
    </form>
  );
}
