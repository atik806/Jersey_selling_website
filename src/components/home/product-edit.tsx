"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function ProductEdit({ edits }: { edits: { label: string; href: string; content: ReactNode }[] }) {
  const [selected, setSelected] = useState(0);
  const panelId = useId();
  const edit = edits[selected];

  return (
    <section className="container-page pb-14 sm:pb-20" aria-labelledby="edit-heading">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="text-muted mb-3 text-[10px] font-semibold tracking-[0.17em] uppercase">The kit rotation</p>
          <h2 id="edit-heading" className="font-display text-3xl font-extrabold sm:text-[42px]">
            Your next favourite.
          </h2>
        </div>
        <Link
          href={edit.href}
          className="border-line-strong hover:border-ink inline-flex min-h-11 items-center gap-3 border-b text-xs font-semibold"
        >
          Explore {edit.label.toLowerCase()} <ArrowUpRight className="size-4" aria-hidden />
        </Link>
      </div>
      <div className="mb-7 flex flex-wrap gap-2" role="group" aria-label="Featured collections">
        {edits.map((item, index) => (
          <button
            key={item.label}
            type="button"
            aria-pressed={selected === index}
            aria-controls={panelId}
            onClick={() => setSelected(index)}
            className={cn(
              "min-h-11 border px-5 text-xs font-semibold transition-colors",
              selected === index
                ? "border-action bg-action text-on-action"
                : "border-line-strong bg-canvas text-muted hover:border-ink hover:text-ink",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div id={panelId} role="region" aria-label={edit.label}>
        {edit.content}
      </div>
      <p className="sr-only" role="status">
        Showing {edit.label.toLowerCase()}.
      </p>
    </section>
  );
}
