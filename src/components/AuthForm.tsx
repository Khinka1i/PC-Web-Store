"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn, signUp, type AuthState } from "@/app/actions";

const input =
  "mt-1.5 w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 outline-none transition placeholder:text-zinc-500 focus:border-volt/60 focus:bg-white/[0.05]";

export default function AuthForm({ mode }: { mode: "sign-in" | "sign-up" }) {
  const signingUp = mode === "sign-up";
  const [state, action, pending] = useActionState<AuthState, FormData>(signingUp ? signUp : signIn, {});
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-display text-4xl font-bold">{signingUp ? "Create an account" : "Sign in"}</h1>
      <form action={action} className="card mt-8 space-y-5 p-6">
        {signingUp && (
          <label className="block text-sm font-medium">
            Name
            <input name="name" required maxLength={60} autoComplete="name" defaultValue={state.name} className={input} />
          </label>
        )}
        <label className="block text-sm font-medium">
          Email
          <input name="email" type="email" required autoComplete="email" defaultValue={state.email} className={input} />
        </label>
        <label className="block text-sm font-medium">
          Password
          <input
            name="password"
            type="password"
            required
            minLength={signingUp ? 8 : undefined}
            maxLength={128}
            autoComplete={signingUp ? "new-password" : "current-password"}
            className={input}
          />
          {signingUp && <span className="mt-1.5 block text-xs text-zinc-400">At least 8 characters.</span>}
        </label>
        {state.error && (
          <p role="alert" className="rounded-xl border border-rose-400/40 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
            {state.error}
          </p>
        )}
        <button disabled={pending} className="btn-volt w-full py-3.5 disabled:opacity-60">
          {pending ? "Please wait…" : signingUp ? "Create account" : "Sign in"}
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-zinc-400">
        {signingUp ? "Already have an account? " : "New here? "}
        <Link href={signingUp ? "/sign-in" : "/sign-up"} className="font-medium text-volt hover:underline">
          {signingUp ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </div>
  );
}
