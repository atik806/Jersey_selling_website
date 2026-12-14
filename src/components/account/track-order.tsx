"use client";

import { useState } from "react";
import { normalizePhone, toFieldErrors, trackSchema, type FieldErrors } from "@/lib/validation";
import { ordersStore } from "@/lib/store/stores";
import type { Order } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { InputField } from "@/components/ui/field";
import { OrderDetail, OrderTimeline } from "@/components/account/order-detail";

/** Looks an order up by number + phone (both must match, so order numbers alone reveal nothing). */
export function TrackOrder() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [result, setResult] = useState<Order | null | undefined>(undefined);

  return (
    <div className="space-y-8">
      <form
        noValidate
        className="border-line grid gap-4 rounded-lg border p-5 sm:grid-cols-[1fr_1fr_auto] sm:items-start sm:p-6"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const parsed = trackSchema.safeParse({ orderId: data.get("orderId"), phone: data.get("phone") });
          if (!parsed.success) {
            setErrors(toFieldErrors(parsed.error));
            return;
          }
          setErrors({});
          const tail = (value: string) => normalizePhone(value).slice(-10);
          const order = ordersStore
            .get()
            .find(
              (item) => item.id.toUpperCase() === parsed.data.orderId.toUpperCase() && tail(item.address.phone) === tail(parsed.data.phone),
            );
          setResult(order ?? null);
        }}
      >
        <InputField name="orderId" label="Order number" placeholder="KL-XXXXXXXX" autoComplete="off" error={errors.orderId} />
        <InputField name="phone" label="Mobile number" type="tel" placeholder="01XXXXXXXXX" autoComplete="tel" error={errors.phone} />
        <Button type="submit" size="lg" className="sm:mt-[26px]">
          Track order
        </Button>
      </form>

      <div aria-live="polite">
        {result === null && (
          <div className="bg-error-soft text-error rounded-lg p-5" role="alert">
            <p className="font-semibold">No order matches those details.</p>
            <p className="text-sm">Check the order number in your confirmation and use the same mobile number you checked out with.</p>
          </div>
        )}
        {result && (
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-bold">Order {result.id}</h2>
            <section className="border-line rounded-lg border p-5 sm:p-6" aria-label="Order status">
              <OrderTimeline order={result} />
            </section>
            <OrderDetail order={result} />
          </div>
        )}
      </div>
    </div>
  );
}
