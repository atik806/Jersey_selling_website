"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useMemo, useOptimistic, useTransition, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { hrefWith } from "@/lib/url";

type ShopNavigation = {
  basePath: string;
  params: URLSearchParams;
  /** Filters fixed by the route (e.g. sport on /shop/football); hidden from the panel. */
  locked: string[];
  lockedValues: Record<string, string>;
  navigate: (next: URLSearchParams) => void;
  isPending: boolean;
};

const ShopNavigationContext = createContext<ShopNavigation | null>(null);

/**
 * Receives the current query from the server (no useSearchParams needed)
 * and navigates inside a transition so the grid can show a pending state.
 * Controls read optimistic params, so checkboxes respond before the server does.
 */
export function ShopNavigationProvider({
  basePath,
  query,
  lockedValues = {},
  children,
}: {
  basePath: string;
  query: string;
  lockedValues?: Record<string, string>;
  children: ReactNode;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const serverParams = useMemo(() => new URLSearchParams(query), [query]);
  const [params, setOptimisticParams] = useOptimistic(serverParams);
  const navigate = useCallback(
    (next: URLSearchParams) =>
      startTransition(() => {
        setOptimisticParams(next);
        router.push(hrefWith(basePath, next), { scroll: false });
      }),
    [basePath, router, setOptimisticParams],
  );
  const value = useMemo(
    () => ({ basePath, params, locked: Object.keys(lockedValues), lockedValues, navigate, isPending }),
    [basePath, params, lockedValues, navigate, isPending],
  );
  return <ShopNavigationContext.Provider value={value}>{children}</ShopNavigationContext.Provider>;
}

export function useShopNavigation() {
  const context = useContext(ShopNavigationContext);
  if (!context) throw new Error("useShopNavigation must be used inside ShopNavigationProvider");
  return context;
}

export function PendingRegion({ children, className }: { children: ReactNode; className?: string }) {
  const { isPending } = useShopNavigation();
  return (
    <div
      className={cn("transition-opacity duration-200", isPending && "pointer-events-none opacity-50", className)}
      aria-busy={isPending || undefined}
    >
      {children}
    </div>
  );
}
