import Link from "next/link";
import { commerceConfig } from "@/lib/config";
import { totalStock } from "@/lib/data/catalog";
import { discountPercent } from "@/lib/money";
import type { Product } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Price } from "@/components/ui/price";
import { RatingSummary } from "@/components/ui/rating";
import { ProductArt } from "@/components/product/product-art";
import { QuickAdd } from "@/components/product/quick-add";
import { WishlistButton } from "@/components/product/wishlist-button";

/**
 * Product tile. The product name link is stretched over the whole card;
 * wishlist and quick-add sit above it so they never trigger navigation.
 */
export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const stock = totalStock(product);
  const percent = discountPercent(product.price, product.compareAt);
  const lowStock = stock > 0 && stock <= commerceConfig.lowStockThreshold * 3;

  return (
    <article className="product-card group relative flex flex-col" data-priority={priority || undefined}>
      <div className="product-card-image border-line relative aspect-[4/4.6] overflow-hidden border">
        <ProductArt
          product={product}
          className="absolute inset-0"
          artClassName="p-[9%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          decorative
        />
        <ProductArt
          product={product}
          view="back"
          className="absolute inset-0 opacity-0 transition-opacity duration-300 [@media(hover:hover)]:group-hover:opacity-100"
          artClassName="p-[9%]"
          decorative
        />
        <div className="pointer-events-none absolute top-3 left-3 z-[1] flex flex-col items-start gap-1.5">
          {stock === 0 && <Badge tone="dark">Sold out</Badge>}
          {product.isNew && stock > 0 && <Badge tone="new">New</Badge>}
          {percent && <Badge tone="sale">−{percent}%</Badge>}
          {product.customizable && stock > 0 && <Badge>Customizable</Badge>}
        </div>
        <div className="absolute top-3 right-3 z-10">
          <WishlistButton productId={product.id} productName={product.name} />
        </div>
        <QuickAdd productId={product.id} />
      </div>

      <div className="flex flex-1 flex-col gap-1.5 pt-4">
        <p className="text-muted text-[10px] font-medium tracking-[0.1em] uppercase">
          {product.sport} · {product.collection}
        </p>
        <h3 className="font-sans text-[15px] leading-snug font-semibold tracking-normal">
          <Link
            href={`/product/${product.slug}`}
            className="focus-visible:after:ring-brand after:absolute after:inset-0 after:z-[2] after:content-[''] hover:underline focus-visible:outline-none focus-visible:after:rounded-lg focus-visible:after:ring-2"
          >
            {product.name}
          </Link>
        </h3>
        <RatingSummary rating={product.rating} count={product.reviewCount} />
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <Price price={product.price} compareAt={product.compareAt} />
          {lowStock && <span className="text-warning text-[13px] font-medium">Low stock</span>}
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products, className }: { products: Product[]; className?: string }) {
  return (
    <ul className={className ?? "grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4"}>
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard product={product} priority={index < 4} />
        </li>
      ))}
    </ul>
  );
}

export function ProductCardSkeleton() {
  return (
    <div aria-hidden>
      <div className="skeleton aspect-[4/5] rounded-lg" />
      <div className="skeleton mt-3 h-3.5 w-1/2 rounded-sm" />
      <div className="skeleton mt-2 h-4 w-4/5 rounded-sm" />
      <div className="skeleton mt-2 h-4 w-1/3 rounded-sm" />
    </div>
  );
}
