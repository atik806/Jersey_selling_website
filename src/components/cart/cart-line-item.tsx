"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { hasCustomization, maxQuantityFor, setLineQuantity, unitPrice } from "@/lib/cart";
import { commerceConfig } from "@/lib/config";
import { findProduct } from "@/lib/data/catalog";
import { formatPrice } from "@/lib/money";
import { cartStore, savedForLaterStore } from "@/lib/store/stores";
import type { CartLine } from "@/lib/types";
import { ProductArt } from "@/components/product/product-art";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { useToast } from "@/components/ui/toast";
import { CustomizationSummary } from "@/components/product/customization-summary";

export function CartLineItem({
  line,
  lines,
  compact,
  onNavigate,
  allowSaveForLater,
}: {
  line: CartLine;
  lines: CartLine[];
  compact?: boolean;
  onNavigate?: () => void;
  allowSaveForLater?: boolean;
}) {
  const toast = useToast();
  const product = findProduct(line.productId);
  if (!product) return null;
  const customized = hasCustomization(line.customization);
  const price = unitPrice(product, line.customization);
  const max = maxQuantityFor(lines, product, line.size, line.key);
  const lowStock = (product.stock[line.size] ?? 0) <= commerceConfig.lowStockThreshold;

  function remove() {
    const before = cartStore.get();
    cartStore.set(before.filter((item) => item.key !== line.key));
    toast({
      message: `Removed ${product?.name}.`,
      action: { label: "Undo", onClick: () => cartStore.set(before) },
    });
  }

  function saveForLater() {
    cartStore.set((current) => current.filter((item) => item.key !== line.key));
    savedForLaterStore.set((current) => [line, ...current.filter((item) => item.key !== line.key)]);
    toast({ message: "Saved for later." });
  }

  return (
    <li className="flex gap-4 py-5">
      <Link href={`/product/${product.slug}`} onClick={onNavigate} className="shrink-0 overflow-hidden rounded-md">
        <ProductArt
          product={product}
          view={customized ? "back" : "front"}
          customization={line.customization}
          className={compact ? "size-24" : "size-28 sm:size-36"}
          artClassName="p-1.5"
          decorative
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link href={`/product/${product.slug}`} onClick={onNavigate} className="leading-snug font-semibold hover:underline">
              {product.name}
            </Link>
            <p className="text-muted mt-0.5 text-sm">
              {product.color.name} · Size {line.size}
            </p>
            {customized && <CustomizationSummary customization={line.customization} className="mt-1" />}
          </div>
          <p className="shrink-0 font-semibold tabular-nums">{formatPrice(price * line.quantity)}</p>
        </div>
        {line.quantity > 1 && <p className="text-muted text-sm tabular-nums">{formatPrice(price)} each</p>}
        {lowStock && <p className="text-warning mt-1 text-sm font-medium">Only {product.stock[line.size]} left in this size</p>}
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-3">
          <QuantityStepper
            size="sm"
            value={line.quantity}
            max={Math.max(line.quantity, max)}
            onChange={(quantity) => cartStore.set((current) => setLineQuantity(current, line.key, quantity, product))}
            label={`Quantity of ${product.name}`}
          />
          <button type="button" onClick={remove} className="text-muted hover:text-ink inline-flex min-h-10 items-center gap-1.5 text-sm">
            <Trash2 className="size-4" aria-hidden /> Remove
          </button>
          {allowSaveForLater && (
            <button
              type="button"
              onClick={saveForLater}
              className="text-muted hover:text-ink min-h-10 text-sm underline-offset-4 hover:underline"
            >
              Save for later
            </button>
          )}
        </div>
      </div>
    </li>
  );
}
