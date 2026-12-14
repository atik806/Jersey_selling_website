import { Banknote, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { commerceConfig } from "@/lib/config";
import { formatPrice } from "@/lib/money";

const ITEMS = [
  {
    icon: Truck,
    title: "Delivery across Bangladesh",
    text: `Free over ${formatPrice(commerceConfig.delivery.freeOver)}. Dhaka in ${commerceConfig.delivery.estimate.insideDhaka}.`,
  },
  { icon: Banknote, title: "Cash on delivery", text: "Pay when your jersey arrives, or use bKash, Nagad or card." },
  { icon: RotateCcw, title: `${commerceConfig.returnWindowDays}-day easy returns`, text: "Free size exchanges on non-customized items." },
  {
    icon: ShieldCheck,
    title: "Make it personal",
    text: `Your name. Your number. Printed in ${commerceConfig.customization.productionDays} days.`,
  },
];

export function TrustStrip({ className }: { className?: string }) {
  return (
    <section className={className} aria-label="Why shop with us">
      <ul className="container-page grid grid-cols-2 gap-x-3 gap-y-5 py-6 sm:gap-6 lg:grid-cols-4">
        {ITEMS.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-3">
            <span className="grid size-9 shrink-0 place-items-center">
              <Icon className="size-5" strokeWidth={1.5} aria-hidden />
            </span>
            <div>
              <p className="text-xs font-semibold">{title}</p>
              <p className="text-muted mt-1 max-w-[230px] text-[11px] leading-relaxed">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
