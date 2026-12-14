"use client";

import { Heart } from "lucide-react";
import { findProduct } from "@/lib/data/catalog";
import { useHydrated, useStore, wishlistStore } from "@/lib/store/stores";
import type { Product } from "@/lib/types";
import { ProductGrid } from "@/components/product/product-card";
import { ButtonLink } from "@/components/ui/button";

export function WishlistView() {
  const hydrated = useHydrated();
  const ids = useStore(wishlistStore);
  if (!hydrated) return <div className="skeleton h-80 rounded-lg" aria-busy="true" aria-label="Loading wishlist" />;
  const products = ids.map(findProduct).filter((product): product is Product => Boolean(product));
  if (products.length === 0) {
    return (
      <div className="bg-surface flex flex-col items-center rounded-xl px-6 py-16 text-center">
        <span className="bg-canvas grid size-16 place-items-center rounded-full">
          <Heart className="size-7" aria-hidden />
        </span>
        <h2 className="font-display mt-5 text-2xl font-bold">Your wishlist is empty</h2>
        <p className="text-muted mt-2 max-w-sm">Tap the heart on any jersey to save it for later.</p>
        <ButtonLink href="/shop" className="mt-6">
          Browse jerseys
        </ButtonLink>
      </div>
    );
  }
  return (
    <>
      <p className="text-muted mb-6">
        {products.length} saved {products.length === 1 ? "jersey" : "jerseys"}
      </p>
      <ProductGrid products={products} />
    </>
  );
}
