import { commerceConfig } from "@/lib/config";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/money";
import type { Customization } from "@/lib/types";

const STYLE_LABEL = { block: "Block", classic: "Classic", modern: "Modern" } as const;

export function CustomizationSummary({
  customization,
  className,
  showPrice = true,
}: {
  customization?: Customization;
  className?: string;
  showPrice?: boolean;
}) {
  if (!customization?.name && !customization?.number) return null;
  return (
    <p
      className={cn(
        "bg-brand-soft text-brand-dark inline-flex flex-wrap items-center gap-x-1.5 rounded-sm px-2 py-1 text-[13px]",
        className,
      )}
    >
      <span className="font-semibold">Custom:</span>
      {customization.name && <span>{customization.name}</span>}
      {customization.number && <span>#{customization.number}</span>}
      <span aria-hidden>·</span>
      <span>{STYLE_LABEL[customization.style ?? "block"]} lettering</span>
      {showPrice && <span className="text-brand-dark/80">(+{formatPrice(commerceConfig.customization.price)})</span>}
    </p>
  );
}
