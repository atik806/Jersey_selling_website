import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderConfirmation } from "@/components/account/order-confirmation";

export const metadata: Metadata = { title: "Order confirmation", robots: { index: false } };

// Orders live in the browser, so the id is read at request time inside Suspense.
async function OrderFromParams({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <OrderConfirmation id={decodeURIComponent(id)} />;
}

export default function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <div className="container-page pt-8 pb-20">
      <Suspense fallback={<div className="skeleton h-96 rounded-lg" aria-busy="true" aria-label="Loading order" />}>
        <OrderFromParams params={params} />
      </Suspense>
    </div>
  );
}
