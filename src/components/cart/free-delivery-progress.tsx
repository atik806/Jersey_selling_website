import { Truck } from "lucide-react";
import { commerceConfig } from "@/lib/config";
import { formatPrice } from "@/lib/money";

export function FreeDeliveryProgress({ subtotal }: { subtotal: number }) {
  const goal = commerceConfig.delivery.freeOver;
  const remaining = Math.max(0, goal - subtotal);
  const percent = Math.min(100, Math.round((subtotal / goal) * 100));
  return (
    <div className="bg-surface rounded-md p-4">
      <p className="flex items-center gap-2 text-sm">
        <Truck className="size-4.5 shrink-0" aria-hidden />
        {remaining > 0 ? (
          <span>
            Add <strong className="font-semibold">{formatPrice(remaining)}</strong> more for free delivery
          </span>
        ) : (
          <span className="text-success font-semibold">You&apos;ve unlocked free delivery</span>
        )}
      </p>
      <div
        className="bg-line mt-3 h-1.5 overflow-hidden rounded-full"
        role="progressbar"
        aria-label="Progress to free delivery"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div className="bg-brand h-full rounded-full transition-[width] duration-500" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
