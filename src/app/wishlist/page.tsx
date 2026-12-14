import type { Metadata } from "next";
import { WishlistView } from "@/components/account/wishlist-view";

export const metadata: Metadata = { title: "Wishlist", robots: { index: false } };

export default function WishlistPage() {
  return (
    <div className="container-page pt-8 pb-20">
      <h1 className="font-display mb-2 text-4xl font-extrabold">Wishlist</h1>
      <WishlistView />
    </div>
  );
}
