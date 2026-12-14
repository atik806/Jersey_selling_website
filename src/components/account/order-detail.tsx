"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Printer } from "lucide-react";
import { cn } from "@/lib/cn";
import { findProduct } from "@/lib/data/catalog";
import { formatPrice } from "@/lib/money";
import { demoStatus, ORDER_STEPS, paymentLabel } from "@/lib/orders";
import type { Order } from "@/lib/types";
import { CustomizationSummary } from "@/components/product/customization-summary";
import { ProductArt } from "@/components/product/product-art";

export function OrderTimeline({ order }: { order: Order }) {
  const [now] = useState(() => Date.now());
  const status = demoStatus(order, now);
  const current = ORDER_STEPS.indexOf(status);
  const placed = new Date(order.createdAt);
  const eta = new Date(placed);
  eta.setDate(eta.getDate() + (order.address.district === "Dhaka" ? 2 : 4));
  return (
    <div>
      <p className="mb-4 text-[15px]">
        <span className="font-semibold">Estimated delivery:</span>{" "}
        {eta.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}
      </p>
      <ol className="grid grid-cols-4">
        {ORDER_STEPS.map((step, index) => {
          const done = index <= current;
          return (
            <li
              key={step}
              className="relative flex flex-col items-center text-center"
              aria-current={index === current ? "step" : undefined}
            >
              {index > 0 && (
                <span
                  className={cn("absolute top-4 right-1/2 h-0.5 w-full -translate-y-1/2", index <= current ? "bg-brand" : "bg-line")}
                  aria-hidden
                />
              )}
              <span
                className={cn(
                  "bg-canvas relative z-10 grid size-8 place-items-center rounded-full border-2",
                  done ? "border-brand-solid bg-brand-solid text-white" : "border-line-strong text-subtle",
                )}
              >
                {done ? <Check className="size-4" aria-hidden /> : <span className="size-2 rounded-full bg-current" aria-hidden />}
              </span>
              <span className={cn("mt-2 text-[13px] sm:text-sm", done ? "font-semibold" : "text-muted")}>{step}</span>
              <span className="sr-only">{done ? "(complete)" : "(pending)"}</span>
            </li>
          );
        })}
      </ol>
      <p className="text-muted mt-4 text-[13px]">Demo tracking: status advances automatically over time.</p>
    </div>
  );
}

export function OrderDetail({ order }: { order: Order }) {
  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
      <section aria-labelledby="items-heading" className="border-line rounded-lg border">
        <h2 id="items-heading" className="border-line font-display border-b px-5 py-4 text-lg font-bold">
          Items
        </h2>
        <ul className="divide-line divide-y px-5">
          {order.lines.map((line, index) => {
            const product = findProduct(line.productId);
            const customized = Boolean(line.customization?.name || line.customization?.number);
            return (
              <li key={`${line.productId}-${index}`} className="flex gap-4 py-4">
                {product && (
                  <ProductArt
                    product={product}
                    view={customized ? "back" : "front"}
                    customization={line.customization}
                    className="size-20 shrink-0 rounded-md"
                    artClassName="p-1"
                    decorative
                  />
                )}
                <div className="min-w-0 flex-1">
                  <Link href={`/product/${line.slug}`} className="font-semibold hover:underline">
                    {line.name}
                  </Link>
                  <p className="text-muted text-sm">
                    Size {line.size} · Qty {line.quantity} · {formatPrice(line.unitPrice)} each
                  </p>
                  {customized && <CustomizationSummary customization={line.customization} showPrice={false} className="mt-1" />}
                </div>
                <p className="font-semibold tabular-nums">{formatPrice(line.unitPrice * line.quantity)}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="space-y-6">
        <section className="border-line rounded-lg border p-5" aria-labelledby="payment-heading">
          <h2 id="payment-heading" className="font-display mb-4 text-lg font-bold">
            Payment
          </h2>
          <dl className="space-y-2 text-[15px]">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd className="tabular-nums">{formatPrice(order.subtotal)}</dd>
            </div>
            {order.discount > 0 && (
              <div className="text-success flex justify-between">
                <dt>Discount{order.promoCode && ` (${order.promoCode})`}</dt>
                <dd className="tabular-nums">−{formatPrice(order.discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-muted">Delivery</dt>
              <dd className="tabular-nums">{order.delivery ? formatPrice(order.delivery) : "Free"}</dd>
            </div>
            <div className="border-line flex justify-between border-t pt-2 font-semibold">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatPrice(order.total)}</dd>
            </div>
            <div className="flex justify-between pt-1 text-sm">
              <dt className="text-muted">Method</dt>
              <dd>{paymentLabel(order.paymentMethod)}</dd>
            </div>
          </dl>
        </section>
        <section className="border-line rounded-lg border p-5" aria-labelledby="delivery-heading">
          <h2 id="delivery-heading" className="font-display mb-3 text-lg font-bold">
            Delivery address
          </h2>
          <address className="text-[15px] leading-relaxed not-italic">
            {order.address.fullName}
            <br />
            {order.address.line1}
            <br />
            {order.address.area}, {order.address.district}
            <br />
            {order.address.division} Division
            <br />
            {order.address.phone}
          </address>
          {order.notes && <p className="text-muted mt-3 text-sm">Note: {order.notes}</p>}
        </section>
      </div>
    </div>
  );
}

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print border-line-strong hover:border-ink inline-flex min-h-11 items-center gap-2 rounded-full border px-5 font-semibold"
    >
      <Printer className="size-4" aria-hidden /> Print receipt
    </button>
  );
}
