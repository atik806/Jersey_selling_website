"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2, PackageSearch } from "lucide-react";
import { cartStore, completedOrderStore, ordersStore, promoStore, useHydrated, useStore } from "@/lib/store/stores";
import { ButtonLink } from "@/components/ui/button";
import { OrderDetail, OrderTimeline, PrintButton } from "@/components/account/order-detail";

export function OrderConfirmation({ id }: { id: string }) {
  const hydrated = useHydrated();
  const orders = useStore(ordersStore);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (completedOrderStore.get() !== id) return;
    cartStore.set([]);
    promoStore.set(null);
    completedOrderStore.set(null);
  }, [id]);

  // Arriving from checkout leaves the window scrolled down, hiding the confirmation under the sticky header.
  const found = hydrated && orders.some((item) => item.id === id);
  useEffect(() => {
    if (!found) return;
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [found]);

  if (!hydrated) return <div className="skeleton h-96 rounded-lg" aria-busy="true" aria-label="Loading order" />;
  const order = orders.find((item) => item.id === id);

  if (!order) {
    return (
      <div className="bg-surface flex flex-col items-center rounded-xl px-6 py-16 text-center">
        <PackageSearch className="size-9" aria-hidden />
        <h1 className="font-display mt-4 text-3xl font-bold">We couldn&apos;t find that order</h1>
        <p className="text-muted mt-2 max-w-md">
          Order {id} isn&apos;t saved in this browser. In this demo, orders are stored locally — try the device you ordered on, or track it
          with your phone number.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <ButtonLink href="/track">Track an order</ButtonLink>
          <ButtonLink href="/shop" variant="secondary">
            Continue shopping
          </ButtonLink>
        </div>
      </div>
    );
  }

  const firstName = order.address.fullName.split(" ")[0];
  return (
    <div className="space-y-8">
      <div className="bg-brand-soft flex flex-col gap-6 rounded-xl p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex items-start gap-4">
          <CheckCircle2 className="text-brand size-10 shrink-0" aria-hidden />
          <div>
            <h1 ref={headingRef} tabIndex={-1} className="font-display text-3xl font-extrabold outline-none sm:text-4xl">
              Thanks, {firstName}! Your order is in.
            </h1>
            <p className="text-ink-soft mt-2 text-[16px]">
              Order <strong className="font-semibold">{order.id}</strong> · placed{" "}
              {new Date(order.createdAt).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}. A
              confirmation would be sent to {order.email}.
            </p>
          </div>
        </div>
        <PrintButton />
      </div>

      <section className="border-line rounded-lg border p-5 sm:p-6" aria-label="Order status">
        <OrderTimeline order={order} />
      </section>

      <OrderDetail order={order} />

      <div className="no-print flex flex-wrap gap-3">
        <ButtonLink href="/shop">Continue shopping</ButtonLink>
        <ButtonLink href="/account" variant="secondary">
          View all orders
        </ButtonLink>
      </div>
    </div>
  );
}
