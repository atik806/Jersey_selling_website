"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

/**
 * Native scroll-snap carousel: swipe on touch, arrow buttons on desktop,
 * and items stay reachable with Tab because nothing is hidden.
 */
export function Carousel({
  label,
  children,
  itemClassName = "w-[68%] sm:w-[42%] md:w-[31%] xl:w-[23.5%]",
  className,
}: {
  label: string;
  children: ReactNode[];
  itemClassName?: string;
  className?: string;
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update]);

  function scrollBy(direction: 1 | -1) {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <div className={cn("relative", className)} role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={track}
        onScroll={update}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 scrollbar-none gap-3 overflow-x-auto px-4 pb-2 sm:gap-5 md:-mx-6 md:scroll-px-6 md:px-6 xl:-mx-0 xl:scroll-px-0 xl:px-0"
      >
        {children.map((child, index) => (
          <li
            key={index}
            className={cn("shrink-0 snap-start", itemClassName)}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${children.length}`}
          >
            {child}
          </li>
        ))}
      </ul>
      <div className="pointer-events-none absolute inset-x-0 top-[38%] hidden -translate-y-1/2 justify-between md:flex">
        <ArrowButton direction={-1} disabled={edges.start} onClick={() => scrollBy(-1)} />
        <ArrowButton direction={1} disabled={edges.end} onClick={() => scrollBy(1)} />
      </div>
    </div>
  );
}

function ArrowButton({ direction, disabled, onClick }: { direction: 1 | -1; disabled: boolean; onClick: () => void }) {
  const Icon = direction === 1 ? ChevronRight : ChevronLeft;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === 1 ? "Next items" : "Previous items"}
      className={cn(
        "shadow-pop bg-canvas hover:bg-surface pointer-events-auto grid size-12 place-items-center rounded-full transition-opacity disabled:pointer-events-none disabled:opacity-0",
        direction === 1 ? "-mr-3" : "-ml-3",
      )}
    >
      <Icon className="size-5" aria-hidden />
    </button>
  );
}
