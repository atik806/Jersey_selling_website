import Link from "next/link";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/config";

export function Logo({ className, inverse }: { className?: string; inverse?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2 rounded-sm", className)} aria-label={`${siteConfig.name} home`}>
      <svg viewBox="0 0 28 28" className="size-7" aria-hidden>
        <rect width="28" height="28" rx="7" fill={inverse ? "#ffffff" : "var(--color-ink)"} />
        <path d="M8 7h3.6v14H8z" fill={inverse ? "#0f1115" : "var(--color-canvas)"} />
        <path d="M13 14l6.4-7h4.2l-6.2 7 6.4 7h-4.3z" fill="#d6f250" />
      </svg>
      <span className={cn("font-display text-[21px] font-extrabold tracking-tight", inverse ? "text-white" : "text-ink")}>
        {siteConfig.name}
      </span>
    </Link>
  );
}
