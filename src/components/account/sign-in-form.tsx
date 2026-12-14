"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { accountStore } from "@/lib/store/stores";
import { signInSchema, signUpSchema, toFieldErrors, type FieldErrors } from "@/lib/validation";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/field";

/**
 * Demo authentication: validates the form and stores a profile in this browser.
 * No password is stored or sent anywhere. Replace with a real auth provider.
 */
export function SignInForm({ next = "/account" }: { next?: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/account";

  return (
    <div className="border-line rounded-xl border p-6 sm:p-8">
      <div className="bg-surface mb-6 grid grid-cols-2 rounded-full p-1" role="tablist" aria-label="Account">
        {(["sign-in", "sign-up"] as const).map((value) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={mode === value}
            onClick={() => {
              setMode(value);
              setErrors({});
            }}
            className={cn("h-11 rounded-full text-[15px] font-semibold", mode === value ? "shadow-card bg-canvas" : "text-muted")}
          >
            {value === "sign-in" ? "Sign in" : "Create account"}
          </button>
        ))}
      </div>
      <form
        noValidate
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          const data = Object.fromEntries(new FormData(event.currentTarget));
          const result = (mode === "sign-in" ? signInSchema : signUpSchema).safeParse(data);
          if (!result.success) {
            setErrors(toFieldErrors(result.error));
            return;
          }
          setErrors({});
          setLoading(true);
          const email = result.data.email;
          const typedName = "name" in result.data ? String(result.data.name) : "";
          const name =
            typedName ||
            email
              .split("@")[0]
              .replace(/[._-]+/g, " ")
              .replace(/\b\w/g, (c) => c.toUpperCase());
          accountStore.set((current) => ({ ...current, user: { name, email } }));
          router.push(safeNext);
        }}
      >
        {mode === "sign-up" && <InputField name="name" label="Full name" autoComplete="name" error={errors.name} />}
        <InputField name="email" type="email" label="Email" autoComplete="email" error={errors.email} />
        <InputField
          name="password"
          type="password"
          label="Password"
          autoComplete={mode === "sign-in" ? "current-password" : "new-password"}
          error={errors.password}
          hint={mode === "sign-up" ? "At least 8 characters." : undefined}
        />
        {mode === "sign-in" && (
          <p className="text-right text-sm">
            <Link href="/contact" className="underline underline-offset-4">
              Forgot password?
            </Link>
          </p>
        )}
        <Button type="submit" size="lg" block loading={loading}>
          {mode === "sign-in" ? "Sign in" : "Create account"}
        </Button>
        <p className="text-muted text-center text-[13px]">Demo only — your password is not stored or sent anywhere.</p>
      </form>
    </div>
  );
}
