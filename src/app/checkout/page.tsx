import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CheckoutView } from "@/components/checkout/checkout-view";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="container-page pt-6 pb-20">
      <Link href="/cart" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium hover:underline">
        <ArrowLeft className="size-4" aria-hidden /> Back to bag
      </Link>
      <h1 className="font-display mt-2 mb-8 text-4xl font-extrabold">Checkout</h1>
      <CheckoutView />
    </div>
  );
}
