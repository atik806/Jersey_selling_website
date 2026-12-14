"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { addLine } from "@/lib/cart";
import { findProduct } from "@/lib/data/catalog";
import { cartStore } from "@/lib/store/stores";
import type { Customization, Product, Size } from "@/lib/types";
import { useToast } from "@/components/ui/toast";

type UIContextValue = {
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  addToCart: (product: Product, size: Size, quantity?: number, customization?: Customization, options?: { openCart?: boolean }) => boolean;
};

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const toast = useToast();

  const addToCart = useCallback<UIContextValue["addToCart"]>(
    (product, size, quantity = 1, customization, options = {}) => {
      const result = addLine(cartStore.get(), product, size, quantity, customization);
      if (result.added === 0) {
        toast({
          tone: "error",
          message:
            result.reason === "out-of-stock"
              ? `Size ${size} is sold out.`
              : `You already have all available stock of size ${size} in your bag.`,
        });
        return false;
      }
      cartStore.set(result.lines);
      if (result.reason === "limit") {
        toast({ message: `Only ${result.added} more available in size ${size} — added to your bag.` });
      }
      if (options.openCart !== false) setCartOpen(true);
      else toast({ tone: "success", message: `${findProduct(product.id)?.name ?? "Item"} added to your bag.` });
      return true;
    },
    [toast],
  );

  const value = useMemo(() => ({ cartOpen, setCartOpen, searchOpen, setSearchOpen, addToCart }), [cartOpen, searchOpen, addToCart]);
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) throw new Error("useUI must be used inside UIProvider");
  return context;
}
