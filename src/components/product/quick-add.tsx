"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";
import { findProduct } from "@/lib/data/catalog";
import type { Size } from "@/lib/types";
import { useUI } from "@/components/layout/ui-provider";

/**
 * Size chips that slide up over the product image. Visible on hover/focus
 * for mouse users; touch users open them with the "+" button.
 */
export function QuickAdd({ productId }: { productId: string }) {
  const { addToCart } = useUI();
  const [open, setOpen] = useState(false);
  const product = findProduct(productId);
  if (!product) return null;
  const sizes = Object.entries(product.stock) as [Size, number][];
  if (sizes.every(([, count]) => count === 0)) return null;

  return (
    <div className="pointer-events-none absolute inset-x-2 bottom-2 z-10 flex flex-col items-end gap-2">
      <div
        className={cn(
          "shadow-card bg-canvas/95 w-full rounded-md p-2.5 backdrop-blur transition-all duration-200",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-2 opacity-0 [@media(hover:hover)]:group-focus-within:pointer-events-auto [@media(hover:hover)]:group-focus-within:translate-y-0 [@media(hover:hover)]:group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:pointer-events-auto [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100",
        )}
      >
        <p className="mb-2 text-center text-[13px] font-semibold">Quick add — choose a size</p>
        <ul className="flex flex-wrap justify-center gap-1.5">
          {sizes.map(([size, count]) => (
            <li key={size}>
              <button
                type="button"
                disabled={count === 0}
                onClick={() => {
                  if (addToCart(product, size, 1, undefined, { openCart: false })) setOpen(false);
                }}
                aria-label={count === 0 ? `Size ${size}, sold out` : `Add size ${size} to bag`}
                className="border-line-strong bg-canvas hover:border-ink hover:bg-solid disabled:border-line disabled:text-subtle disabled:hover:bg-canvas h-9 min-w-11 rounded-sm border px-2 text-sm font-medium transition-colors hover:text-white disabled:cursor-not-allowed disabled:line-through"
              >
                {size}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? "Close quick add" : `Quick add ${product.name}`}
        className={cn(
          "shadow-card bg-canvas pointer-events-auto grid size-10 place-items-center rounded-full transition-transform [@media(hover:hover)]:hidden",
          open && "rotate-45",
        )}
      >
        <Plus className="size-5" aria-hidden />
      </button>
    </div>
  );
}
