"use client";

import { useState, type ReactNode } from "react";
import { Tag } from "lucide-react";
import { validatePromo, type Totals } from "@/lib/cart";
import { formatPrice } from "@/lib/money";
import { promoStore, useStore } from "@/lib/store/stores";
import { CloseIcon } from "@/components/ui/sheet";

export function PromoCodeField({ subtotal }: { subtotal: number }) {
  const applied = useStore(promoStore);
  const [value, setValue] = useState("");
  const [message, setMessage] = useState<{ tone: "error" | "success"; text: string }>();

  if (applied) {
    // The bag can change after a code is applied (e.g. dropping below KIT200's minimum); say so instead of silently ignoring it.
    const check = validatePromo(applied, subtotal);
    return (
      <div
        className={
          check.valid
            ? "bg-success-soft text-success flex items-center justify-between gap-3 rounded-md px-3 py-2.5 text-sm"
            : "bg-warning-soft text-warning flex items-center justify-between gap-3 rounded-md px-3 py-2.5 text-sm"
        }
      >
        <span className="flex items-center gap-2 font-semibold">
          <Tag className="size-4 shrink-0" aria-hidden />
          {check.valid ? `${applied} applied` : <span role="status">{check.message}</span>}
        </span>
        <button
          type="button"
          onClick={() => promoStore.set(null)}
          className="hover:bg-success/10 grid size-8 place-items-center rounded-full"
          aria-label={`Remove promo code ${applied}`}
        >
          <CloseIcon className="size-4" />
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const result = validatePromo(value, subtotal);
        if (result.valid) {
          promoStore.set(result.code);
          setMessage({ tone: "success", text: result.label });
          setValue("");
        } else setMessage({ tone: "error", text: result.message });
      }}
    >
      <label htmlFor="promo" className="text-sm font-medium">
        Promo code
      </label>
      <div className="mt-1.5 flex gap-2">
        <input
          id="promo"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="e.g. WELCOME10"
          autoComplete="off"
          aria-invalid={message?.tone === "error" || undefined}
          aria-describedby="promo-message"
          className="border-line-strong focus:border-ink h-11 min-w-0 flex-1 rounded-md border px-3 uppercase placeholder:normal-case focus:outline-none"
        />
        <button type="submit" className="border-ink hover:bg-solid h-11 rounded-md border px-4 font-semibold hover:text-white">
          Apply
        </button>
      </div>
      <p
        id="promo-message"
        className={message?.tone === "error" ? "text-error mt-1.5 text-[13px] font-medium" : "text-muted mt-1.5 text-[13px]"}
        aria-live="polite"
      >
        {message?.text ?? "Try WELCOME10, KIT200 or FREESHIP."}
      </p>
    </form>
  );
}

export function SummaryLines({ totals, deliveryNote, children }: { totals: Totals; deliveryNote?: string; children?: ReactNode }) {
  return (
    <dl className="space-y-2.5 text-[15px]">
      <div className="flex justify-between">
        <dt className="text-muted">
          Subtotal ({totals.itemCount} {totals.itemCount === 1 ? "item" : "items"})
        </dt>
        <dd className="tabular-nums">{formatPrice(totals.subtotal)}</dd>
      </div>
      {totals.discount > 0 && (
        <div className="text-success flex justify-between">
          <dt>Discount</dt>
          <dd className="tabular-nums">−{formatPrice(totals.discount)}</dd>
        </div>
      )}
      <div className="flex justify-between">
        <dt className="text-muted">Delivery{deliveryNote && <span className="block text-[13px]">{deliveryNote}</span>}</dt>
        <dd className="tabular-nums">
          {totals.delivery === 0 ? <span className="text-success font-semibold">Free</span> : formatPrice(totals.delivery)}
        </dd>
      </div>
      {children}
      <div className="border-line flex items-baseline justify-between border-t pt-3">
        <dt className="font-semibold">Total</dt>
        <dd className="text-xl font-semibold tabular-nums">{formatPrice(totals.total)}</dd>
      </div>
    </dl>
  );
}
