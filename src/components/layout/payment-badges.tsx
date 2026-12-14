import { cn } from "@/lib/cn";

const BADGES = [
  { label: "Cash on delivery", short: "COD", className: "bg-white text-solid" },
  { label: "bKash", short: "bKash", className: "bg-[#e2136e] text-white" },
  { label: "Nagad", short: "Nagad", className: "bg-[#c8161d] text-white" },
  { label: "Visa", short: "VISA", className: "bg-[#1a1f71] text-white italic" },
  { label: "Mastercard", short: "Mastercard", className: "bg-white text-solid" },
];

/** Text-based payment method chips (no third-party logos are bundled). */
export function PaymentBadges({ className }: { className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-2", className)} aria-label="Accepted payment methods">
      {BADGES.map((badge) => (
        <li
          key={badge.label}
          className={cn(
            "grid h-8 min-w-12 place-items-center rounded-sm px-2.5 text-xs font-bold tracking-tight ring-1 ring-black/10",
            badge.className,
          )}
        >
          <span aria-hidden>{badge.short}</span>
          <span className="sr-only">{badge.label}</span>
        </li>
      ))}
    </ul>
  );
}
