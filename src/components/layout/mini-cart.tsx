"use client";

import { ShoppingBag } from "lucide-react";
import { cartTotals } from "@/lib/cart";
import { findProduct } from "@/lib/data/catalog";
import { formatPrice } from "@/lib/money";
import { cartStore, useStore } from "@/lib/store/stores";
import { useUI } from "@/components/layout/ui-provider";
import { CartLineItem } from "@/components/cart/cart-line-item";
import { FreeDeliveryProgress } from "@/components/cart/free-delivery-progress";
import { ButtonLink } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";

export function MiniCart() {
  const { cartOpen, setCartOpen } = useUI();
  const lines = useStore(cartStore);
  const totals = cartTotals(lines, findProduct);
  const close = () => setCartOpen(false);

  return (
    <Sheet
      open={cartOpen}
      onOpenChange={setCartOpen}
      title={`Your bag${totals.itemCount ? ` (${totals.itemCount})` : ""}`}
      footer={
        lines.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="font-semibold">Subtotal</span>
              <span className="text-lg font-semibold tabular-nums">{formatPrice(totals.subtotal)}</span>
            </div>
            <p className="text-muted text-sm">Delivery and promo codes are calculated at checkout.</p>
            <div className="grid grid-cols-2 gap-2">
              <ButtonLink href="/cart" variant="secondary" onClick={close}>
                View bag
              </ButtonLink>
              <ButtonLink href="/checkout" onClick={close}>
                Checkout
              </ButtonLink>
            </div>
          </div>
        )
      }
    >
      {lines.length === 0 ? (
        <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
          <span className="bg-surface grid size-16 place-items-center rounded-full">
            <ShoppingBag className="size-7" aria-hidden />
          </span>
          <div>
            <p className="font-display text-xl font-bold">Your bag is empty</p>
            <p className="text-muted mt-1">Find a jersey for your next game.</p>
          </div>
          <ButtonLink href="/shop" onClick={close}>
            Shop jerseys
          </ButtonLink>
        </div>
      ) : (
        <div className="px-5 pt-4">
          <FreeDeliveryProgress subtotal={totals.subtotal} />
          <ul className="divide-line divide-y">
            {lines.map((line) => (
              <CartLineItem key={line.key} line={line} lines={lines} compact onNavigate={close} />
            ))}
          </ul>
        </div>
      )}
    </Sheet>
  );
}
