import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Native <details> accordion: keyboard accessible and works without JavaScript. */
export function AccordionItem({
  title,
  children,
  defaultOpen,
  className,
}: {
  title: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
}) {
  return (
    <details className={cn("group border-line border-b", className)} open={defaultOpen}>
      <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-4 text-left text-[15px] font-semibold">
        {title}
        <svg
          viewBox="0 0 20 20"
          className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-45"
          fill="none"
          aria-hidden="true"
        >
          <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </summary>
      <div className="text-ink-soft pb-5 text-[15px] leading-relaxed">{children}</div>
    </details>
  );
}
