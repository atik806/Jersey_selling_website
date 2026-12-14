"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Banknote, Ruler, Truck } from "lucide-react";
import { cn } from "@/lib/cn";
import { commerceConfig } from "@/lib/config";
import { formatPrice } from "@/lib/money";
import { chartFor } from "@/lib/size-guide";
import { rememberViewed, useHydrated } from "@/lib/store/stores";
import type { Customization, Product, Size } from "@/lib/types";
import { useUI } from "@/components/layout/ui-provider";
import { Customizer, validateCustomization } from "@/components/product/customizer";
import { CustomizationReview } from "@/components/product/customization-review";
import { ProductGallery, type GalleryView } from "@/components/product/product-gallery";
import { HowToMeasure, SizeGuideTable } from "@/components/product/size-guide";
import { WishlistButton } from "@/components/product/wishlist-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Price } from "@/components/ui/price";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { Stars } from "@/components/ui/rating";
import { Sheet } from "@/components/ui/sheet";

type Props = {
  product: Product;
  /** Kids/adult version of the same design, if any. */
  sibling?: { slug: string; label: string };
  /** Server-rendered accordions shown under the buy box. */
  details: ReactNode;
};

export function ProductExperience({ product, sibling, details }: Props) {
  const router = useRouter();
  const { addToCart } = useUI();
  const [size, setSize] = useState<Size | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [customizing, setCustomizing] = useState(false);
  const [customization, setCustomization] = useState<Customization>({ style: "block" });
  const [view, setView] = useState<GalleryView>("front");
  const [reviewOpen, setReviewOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [buyNow, setBuyNow] = useState(false);
  const sizeGroupRef = useRef<HTMLFieldSetElement>(null);
  const addButtonRef = useRef<HTMLDivElement>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const sizes = Object.entries(product.stock) as [Size, number][];
  const stock = size ? (product.stock[size] ?? 0) : 0;
  const maxQuantity = Math.max(1, Math.min(stock || 1, commerceConfig.maxQuantityPerLine));
  const errors = customizing ? validateCustomization(customization) : {};
  const hasLettering = Boolean(customization.name?.trim() || customization.number?.trim());
  const activeCustomization = customizing && hasLettering ? customization : undefined;
  const unitPrice = product.price + (activeCustomization ? commerceConfig.customization.price : 0);
  const soldOut = sizes.every(([, count]) => count === 0);

  useEffect(() => {
    rememberViewed(product.id);
  }, [product.id]);

  // Mobile sticky bar appears once the main add-to-bag button scrolls out of view.
  useEffect(() => {
    const target = addButtonRef.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  function selectSize(next: Size) {
    setSize(next);
    setSizeError(false);
    setQuantity((current) => Math.min(current, Math.max(1, product.stock[next] ?? 1)));
  }

  // Lettering is printed on the back, so reveal it as soon as the shopper starts personalising.
  const showLettering = () => setView("back");

  function updateCustomization(next: Customization) {
    setCustomization(next);
    showLettering();
  }

  function requireSize(): boolean {
    if (size) return true;
    setSizeError(true);
    sizeGroupRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    sizeGroupRef.current?.querySelector<HTMLInputElement>("input:not(:disabled)")?.focus({ preventScroll: true });
    return false;
  }

  function startAdd(goToCheckout: boolean) {
    if (!requireSize()) return;
    if (customizing && (errors.name || errors.number)) return;
    setBuyNow(goToCheckout);
    if (activeCustomization) {
      setReviewOpen(true);
      return;
    }
    commit(goToCheckout);
  }

  function commit(goToCheckout = buyNow) {
    if (!size) return;
    const added = addToCart(product, size, quantity, activeCustomization, { openCart: !goToCheckout });
    setReviewOpen(false);
    if (added && goToCheckout) router.push("/checkout");
  }

  const stockMessage = !size
    ? null
    : stock === 0
      ? { tone: "text-error", text: "Sold out in this size" }
      : stock <= commerceConfig.lowStockThreshold
        ? { tone: "text-warning", text: `Only ${stock} left — order soon` }
        : { tone: "text-success", text: "In stock, ready to ship" };

  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(380px,1fr)] lg:gap-12 xl:gap-16">
        <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <ProductGallery
            product={product}
            view={view}
            onViewChange={setView}
            customization={customizing ? customization : undefined}
            customizing={customizing}
          />
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {product.isNew && <Badge tone="new">New</Badge>}
            {product.bestSeller && <Badge tone="dark">Best seller</Badge>}
            {product.customizable && <Badge>Customizable</Badge>}
          </div>
          <p className="text-muted mt-3 text-sm font-medium">
            {product.brand} · {product.sport} · {product.season}
          </p>
          <h1 className="font-display mt-1 text-3xl font-extrabold sm:text-4xl">{product.name}</h1>
          <a href="#reviews" className="mt-2 inline-flex items-center gap-2 text-sm hover:underline">
            <Stars rating={product.rating} />
            <span className="font-medium">{product.rating.toFixed(1)}</span>
            <span className="text-muted">({product.reviewCount} reviews)</span>
          </a>
          <div className="mt-4">
            <Price
              price={unitPrice}
              compareAt={product.compareAt ? product.compareAt + (unitPrice - product.price) : undefined}
              size="lg"
              showDiscount
            />
            {activeCustomization && (
              <p className="text-muted mt-1 text-sm">Includes {formatPrice(commerceConfig.customization.price)} personalisation</p>
            )}
          </div>
          <p className="text-ink-soft mt-4 text-[16px] leading-relaxed">{product.description}</p>

          {/* Colour */}
          <div className="mt-6">
            <p className="text-sm">
              <span className="font-semibold">Colour:</span> {product.color.name}
            </p>
            <div className="mt-2 flex items-center gap-3">
              <span
                className="size-10 rounded-full shadow-[0_0_0_2px_var(--color-canvas),0_0_0_4px_var(--color-ink)] ring-1 ring-black/10 ring-inset"
                style={{ background: product.color.hex }}
                aria-hidden
              />
              {sibling && (
                <Link href={`/product/${sibling.slug}`} className="text-sm font-medium underline underline-offset-4 hover:no-underline">
                  {sibling.label}
                </Link>
              )}
            </div>
          </div>

          {/* Size */}
          <fieldset ref={sizeGroupRef} className="mt-6" aria-describedby={sizeError ? "size-error" : undefined}>
            <div className="mb-2 flex items-center justify-between">
              <legend className="text-sm">
                <span className="font-semibold">Size:</span> {size ?? <span className="text-muted">Select a size</span>}
              </legend>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium underline underline-offset-4 hover:no-underline"
              >
                <Ruler className="size-4" aria-hidden /> Size guide
              </button>
            </div>
            <div
              className={cn(
                "grid grid-cols-3 gap-2 sm:grid-cols-6",
                sizes.length === 4 && "grid-cols-4 sm:grid-cols-4",
                sizeError && "outline-error rounded-md outline-2 outline-offset-4",
              )}
            >
              {sizes.map(([value, count]) => (
                <label
                  key={value}
                  className={cn(
                    "has-[:focus-visible]:outline-brand relative flex h-12 cursor-pointer items-center justify-center rounded-md border text-[15px] font-semibold transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2",
                    count === 0 && "border-line bg-surface text-subtle cursor-not-allowed line-through",
                    count > 0 && size === value && "border-ink bg-solid text-white",
                    count > 0 && size !== value && "border-line-strong hover:border-ink",
                  )}
                >
                  <input
                    type="radio"
                    name="size"
                    value={value}
                    checked={size === value}
                    disabled={count === 0}
                    onChange={() => selectSize(value)}
                    className="sr-only"
                  />
                  {value}
                  {count > 0 && count <= commerceConfig.lowStockThreshold && (
                    <span
                      className={cn(
                        "absolute -top-1.5 -right-1.5 size-3 rounded-full ring-2 ring-white",
                        size === value ? "bg-volt" : "bg-warning",
                      )}
                      aria-hidden
                    />
                  )}
                  <span className="sr-only">
                    {count === 0 ? " (sold out)" : count <= commerceConfig.lowStockThreshold ? ` (only ${count} left)` : ""}
                  </span>
                </label>
              ))}
            </div>
            {sizeError && (
              <p id="size-error" className="text-error mt-2 text-sm font-medium" role="alert">
                Please choose a size.
              </p>
            )}
            {stockMessage && <p className={cn("mt-2 text-sm font-medium", stockMessage.tone)}>{stockMessage.text}</p>}
          </fieldset>

          {/* Customization */}
          {product.customizable && (
            <div className="mt-6">
              <Customizer
                enabled={customizing}
                onEnabledChange={(enabled) => {
                  setCustomizing(enabled);
                  setView(enabled ? "back" : "front");
                }}
                value={customization}
                onChange={updateCustomization}
                errors={errors}
                onFocusField={showLettering}
              />
            </div>
          )}

          {/* Add to bag */}
          <div ref={addButtonRef} className="mt-6 flex flex-wrap items-center gap-3">
            <QuantityStepper value={quantity} max={maxQuantity} onChange={setQuantity} />
            <Button
              size="lg"
              className="min-w-0 flex-1"
              disabled={soldOut || Boolean(errors.name || errors.number)}
              onClick={() => startAdd(false)}
            >
              {soldOut ? "Sold out" : customizing && hasLettering ? "Review & add to bag" : "Add to bag"}
            </Button>
            <WishlistButton productId={product.id} productName={product.name} variant="outline" />
          </div>
          {!soldOut && (
            <Button
              variant="secondary"
              size="lg"
              block
              className="mt-3"
              onClick={() => startAdd(true)}
              disabled={Boolean(errors.name || errors.number)}
            >
              Buy now
            </Button>
          )}

          <DeliveryInfo />
          <div className="mt-8">{details}</div>
        </div>
      </div>

      {/* Mobile sticky add-to-bag */}
      <div
        className={cn(
          "border-line bg-canvas/95 fixed inset-x-0 bottom-0 z-30 border-t px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur transition-transform duration-200 lg:hidden",
          showStickyBar ? "translate-y-0" : "translate-y-full",
        )}
        aria-hidden={!showStickyBar}
        inert={!showStickyBar}
      >
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold">{product.name}</p>
            <p className="text-muted text-sm tabular-nums">
              {formatPrice(unitPrice)}
              {size && ` · Size ${size}`}
            </p>
          </div>
          <Button onClick={() => startAdd(false)} disabled={soldOut}>
            {size ? "Add to bag" : "Choose size"}
          </Button>
        </div>
      </div>

      <Sheet
        open={sizeGuideOpen}
        onOpenChange={setSizeGuideOpen}
        side="center"
        title="Size guide"
        description={`${product.name} · ${product.fit}`}
      >
        <div className="space-y-6 p-5">
          <SizeGuideTable chart={chartFor(product.sport, product.fit, product.audience === "Kids")} highlight={size ?? undefined} />
          <HowToMeasure />
          <Link
            href="/size-guide"
            className="inline-block text-sm font-medium underline underline-offset-4"
            onClick={() => setSizeGuideOpen(false)}
          >
            See all size charts
          </Link>
        </div>
      </Sheet>

      {size && activeCustomization && (
        <CustomizationReview
          open={reviewOpen}
          onOpenChange={setReviewOpen}
          product={product}
          size={size}
          quantity={quantity}
          customization={activeCustomization}
          onConfirm={() => commit()}
        />
      )}
    </>
  );
}

function DeliveryInfo() {
  const hydrated = useHydrated();
  const [area, setArea] = useState<"inside" | "outside">("inside");
  const { delivery } = commerceConfig;
  const days = area === "inside" ? [1, 2] : [2, 4];
  // Dates depend on "today", so they render only after hydration.
  const range = hydrated
    ? days
        .map((offset) => {
          const date = new Date();
          date.setDate(date.getDate() + offset);
          return date.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
        })
        .join(" – ")
    : null;

  return (
    <div className="bg-surface mt-6 space-y-3 rounded-lg p-4 text-[15px]">
      <div className="flex items-start gap-3">
        <Truck className="mt-0.5 size-5 shrink-0" aria-hidden />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2">
            <span className="font-semibold">Delivery to</span>
            <label className="sr-only" htmlFor="delivery-area">
              Delivery area
            </label>
            <select
              id="delivery-area"
              value={area}
              onChange={(event) => setArea(event.target.value as "inside" | "outside")}
              className="h-9 rounded-sm border-0 bg-transparent pr-1 font-semibold underline underline-offset-4"
            >
              <option value="inside">Inside Dhaka</option>
              <option value="outside">Outside Dhaka</option>
            </select>
          </div>
          <p className="text-muted">
            {range ? (
              <>Arrives {range}</>
            ) : (
              <>Arrives in {area === "inside" ? delivery.estimate.insideDhaka : delivery.estimate.outsideDhaka}</>
            )}{" "}
            · {formatPrice(area === "inside" ? delivery.insideDhaka : delivery.outsideDhaka)}, free over {formatPrice(delivery.freeOver)}
          </p>
        </div>
      </div>
      <div className="flex items-start gap-3">
        <Banknote className="mt-0.5 size-5 shrink-0" aria-hidden />
        <p>
          <span className="font-semibold">Cash on delivery</span> <span className="text-muted">— or pay with bKash, Nagad or card.</span>
        </p>
      </div>
    </div>
  );
}
