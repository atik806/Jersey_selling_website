"use client";

import { findProduct } from "@/lib/data/catalog";
import { recentStore, useHydrated, useStore } from "@/lib/store/stores";
import type { Product } from "@/lib/types";
import { SectionHeader } from "@/components/home/section-header";
import { ProductCard } from "@/components/product/product-card";
import { Carousel } from "@/components/ui/carousel";

export function RecentlyViewed({ excludeId }: { excludeId?: string }) {
  const hydrated = useHydrated();
  const ids = useStore(recentStore);
  if (!hydrated) return null;
  const products = ids
    .filter((id) => id !== excludeId)
    .map(findProduct)
    .filter((product): product is Product => Boolean(product))
    .slice(0, 8);
  if (products.length === 0) return null;
  return (
    <section className="py-12" aria-labelledby="recent-heading">
      <SectionHeader id="recent-heading" title="Recently viewed" />
      <Carousel label="Recently viewed">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </Carousel>
    </section>
  );
}
