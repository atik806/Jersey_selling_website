import { JerseyRender, type JerseyView } from "@/components/product/jersey-render";
import { cn } from "@/lib/cn";
import type { Customization, Product } from "@/lib/types";

/** A product "photo": the jersey render on its studio backdrop. */
export function ProductArt({
  product,
  view = "front",
  customization,
  ghost,
  className,
  artClassName,
  decorative,
}: {
  product: Product;
  view?: JerseyView;
  customization?: Customization;
  ghost?: boolean;
  className?: string;
  artClassName?: string;
  /** Hide from assistive tech when a nearby label already names the product. */
  decorative?: boolean;
}) {
  const label = `${product.name}, ${view === "back" ? "back" : view === "detail" ? "collar and crest detail" : "front"} view`;
  return (
    <div
      className={cn("isolate grid place-items-center overflow-hidden", className)}
      style={{ background: `radial-gradient(120% 90% at 50% 20%, #ffffff99 0%, transparent 60%), ${product.design.backdrop}` }}
      aria-hidden={decorative || undefined}
    >
      <JerseyRender
        design={product.design}
        sport={product.sport}
        view={view}
        customization={customization}
        ghost={ghost}
        wordmark={product.name.split(/[\s']/)[0]}
        crestLabel={product.brand === "Heritage Club" ? "HC" : "KL"}
        title={label}
        className={cn("h-full w-full", artClassName)}
      />
    </div>
  );
}
