"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { ChevronDown, Lock, ShieldCheck, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/cn";
import { cartTotals, hasCustomization, unitPrice } from "@/lib/cart";
import { commerceConfig } from "@/lib/config";
import { findProduct } from "@/lib/data/catalog";
import { DIVISION_NAMES, DIVISIONS, isInsideDhaka } from "@/lib/locations";
import { formatPrice } from "@/lib/money";
import { buildOrder } from "@/lib/orders";
import { accountStore, cartStore, completedOrderStore, ordersStore, promoStore, useHydrated, useStore } from "@/lib/store/stores";
import type { Address } from "@/lib/types";
import { checkoutSchema, toFieldErrors, type FieldErrors } from "@/lib/validation";
import { PromoCodeField, SummaryLines } from "@/components/cart/order-summary";
import { CustomizationSummary } from "@/components/product/customization-summary";
import { ProductArt } from "@/components/product/product-art";
import { Button, ButtonLink } from "@/components/ui/button";
import { Checkbox, InputField, Radio, SelectField, TextareaField } from "@/components/ui/field";
import { SimulatedPayment } from "@/components/checkout/simulated-payment";

type FormState = {
  email: string;
  fullName: string;
  phone: string;
  division: string;
  district: string;
  area: string;
  line1: string;
  notes: string;
  paymentMethod: string;
};

const EMPTY: FormState = {
  email: "",
  fullName: "",
  phone: "",
  division: "",
  district: "",
  area: "",
  line1: "",
  notes: "",
  paymentMethod: "cod",
};

export function CheckoutView() {
  const hydrated = useHydrated();
  const lines = useStore(cartStore);
  if (!hydrated) {
    return (
      <div className="grid gap-10 lg:grid-cols-[1fr_420px]" aria-busy="true" aria-label="Loading checkout">
        <div className="space-y-4">
          {[0, 1, 2].map((index) => (
            <div key={index} className="skeleton h-48 rounded-lg" />
          ))}
        </div>
        <div className="skeleton h-96 rounded-lg" />
      </div>
    );
  }
  if (lines.length === 0) {
    return (
      <div className="bg-surface flex flex-col items-center rounded-xl px-6 py-16 text-center">
        <ShoppingBag className="size-8" aria-hidden />
        <h2 className="font-display mt-4 text-2xl font-bold">Your bag is empty</h2>
        <p className="text-muted mt-2">Add a jersey to your bag before checking out.</p>
        <ButtonLink href="/shop" className="mt-6">
          Shop jerseys
        </ButtonLink>
      </div>
    );
  }
  return <CheckoutForm />;
}

function CheckoutForm() {
  const router = useRouter();
  const lines = useStore(cartStore);
  const promo = useStore(promoStore);
  const account = useStore(accountStore);
  const saved = account.addresses;
  const [savedId, setSavedId] = useState<string | null>(saved[0]?.id ?? null);
  const [form, setForm] = useState<FormState>(() => {
    const address = saved[0];
    return address ? { ...EMPTY, email: account.user?.email ?? "", ...address, notes: "" } : { ...EMPTY, email: account.user?.email ?? "" };
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [saveDetails, setSaveDetails] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [paymentError, setPaymentError] = useState<string>();
  const summaryRef = useRef<HTMLDivElement>(null);

  const totals = cartTotals(lines, findProduct, { promo: promo ?? undefined, district: form.district || undefined });
  const usingSaved = Boolean(savedId && saved.some((address) => address.id === savedId));

  function payload() {
    return {
      email: form.email,
      address: {
        fullName: form.fullName,
        phone: form.phone,
        division: form.division,
        district: form.district,
        area: form.area,
        line1: form.line1,
      },
      notes: form.notes,
      paymentMethod: form.paymentMethod,
    };
  }

  function validate(): FieldErrors {
    const result = checkoutSchema.safeParse(payload());
    return result.success ? {} : toFieldErrors(result.error);
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => {
      const next = { ...current, [key]: value };
      if (key === "division") next.district = "";
      return next;
    });
    if (key !== "notes" && key !== "paymentMethod") setSavedId(null);
  }

  // Re-validate a field once the user has left it, so errors don't appear while typing for the first time.
  function blur(path: string) {
    setTouched((current) => new Set(current).add(path));
    const next = validate();
    setErrors((current) => {
      const merged = { ...current };
      delete merged[path];
      if (next[path]) merged[path] = next[path];
      return merged;
    });
  }

  const fieldError = (path: string) => (touched.has(path) || touched.has("*") ? errors[path] : undefined);

  function applySavedAddress(address: Address) {
    setSavedId(address.id);
    setForm((current) => ({ ...current, ...address }));
  }

  function placeOrder() {
    const order = buildOrder({
      lines,
      email: form.email,
      address: {
        id: savedId ?? `addr-${Date.now()}`,
        fullName: form.fullName.trim(),
        phone: form.phone.replace(/[\s-]/g, ""),
        division: form.division,
        district: form.district,
        area: form.area.trim(),
        line1: form.line1.trim(),
      },
      notes: form.notes.trim(),
      paymentMethod: form.paymentMethod,
      promo: promo ?? undefined,
    });
    ordersStore.set((current) => [order, ...current]);
    if (saveDetails && !usingSaved) {
      accountStore.set((current) => ({ ...current, addresses: [order.address, ...current.addresses].slice(0, 5) }));
    }
    // The confirmation page empties the bag once it has the order, so checkout
    // never flashes "Your bag is empty" while navigating.
    completedOrderStore.set(order.id);
    router.push(`/order/${order.id}`);
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (submitting) return;
    const next = validate();
    setErrors(next);
    setTouched(new Set(["*"]));
    if (Object.keys(next).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setPaymentError(undefined);
    if (form.paymentMethod === "cod") {
      setSubmitting(true);
      placeOrder();
    } else {
      setPaymentOpen(true);
    }
  }

  const errorList = touched.has("*") ? Object.entries(errors) : [];
  const districts = form.division ? (DIVISIONS[form.division] ?? []) : [];
  const deliveryEstimate = form.district
    ? isInsideDhaka(form.district)
      ? commerceConfig.delivery.estimate.insideDhaka
      : commerceConfig.delivery.estimate.outsideDhaka
    : null;

  return (
    <form noValidate onSubmit={submit} className="grid gap-10 lg:grid-cols-[1fr_420px] lg:gap-14">
      <div className="min-w-0 space-y-8">
        {errorList.length > 0 && (
          <div
            ref={summaryRef}
            tabIndex={-1}
            role="alert"
            className="border-error/30 bg-error-soft text-error focus:outline-error rounded-lg border p-4 focus:outline-2"
          >
            <p className="font-semibold">Please fix {errorList.length === 1 ? "this" : `these ${errorList.length}`} before continuing:</p>
            <ul className="mt-2 list-disc space-y-0.5 pl-5 text-sm">
              {errorList.map(([path, message]) => (
                <li key={path}>
                  <a href={`#field-${path.replace(".", "-")}`} className="underline underline-offset-2">
                    {message}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {paymentError && (
          <div role="alert" className="border-error/30 bg-error-soft text-error rounded-lg border p-4">
            <p className="font-semibold">Payment didn&apos;t go through</p>
            <p className="text-sm">{paymentError}</p>
          </div>
        )}

        <Step number={1} title="Contact">
          {!account.user && (
            <p className="text-muted -mt-2 mb-4 text-sm">
              Checking out as a guest.{" "}
              <Link href="/sign-in?next=/checkout" className="text-ink font-semibold underline underline-offset-4">
                Sign in
              </Link>{" "}
              for faster checkout.
            </p>
          )}
          <div id="field-email">
            <InputField
              label="Email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              onBlur={() => blur("email")}
              error={fieldError("email")}
              hint="For your order confirmation and delivery updates."
            />
          </div>
        </Step>

        <Step number={2} title="Delivery">
          {saved.length > 0 && (
            <fieldset className="mb-6">
              <legend className="mb-2 text-sm font-medium">Saved addresses</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {saved.map((address) => (
                  <label
                    key={address.id}
                    className={cn(
                      "cursor-pointer rounded-md border p-3 text-sm",
                      savedId === address.id ? "border-ink ring-ink ring-1" : "border-line-strong",
                    )}
                  >
                    <input
                      type="radio"
                      name="saved-address"
                      className="sr-only"
                      checked={savedId === address.id}
                      onChange={() => applySavedAddress(address)}
                    />
                    <span className="block font-semibold">{address.fullName}</span>
                    <span className="text-muted block">
                      {address.line1}, {address.area}, {address.district}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <div id="field-address-fullName">
              <InputField
                label="Full name"
                autoComplete="name"
                value={form.fullName}
                onChange={(event) => update("fullName", event.target.value)}
                onBlur={() => blur("address.fullName")}
                error={fieldError("address.fullName")}
              />
            </div>
            <div id="field-address-phone">
              <InputField
                label="Mobile number"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="01XXXXXXXXX"
                value={form.phone}
                onChange={(event) => update("phone", event.target.value)}
                onBlur={() => blur("address.phone")}
                error={fieldError("address.phone")}
                hint="Our rider will call this number."
              />
            </div>
            <div id="field-address-division">
              <SelectField
                label="Division"
                autoComplete="address-level1"
                value={form.division}
                onChange={(event) => update("division", event.target.value)}
                onBlur={() => blur("address.division")}
                error={fieldError("address.division")}
              >
                <option value="">Choose division</option>
                {DIVISION_NAMES.map((division) => (
                  <option key={division} value={division}>
                    {division}
                  </option>
                ))}
              </SelectField>
            </div>
            <div id="field-address-district">
              <SelectField
                label="District"
                autoComplete="address-level2"
                value={form.district}
                disabled={!form.division}
                onChange={(event) => update("district", event.target.value)}
                onBlur={() => blur("address.district")}
                error={fieldError("address.district")}
              >
                <option value="">{form.division ? "Choose district" : "Choose a division first"}</option>
                {districts.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </SelectField>
            </div>
            <div id="field-address-area" className="sm:col-span-2">
              <InputField
                label="Area / thana"
                autoComplete="address-level3"
                placeholder="e.g. Dhanmondi"
                value={form.area}
                onChange={(event) => update("area", event.target.value)}
                onBlur={() => blur("address.area")}
                error={fieldError("address.area")}
              />
            </div>
            <div id="field-address-line1" className="sm:col-span-2">
              <InputField
                label="Address"
                autoComplete="street-address"
                placeholder="House, road, block, flat"
                value={form.line1}
                onChange={(event) => update("line1", event.target.value)}
                onBlur={() => blur("address.line1")}
                error={fieldError("address.line1")}
              />
            </div>
            <div id="field-notes" className="sm:col-span-2">
              <TextareaField
                label="Delivery notes"
                optional
                placeholder="Landmark, best time to call…"
                value={form.notes}
                onChange={(event) => update("notes", event.target.value)}
                onBlur={() => blur("notes")}
                error={fieldError("notes")}
                className="min-h-20"
              />
            </div>
          </div>
          <div className="bg-surface mt-4 rounded-md p-4 text-[15px]">
            {deliveryEstimate ? (
              <p>
                <span className="font-semibold">{isInsideDhaka(form.district) ? "Inside Dhaka" : "Outside Dhaka"}:</span> arrives in{" "}
                {deliveryEstimate} ·{" "}
                {totals.delivery === 0 ? <span className="text-success font-semibold">Free delivery</span> : formatPrice(totals.delivery)}
              </p>
            ) : (
              <p className="text-muted">Choose your district to see the delivery fee and estimate.</p>
            )}
          </div>
          {!usingSaved && (
            <Checkbox
              className="mt-3"
              label="Save this address for next time"
              checked={saveDetails}
              onChange={(event) => setSaveDetails(event.target.checked)}
            />
          )}
        </Step>

        <Step number={3} title="Payment">
          <fieldset id="field-paymentMethod">
            <legend className="sr-only">Payment method</legend>
            <div className="divide-line border-line-strong divide-y rounded-lg border">
              {commerceConfig.paymentMethods.map((method) => (
                <div key={method.id} className={cn("p-4 transition-colors", form.paymentMethod === method.id && "bg-surface")}>
                  <Radio
                    name="payment"
                    value={method.id}
                    checked={form.paymentMethod === method.id}
                    onChange={() => update("paymentMethod", method.id)}
                    label={method.label}
                    description={method.description}
                  />
                  {form.paymentMethod === method.id && method.id !== "cod" && (
                    <p className="border-info/20 bg-info-soft text-info mt-3 ml-8 rounded-sm border p-3 text-sm">
                      Demo: you&apos;ll see a simulated {method.label} screen after placing the order. No real payment is taken and no card
                      or wallet details are collected on this site.
                    </p>
                  )}
                  {form.paymentMethod === method.id && method.id === "cod" && (
                    <p className="text-muted mt-2 ml-8 text-sm">Please keep the exact amount ready — {formatPrice(totals.total)}.</p>
                  )}
                </div>
              ))}
            </div>
          </fieldset>
        </Step>

        <Step number={4} title="Review & place order" className="lg:hidden">
          <p className="text-muted text-[15px]">Check your bag in the summary below, then place your order.</p>
        </Step>
      </div>

      <aside aria-labelledby="checkout-summary" className="lg:sticky lg:top-24 lg:self-start">
        <div className="border-line rounded-lg border">
          <details className="group lg:pointer-events-none" open>
            <summary className="flex min-h-14 list-none items-center justify-between px-5 py-4">
              <h2 id="checkout-summary" className="font-display text-lg font-bold">
                Order summary · {totals.itemCount} {totals.itemCount === 1 ? "item" : "items"}
              </h2>
              <ChevronDown className="size-5 transition-transform group-open:rotate-180 lg:hidden" aria-hidden />
            </summary>
            <ul className="divide-line border-line max-h-80 divide-y overflow-y-auto border-t px-5 lg:pointer-events-auto">
              {lines.map((line) => {
                const product = findProduct(line.productId);
                if (!product) return null;
                return (
                  <li key={line.key} className="flex gap-3 py-3">
                    <div className="relative shrink-0">
                      <ProductArt
                        product={product}
                        view={hasCustomization(line.customization) ? "back" : "front"}
                        customization={line.customization}
                        className="size-16 rounded-sm"
                        artClassName="p-0.5"
                        decorative
                      />
                      <span className="bg-solid absolute -top-2 -right-2 grid size-5 place-items-center rounded-full text-[11px] font-bold text-white">
                        {line.quantity}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1 text-sm">
                      <p className="truncate font-semibold">{product.name}</p>
                      <p className="text-muted">Size {line.size}</p>
                      {hasCustomization(line.customization) && (
                        <CustomizationSummary customization={line.customization} showPrice={false} className="mt-1" />
                      )}
                    </div>
                    <p className="text-sm font-semibold tabular-nums">
                      {formatPrice(unitPrice(product, line.customization) * line.quantity)}
                    </p>
                  </li>
                );
              })}
            </ul>
          </details>
          <div className="border-line space-y-5 border-t p-5">
            <PromoCodeField subtotal={totals.subtotal} />
            <SummaryLines
              totals={totals}
              deliveryNote={form.district ? `${form.district}${deliveryEstimate ? ` · ${deliveryEstimate}` : ""}` : "Choose a district"}
            />
            <Button type="submit" size="lg" block loading={submitting} loadingText="Placing order…">
              <Lock className="size-4" aria-hidden /> Place order · {formatPrice(totals.total)}
            </Button>
            <p className="text-muted flex items-start gap-2 text-[13px]">
              <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden />
              <span>
                By placing your order you agree to our{" "}
                <Link href="/terms" className="underline underline-offset-2">
                  terms
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="underline underline-offset-2">
                  privacy policy
                </Link>
                .
              </span>
            </p>
          </div>
        </div>
      </aside>

      <SimulatedPayment
        open={paymentOpen}
        method={form.paymentMethod}
        amount={totals.total}
        onOpenChange={setPaymentOpen}
        onSuccess={() => {
          setPaymentOpen(false);
          setSubmitting(true);
          placeOrder();
        }}
        onFailure={(message) => {
          setPaymentOpen(false);
          setPaymentError(message);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    </form>
  );
}

function Step({ number, title, children, className }: { number: number; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("border-line rounded-lg border p-5 sm:p-6", className)} aria-labelledby={`step-${number}`}>
      <h2 id={`step-${number}`} className="font-display mb-5 flex items-center gap-3 text-xl font-bold">
        <span className="bg-solid grid size-8 place-items-center rounded-full font-sans text-sm text-white">{number}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}
