import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeader({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "View all",
  id,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  id?: string;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3 sm:mb-8">
      <div className="max-w-2xl">
        {eyebrow && <p className="text-muted mb-3 text-[10px] font-semibold tracking-[0.17em] uppercase">{eyebrow}</p>}
        <h2 id={id} className="font-display text-3xl font-extrabold tracking-tight sm:text-[42px]">
          {title}
        </h2>
        {description && <p className="text-muted mt-2 text-[17px]">{description}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="border-line-strong hover:border-ink inline-flex min-h-11 items-center gap-3 border-b text-xs font-semibold underline-offset-4"
        >
          {linkLabel} <ArrowRight className="size-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}
