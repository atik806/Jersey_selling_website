"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, LogOut, MapPin, Package, Trash2, UserRound } from "lucide-react";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/money";
import { demoStatus } from "@/lib/orders";
import { DIVISION_NAMES, DIVISIONS } from "@/lib/locations";
import { accountStore, ordersStore, useHydrated, useStore } from "@/lib/store/stores";
import { addressSchema, toFieldErrors, type FieldErrors } from "@/lib/validation";
import type { Address } from "@/lib/types";
import { findProduct } from "@/lib/data/catalog";
import { ProductArt } from "@/components/product/product-art";
import { Button, ButtonLink } from "@/components/ui/button";
import { InputField, SelectField } from "@/components/ui/field";
import { useToast } from "@/components/ui/toast";

type Tab = "orders" | "addresses" | "profile";
const TABS: { id: Tab; label: string; icon: typeof Package }[] = [
  { id: "orders", label: "Orders", icon: Package },
  { id: "addresses", label: "Addresses", icon: MapPin },
  { id: "profile", label: "Profile", icon: UserRound },
];

export function AccountView() {
  const hydrated = useHydrated();
  const account = useStore(accountStore);
  const [tab, setTab] = useState<Tab>("orders");

  if (!hydrated) return <div className="skeleton h-80 rounded-lg" aria-busy="true" aria-label="Loading account" />;

  return (
    <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
      <div>
        <div className="bg-surface mb-6 rounded-lg p-5">
          <p className="text-muted text-sm">{account.user ? "Signed in as" : "Browsing as guest"}</p>
          <p className="truncate font-semibold">{account.user?.name ?? "Guest"}</p>
          {account.user ? (
            <p className="text-muted truncate text-sm">{account.user.email}</p>
          ) : (
            <ButtonLink href="/sign-in" size="sm" className="mt-3">
              Sign in
            </ButtonLink>
          )}
        </div>
        <div role="tablist" aria-label="Account sections" aria-orientation="vertical" className="flex gap-1 overflow-x-auto lg:flex-col">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={tab === id}
              aria-controls={`panel-${id}`}
              onClick={() => setTab(id)}
              className={cn(
                "flex min-h-11 shrink-0 items-center gap-3 rounded-md px-4 text-left text-[15px] font-medium",
                tab === id ? "bg-solid text-white" : "hover:bg-surface",
              )}
            >
              <Icon className="size-4.5" aria-hidden /> {label}
            </button>
          ))}
          {account.user && (
            <button
              type="button"
              onClick={() => accountStore.set((current) => ({ ...current, user: undefined }))}
              className="text-muted hover:bg-surface hover:text-ink flex min-h-11 shrink-0 items-center gap-3 rounded-md px-4 text-left text-[15px] font-medium"
            >
              <LogOut className="size-4.5" aria-hidden /> Sign out
            </button>
          )}
        </div>
      </div>
      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} className="min-w-0">
        {tab === "orders" && <OrdersPanel />}
        {tab === "addresses" && <AddressesPanel />}
        {tab === "profile" && <ProfilePanel />}
      </div>
    </div>
  );
}

function OrdersPanel() {
  const orders = useStore(ordersStore);
  const [now] = useState(() => Date.now());
  if (orders.length === 0) {
    return (
      <div className="bg-surface rounded-lg p-10 text-center">
        <Package className="mx-auto size-8" aria-hidden />
        <h2 className="font-display mt-3 text-xl font-bold">No orders yet</h2>
        <p className="text-muted mt-1">When you place an order it will show up here.</p>
        <ButtonLink href="/shop" className="mt-5">
          Start shopping
        </ButtonLink>
      </div>
    );
  }
  return (
    <div>
      <h2 className="font-display mb-4 text-2xl font-bold">Order history</h2>
      <ul className="space-y-3">
        {orders.map((order) => {
          const first = findProduct(order.lines[0]?.productId ?? "");
          const status = demoStatus(order, now);
          return (
            <li key={order.id}>
              <Link
                href={`/order/${order.id}`}
                className="border-line hover:border-ink flex items-center gap-4 rounded-lg border p-4 transition-colors"
              >
                {first && <ProductArt product={first} className="size-16 shrink-0 rounded-md" artClassName="p-1" decorative />}
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{order.id}</p>
                  <p className="text-muted text-sm">
                    {new Date(order.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })} ·{" "}
                    {order.lines.reduce((sum, line) => sum + line.quantity, 0)} items
                  </p>
                </div>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-semibold",
                    status === "Delivered" ? "bg-success-soft text-success" : "bg-info-soft text-info",
                  )}
                >
                  {status}
                </span>
                <span className="hidden font-semibold tabular-nums sm:block">{formatPrice(order.total)}</span>
                <ChevronRight className="text-muted size-5" aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function AddressesPanel() {
  const account = useStore(accountStore);
  const toast = useToast();
  const [adding, setAdding] = useState(false);
  const [division, setDivision] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-bold">Saved addresses</h2>
        {!adding && (
          <Button variant="secondary" size="sm" onClick={() => setAdding(true)}>
            Add address
          </Button>
        )}
      </div>
      {account.addresses.length === 0 && !adding && (
        <p className="bg-surface text-muted rounded-lg p-6">No saved addresses. Addresses you use at checkout can be saved here.</p>
      )}
      <ul className="grid gap-3 sm:grid-cols-2">
        {account.addresses.map((address, index) => (
          <li key={address.id} className="border-line rounded-lg border p-4 text-[15px]">
            <div className="flex items-start justify-between gap-2">
              <p className="font-semibold">
                {address.fullName}
                {index === 0 && <span className="bg-surface ml-2 rounded-full px-2 py-0.5 text-xs font-medium">Default</span>}
              </p>
              <button
                type="button"
                className="text-muted hover:bg-surface hover:text-ink grid size-9 place-items-center rounded-full"
                aria-label={`Delete address for ${address.fullName}`}
                onClick={() => {
                  accountStore.set((current) => ({ ...current, addresses: current.addresses.filter((item) => item.id !== address.id) }));
                  toast({ message: "Address removed." });
                }}
              >
                <Trash2 className="size-4" aria-hidden />
              </button>
            </div>
            <p className="text-muted">
              {address.line1}, {address.area}
              <br />
              {address.district}, {address.division}
              <br />
              {address.phone}
            </p>
          </li>
        ))}
      </ul>
      {adding && (
        <form
          noValidate
          className="border-line mt-4 grid gap-4 rounded-lg border p-5 sm:grid-cols-2"
          onSubmit={(event) => {
            event.preventDefault();
            const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
            const result = addressSchema.safeParse(data);
            if (!result.success) {
              setErrors(toFieldErrors(result.error));
              return;
            }
            const address: Address = { id: `addr-${Date.now()}`, ...result.data };
            accountStore.set((current) => ({ ...current, addresses: [...current.addresses, address] }));
            setAdding(false);
            setErrors({});
            toast({ tone: "success", message: "Address saved." });
          }}
        >
          <InputField name="fullName" label="Full name" autoComplete="name" error={errors.fullName} />
          <InputField name="phone" label="Mobile number" type="tel" autoComplete="tel" placeholder="01XXXXXXXXX" error={errors.phone} />
          <SelectField
            name="division"
            label="Division"
            value={division}
            onChange={(event) => setDivision(event.target.value)}
            error={errors.division}
          >
            <option value="">Choose division</option>
            {DIVISION_NAMES.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </SelectField>
          <SelectField name="district" label="District" disabled={!division} error={errors.district} key={division}>
            <option value="">{division ? "Choose district" : "Choose a division first"}</option>
            {(DIVISIONS[division] ?? []).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </SelectField>
          <InputField name="area" label="Area / thana" error={errors.area} containerClassName="sm:col-span-2" />
          <InputField
            name="line1"
            label="Address"
            placeholder="House, road, block, flat"
            error={errors.line1}
            containerClassName="sm:col-span-2"
          />
          <div className="flex gap-2 sm:col-span-2">
            <Button type="submit">Save address</Button>
            <Button variant="ghost" onClick={() => setAdding(false)}>
              Cancel
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}

function ProfilePanel() {
  const account = useStore(accountStore);
  const toast = useToast();
  const [errors, setErrors] = useState<FieldErrors>({});
  if (!account.user) {
    return (
      <div className="bg-surface rounded-lg p-8 text-center">
        <p className="text-muted">Sign in to manage your profile.</p>
        <ButtonLink href="/sign-in" className="mt-4">
          Sign in
        </ButtonLink>
      </div>
    );
  }
  return (
    <form
      noValidate
      className="max-w-md space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const name = String(data.get("name") ?? "").trim();
        if (name.length < 2) {
          setErrors({ name: "Enter your name." });
          return;
        }
        setErrors({});
        accountStore.set((current) => ({ ...current, user: current.user ? { ...current.user, name } : current.user }));
        toast({ tone: "success", message: "Profile updated." });
      }}
    >
      <h2 className="font-display text-2xl font-bold">Profile</h2>
      <InputField name="name" label="Full name" defaultValue={account.user.name} autoComplete="name" error={errors.name} />
      <InputField label="Email" value={account.user.email} readOnly disabled hint="Contact support to change your email." />
      <Button type="submit">Save changes</Button>
    </form>
  );
}
