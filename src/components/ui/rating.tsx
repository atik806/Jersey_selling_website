import { cn } from "@/lib/cn";

const STAR = "M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.6 7.7l5.8-.8L10 1.6z";

function StarRow({ className }: { className: string }) {
  return (
    <span className="flex shrink-0">
      {[0, 1, 2, 3, 4].map((index) => (
        <svg key={index} viewBox="0 0 20 20" className={cn("shrink-0", className)} aria-hidden="true">
          <path d={STAR} fill="currentColor" />
        </svg>
      ))}
    </span>
  );
}

/** Five stars; a filled row is clipped over a grey row to show partial ratings. */
export function Stars({ rating, size = "sm", className }: { rating: number; size?: "xs" | "sm" | "md"; className?: string }) {
  const sizes = { xs: "size-3.5", sm: "size-4", md: "size-5" };
  const percent = Math.max(0, Math.min(100, (rating / 5) * 100));
  return (
    <span className={cn("relative inline-flex", className)} role="img" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
      <span className="text-line-strong">
        <StarRow className={sizes[size]} />
      </span>
      <span className="text-ink absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${percent}%` }}>
        <StarRow className={sizes[size]} />
      </span>
    </span>
  );
}

export function RatingSummary({ rating, count, className }: { rating: number; count: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-sm", className)}>
      <Stars rating={rating} size="xs" />
      <span className="font-medium tabular-nums">{rating.toFixed(1)}</span>
      <span className="text-muted">({count})</span>
    </span>
  );
}
