import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "neutral" | "new" | "sale" | "brand" | "warning" | "success" | "dark";

const TONES: Record<BadgeTone, string> = {
  neutral: "bg-canvas text-ink ring-1 ring-line",
  new: "bg-volt text-solid",
  sale: "bg-sale-solid text-white",
  brand: "bg-brand-solid text-white",
  warning: "bg-warning-soft text-warning",
  success: "bg-success-soft text-success",
  dark: "bg-solid text-white",
};

export function Badge({ tone = "neutral", children, className }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs leading-none font-semibold", TONES[tone], className)}>
      {children}
    </span>
  );
}
