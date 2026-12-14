"use client";

import { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { products, storeConfig } from "@/lib/catalog";

export type CartItem = { key: string; productId: string; size: string; quantity: number; name?: string; number?: string };
export type DemoOrder = { id: string; createdAt: string; email: string; customer: string; address: string; city: string; phone: string; items: CartItem[]; subtotal: number; shipping: number; total: number; status: "Demo order placed" };

type StoreContextValue = {
  ready: boolean;
  cart: CartItem[];
  orders: DemoOrder[];
  addItem: (item: Omit<CartItem, "key" | "quantity">) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  placeOrder: (details: Pick<DemoOrder, "email" | "customer" | "address" | "city" | "phone">) => DemoOrder;
};

const StoreContext = createContext<StoreContextValue | null>(null);
const CART_KEY = "kitline-demo-cart-v1";
const ORDERS_KEY = "kitline-demo-orders-v1";

function readStored<T>(key: string, fallback: T): T {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback; }
  catch { return fallback; }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const ready = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [cart, setCart] = useState<CartItem[]>(() => typeof window === "undefined" ? [] : readStored(CART_KEY, []));
  const [orders, setOrders] = useState<DemoOrder[]>(() => typeof window === "undefined" ? [] : readStored(ORDERS_KEY, []));
  useEffect(() => { if (ready) localStorage.setItem(CART_KEY, JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); }, [orders, ready]);

  const value = useMemo<StoreContextValue>(() => ({
    ready, cart, orders,
    addItem: (item) => {
      const key = [item.productId, item.size, item.name || "", item.number || ""].join("|");
      setCart((current) => {
        const stock = products.find((entry) => entry.id === item.productId)?.stock[item.size] || 0;
        const inCart = current.filter((line) => line.productId === item.productId && line.size === item.size).reduce((sum, line) => sum + line.quantity, 0);
        if (inCart >= stock) return current;
        const existing = current.find((line) => line.key === key);
        if (existing) return current.map((line) => line.key === key ? { ...line, quantity: line.quantity + 1 } : line);
        return [...current, { ...item, key, quantity: 1 }];
      });
    },
    updateQuantity: (key, quantity) => setCart((current) => current.map((item) => item.key === key ? { ...item, quantity: Math.max(1, quantity) } : item)),
    removeItem: (key) => setCart((current) => current.filter((item) => item.key !== key)),
    clearCart: () => setCart([]),
    placeOrder: (details) => {
      const subtotal = cart.reduce((sum, item) => {
        const product = products.find((entry) => entry.id === item.productId);
        return sum + (product ? product.price + (item.name || item.number ? storeConfig.customizationPrice : 0) : 0) * item.quantity;
      }, 0);
      const shipping = subtotal >= storeConfig.freeShippingOver ? 0 : storeConfig.shipping;
      const order: DemoOrder = { ...details, id: `KL-${Date.now().toString(36).toUpperCase()}`, createdAt: new Date().toISOString(), items: cart, subtotal, shipping, total: subtotal + shipping, status: "Demo order placed" };
      setOrders((current) => [order, ...current]);
      setCart([]);
      return order;
    },
  }), [ready, cart, orders]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used inside StoreProvider");
  return context;
}
