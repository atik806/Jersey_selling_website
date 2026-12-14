"use client";

import { useSyncExternalStore } from "react";
import { createPersistentStore, type PersistentStore } from "@/lib/store/persistent-store";
import type { Address, CartLine, Order } from "@/lib/types";
import type { PromoCode } from "@/lib/config";

export type Account = { user?: { name: string; email: string }; addresses: Address[] };

export const cartStore = createPersistentStore<CartLine[]>("kitline:cart:v2", []);
export const savedForLaterStore = createPersistentStore<CartLine[]>("kitline:saved:v2", []);
export const promoStore = createPersistentStore<PromoCode | null>("kitline:promo:v2", null);
export const wishlistStore = createPersistentStore<string[]>("kitline:wishlist:v2", []);
export const ordersStore = createPersistentStore<Order[]>("kitline:orders:v2", []);
export const recentStore = createPersistentStore<string[]>("kitline:recent:v2", []);
export const accountStore = createPersistentStore<Account>("kitline:account:v2", { addresses: [] });
/** Id of the order just placed; the confirmation page clears the bag and resets this. */
export const completedOrderStore = createPersistentStore<string | null>("kitline:completed-order:v2", null);
export const bannerStore = createPersistentStore<boolean>("kitline:demo-banner-dismissed", false);

export function useStore<T>(store: PersistentStore<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, store.getServer);
}

const noop = () => () => {};

/** False during SSR and hydration, true afterwards. Use to avoid flashing empty states for stored data. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

export function toggleWishlist(productId: string): boolean {
  let added = false;
  wishlistStore.set((current) => {
    added = !current.includes(productId);
    return added ? [productId, ...current] : current.filter((id) => id !== productId);
  });
  return added;
}

export function rememberViewed(productId: string) {
  recentStore.set((current) => [productId, ...current.filter((id) => id !== productId)].slice(0, 12));
}
