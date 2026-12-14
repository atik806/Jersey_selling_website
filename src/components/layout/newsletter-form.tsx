"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { newsletterSchema } from "@/lib/validation";
import { siteConfig } from "@/lib/config";

export function NewsletterForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <p className={cn("flex items-center gap-2 font-medium", tone === "dark" ? "text-volt" : "text-success")} role="status">
        <Check className="size-5 shrink-0" aria-hidden />
        {siteConfig.demoMode
          ? "Demo complete. No subscription was created."
          : "Newsletter signup is not connected yet. Please try again later."}
      </p>
    );
  }

  return (
    <form
      noValidate
      className="min-w-0"
      onSubmit={(event) => {
        event.preventDefault();
        const result = newsletterSchema.safeParse({ email });
        if (!result.success) {
          setError(result.error.issues[0]?.message);
          return;
        }
        setError(undefined);
        setDone(true);
      }}
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? "newsletter-error" : undefined}
          className={cn(
            "h-12 min-w-0 flex-1 rounded-md border px-4 outline-none",
            tone === "dark"
              ? "border-white/25 bg-white/5 text-white placeholder:text-white/55 focus:border-white"
              : "border-line-strong text-ink placeholder:text-subtle focus:border-ink bg-canvas",
          )}
        />
        <button
          type="submit"
          className={cn(
            "h-12 shrink-0 rounded-md px-5 text-sm font-semibold transition-colors",
            tone === "dark" ? "bg-volt text-solid hover:bg-white" : "bg-action text-on-action hover:bg-action-hover",
          )}
        >
          Sign up
        </button>
      </div>
      {error && (
        <p id="newsletter-error" role="alert" className={cn("mt-2 text-sm", tone === "dark" ? "text-[#ffb4ab]" : "text-error")}>
          {error}
        </p>
      )}
    </form>
  );
}
