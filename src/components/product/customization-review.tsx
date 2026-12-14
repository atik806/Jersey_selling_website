"use client";

import { useState } from "react";
import { commerceConfig } from "@/lib/config";
import { formatPrice } from "@/lib/money";
import type { Customization, Product, Size } from "@/lib/types";
import { ProductArt } from "@/components/product/product-art";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/field";
import { Sheet } from "@/components/ui/sheet";

const STYLE_LABEL = { block: "Block", classic: "Classic", modern: "Modern" } as const;

/** Final check before a personalised jersey goes in the bag: both sides, every detail, and the price. */
export function CustomizationReview({
  open,
  onOpenChange,
  product,
  size,
  quantity,
  customization,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: Product;
  size: Size;
  quantity: number;
  customization: Customization;
  onConfirm: () => void;
}) {
  const [checked, setChecked] = useState(false);
  const extra = commerceConfig.customization.price;
  const unit = product.price + extra;

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (!next) setChecked(false);
        onOpenChange(next);
      }}
      side="center"
      title="Review your jersey"
      description="Check every detail — personalised jerseys are made just for you."
      footer={
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* In the footer so the reason the button is disabled is always on screen, even on small phones. */}
          <Checkbox label="I've checked the spelling and number" checked={checked} onChange={(event) => setChecked(event.target.checked)} />
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button variant="secondary" onClick={() => onOpenChange(false)}>
              Edit design
            </Button>
            <Button
              disabled={!checked}
              onClick={() => {
                setChecked(false);
                onConfirm();
              }}
            >
              Add to bag — {formatPrice(unit * quantity)}
            </Button>
          </div>
        </div>
      }
    >
      <div className="grid gap-6 p-5 sm:grid-cols-[1.1fr_1fr]">
        <div className="grid grid-cols-2 gap-2">
          {(["back", "front"] as const).map((side) => (
            <figure key={side}>
              <div className="relative aspect-[4/5.6] overflow-hidden rounded-md">
                <ProductArt
                  product={product}
                  view={side}
                  customization={customization}
                  className="absolute inset-0"
                  artClassName="p-[8%]"
                />
              </div>
              <figcaption className="text-muted mt-1.5 text-center text-xs capitalize">{side}</figcaption>
            </figure>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <dl className="divide-line border-line divide-y rounded-md border text-[15px]">
            <Row label="Jersey" value={product.name} />
            <Row label="Size" value={`${size} · ${product.fit}`} />
            <Row
              label="Name"
              value={
                customization.name ? (
                  <span className="font-semibold tracking-wider">{customization.name}</span>
                ) : (
                  <span className="text-muted">None</span>
                )
              }
            />
            <Row
              label="Number"
              value={
                customization.number ? (
                  <span className="font-semibold">#{customization.number}</span>
                ) : (
                  <span className="text-muted">None</span>
                )
              }
            />
            <Row label="Lettering" value={STYLE_LABEL[customization.style ?? "block"]} />
            <Row label="Quantity" value={String(quantity)} />
          </dl>

          <dl className="space-y-1.5 text-[15px]">
            <div className="flex justify-between">
              <dt className="text-muted">Jersey</dt>
              <dd className="tabular-nums">{formatPrice(product.price)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Name & number</dt>
              <dd className="tabular-nums">+{formatPrice(extra)}</dd>
            </div>
            {quantity > 1 && (
              <div className="flex justify-between">
                <dt className="text-muted">× {quantity}</dt>
                <dd className="tabular-nums">{formatPrice(unit * quantity)}</dd>
              </div>
            )}
            <div className="border-line flex justify-between border-t pt-2 font-semibold">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatPrice(unit * quantity)}</dd>
            </div>
          </dl>

          <p className="text-muted text-[13px]">
            Printed and dispatched within {commerceConfig.customization.productionDays} days. Personalised items can&apos;t be returned
            unless faulty.
          </p>
        </div>
      </div>
    </Sheet>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-4 py-2.5">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right">{value}</dd>
    </div>
  );
}
