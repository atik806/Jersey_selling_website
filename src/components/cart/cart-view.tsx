"use client";

import Link from "next/link";
import { Lock, ShoppingBag } from "lucide-react";
import { cartTotals } from "@/lib/cart";
import { findProduct } from "@/lib/data/catalog";
import { PRODUCTS } from "@/lib/data/products";
import { cartStore, promoStore, savedForLaterStore, useHydrated, useStore } from "@/lib/store/stores";
import { useUI } from "@/components/layout/ui-provider";
import { CartLineItem } from "@/components/cart/cart-line-item";
import { FreeDeliveryProgress } from "@/components/cart/free-delivery-progress";
import { PromoCodeField, SummaryLines } from "@/components/cart/order-summary";
import { PaymentBadges } from "@/components/layout/payment-badges";
import { ProductArt } from "@/components/product/product-art";
import { ProductCard } from "@/components/product/product-card";
import { ButtonLink } from "@/components/ui/button";
import { Carousel } from "@/components/ui/carousel";
import { formatPrice } from "@/lib/money";

const RECOMMENDED = PRODUCTS.filter((product) => product.bestSeller && product.audience !== "Kids").slice(0, 8);

export function CartView() {
  const hydrated = useHydrated();
  const lines = useStore(cartStore);
  const saved = useStore(savedForLaterStore);
  const promo = useStore(promoStore);
  const { addToCart } = useUI();
  const totals = cartTotals(lines, findProduct, { promo: promo ?? undefined });

  if (!hydrated) {
    return (
      <div className="grid gap-10 lg:grid-cols-[1fr_400px]" aria-busy="true" aria-label="Loading your bag">
        <div className="space-y-4">
          {[0, 1].map((index) => (
            <div key={index} className="skeleton h-36 rounded-md" />
          ))}
        </div>
        <div className="skeleton h-72 rounded-lg" />
      </div>
    );
  }

  return (
    <>
      {lines.length === 0 ? (
        <div className="bg-surface flex flex-col items-center rounded-xl px-6 py-16 text-center">
          <span className="bg-canvas grid size-16 place-items-center rounded-full">
            <ShoppingBag className="size-7" aria-hidden />
          </span>
          <h2 className="font-display mt-5 text-2xl font-bold">Your bag is empty</h2>
          <p className="text-muted mt-2 max-w-sm">Nothing here yet. Start with our best sellers or design your own jersey.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <ButtonLink href="/shop">Shop jerseys</ButtonLink>
            <ButtonLink href="/shop?custom=1" variant="secondary">
              Customize a jersey
            </ButtonLink>
          </div>
        </div>
      ) : (
        <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-14">
          <div>
            <FreeDeliveryProgress subtotal={totals.subtotal} />
            <ul className="divide-line border-line divide-y border-b">
              {lines.map((line) => (
                <CartLineItem key={line.key} line={line} lines={lines} allowSaveForLater />
              ))}
            </ul>
          </div>

          <aside aria-labelledby="summary-heading" className="lg:sticky lg:top-24 lg:self-start">
            <div className="border-line rounded-lg border p-6">
              <h2 id="summary-heading" className="font-display mb-5 text-xl font-bold">
                Order summary
              </h2>
              <SummaryLines totals={totals} deliveryNote="Inside Dhaka estimate — confirmed at checkout" />
              <div className="mt-5">
                <PromoCodeField subtotal={totals.subtotal} />
              </div>
              <ButtonLink href="/checkout" size="lg" block className="mt-6">
                <Lock className="size-4" aria-hidden /> Checkout · {formatPrice(totals.total)}
              </ButtonLink>
              <PaymentBadges className="mt-5 justify-center" />
            </div>
            <p className="text-muted mt-4 text-center text-sm">
              Need help?{" "}
              <Link href="/contact" className="underline underline-offset-4">
                Contact us
              </Link>{" "}
              or read our{" "}
              <Link href="/returns" className="underline underline-offset-4">
                returns policy
              </Link>
              .
            </p>
          </aside>
        </div>
      )}

      {saved.length > 0 && (
        <section className="mt-14" aria-labelledby="saved-heading">
          <h2 id="saved-heading" className="font-display mb-4 text-2xl font-bold">
            Saved for later ({saved.length})
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((line) => {
              const product = findProduct(line.productId);
              if (!product) return null;
              return (
                <li key={line.key} className="border-line flex items-center gap-4 rounded-md border p-3">
                  <ProductArt product={product} className="size-20 shrink-0 rounded-sm" artClassName="p-1" decorative />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{product.name}</p>
                    <p className="text-muted text-sm">Size {line.size}</p>
                    <div className="mt-1 flex gap-3 text-sm">
                      <button
                        type="button"
                        className="font-semibold underline underline-offset-4"
                        onClick={() => {
                          // Goes through the normal add path so it merges with an identical line and respects stock.
                          if (addToCart(product, line.size, line.quantity, line.customization, { openCart: false })) {
                            savedForLaterStore.set((current) => current.filter((item) => item.key !== line.key));
                          }
                        }}
                      >
                        Move to bag
                      </button>
                      <button
                        type="button"
                        className="text-muted hover:text-ink"
                        onClick={() => savedForLaterStore.set((current) => current.filter((item) => item.key !== line.key))}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="mt-16" aria-labelledby="rec-heading">
        <h2 id="rec-heading" className="font-display mb-6 text-2xl font-bold sm:text-3xl">
          {lines.length ? "You might also like" : "Popular right now"}
        </h2>
        <Carousel label="Recommended jerseys">
          {RECOMMENDED.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Carousel>
      </section>
    </>
  );
}
