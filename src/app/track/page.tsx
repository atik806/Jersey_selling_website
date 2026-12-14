import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { TrackOrder } from "@/components/account/track-order";

export const metadata: Metadata = { title: "Track your order", description: "Check the delivery status of your KITLINE order." };

export default function TrackPage() {
  return (
    <div className="container-page pb-20">
      <Breadcrumbs items={[{ label: "Track order" }]} />
      <h1 className="font-display text-4xl font-extrabold">Track your order</h1>
      <p className="text-muted mt-3 mb-8 max-w-xl text-[17px]">
        Enter the order number from your confirmation and the mobile number you used at checkout.
      </p>
      <TrackOrder />
    </div>
  );
}
