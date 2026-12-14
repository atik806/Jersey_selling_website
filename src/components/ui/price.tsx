import { cn } from "@/lib/cn";
import { discountPercent, formatPrice } from "@/lib/money";

export function Price({
  price,
  compareAt,
  size = "md",
  showDiscount,
  className,
}: {
  price: number;
  compareAt?: number;
  size?: "sm" | "md" | "lg";
  showDiscount?: boolean;
  className?: string;
}) {
  const percent = discountPercent(price, compareAt);
  const sizes = { sm: "text-sm", md: "text-base", lg: "text-2xl" };
  return (
    <span className={cn("inline-flex flex-wrap items-baseline gap-x-2 gap-y-0.5", className)}>
      <span className={cn("font-semibold tabular-nums", sizes[size], percent !== null && "text-sale")}>
        {percent !== null && <span className="sr-only">Sale price </span>}
        {formatPrice(price)}
      </span>
      {percent !== null && compareAt && (
        <>
          <span className={cn("text-muted tabular-nums line-through", size === "lg" ? "text-base" : "text-sm")}>
            <span className="sr-only">Original price </span>
            {formatPrice(compareAt)}
          </span>
          {showDiscount && <span className="text-sale text-sm font-semibold">−{percent}%</span>}
        </>
      )}
    </span>
  );
}
