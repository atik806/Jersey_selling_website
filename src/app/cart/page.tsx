import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = { title: "Your bag", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="container-page pt-8 pb-20">
      <h1 className="font-display mb-8 text-4xl font-extrabold">Your bag</h1>
      <CartView />
    </div>
  );
}
