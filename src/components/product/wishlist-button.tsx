"use client";

import { Heart } from "lucide-react";
import { cn } from "@/lib/cn";
import { toggleWishlist, useHydrated, useStore, wishlistStore } from "@/lib/store/stores";
import { useToast } from "@/components/ui/toast";

export function WishlistButton({
  productId,
  productName,
  variant = "overlay",
  className,
}: {
  productId: string;
  productName: string;
  variant?: "overlay" | "outline";
  className?: string;
}) {
  const wishlist = useStore(wishlistStore);
  const hydrated = useHydrated();
  const toast = useToast();
  const saved = hydrated && wishlist.includes(productId);

  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={saved ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`}
      onClick={() => {
        const added = toggleWishlist(productId);
        toast({ message: added ? "Saved to your wishlist." : "Removed from your wishlist." });
      }}
      className={cn(
        "grid place-items-center rounded-full transition-colors",
        variant === "overlay"
          ? "shadow-card bg-canvas/90 hover:bg-canvas size-10 backdrop-blur"
          : "border-line-strong hover:border-ink size-13 border",
        className,
      )}
    >
      <Heart className={cn("size-5 transition-colors", saved ? "fill-sale text-sale" : "text-ink")} aria-hidden />
    </button>
  );
}
