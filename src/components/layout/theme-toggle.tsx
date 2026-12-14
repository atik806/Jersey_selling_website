"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/cn";
import { useTheme } from "@/components/layout/theme-provider";

export function ThemeToggle({ className, showLabel = false }: { className?: string; showLabel?: boolean }) {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === "dark" ? "light" : "dark";
  const Icon = theme === "dark" ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        "hover:bg-surface inline-flex h-11 items-center justify-center gap-2 rounded-full px-3 font-medium transition-colors",
        !showLabel && "w-11 px-0",
        className,
      )}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
    >
      <Icon className="size-5" aria-hidden />
      {showLabel && <span className="text-[15px] capitalize">{theme} mode</span>}
    </button>
  );
}
