"use client";

import { useState } from "react";
import { Smartphone } from "lucide-react";
import { formatPrice } from "@/lib/money";
import { paymentLabel } from "@/lib/orders";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";

/**
 * Stand-in for a payment provider's hosted page. A real integration would
 * redirect to bKash/Nagad/the card gateway and confirm the payment via a
 * server-side webhook — never on the client.
 */
export function SimulatedPayment({
  open,
  method,
  amount,
  onOpenChange,
  onSuccess,
  onFailure,
}: {
  open: boolean;
  method: string;
  amount: number;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
  onFailure: (message: string) => void;
}) {
  const [processing, setProcessing] = useState(false);
  const label = paymentLabel(method);

  function run(outcome: "success" | "failure") {
    setProcessing(true);
    window.setTimeout(() => {
      setProcessing(false);
      if (outcome === "success") onSuccess();
      else onFailure(`${label} declined the payment. Your bag is saved — try again or choose cash on delivery.`);
    }, 900);
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => !processing && onOpenChange(next)}
      side="center"
      title={`${label} payment`}
      description="Simulated payment screen — no money moves."
    >
      <div className="flex flex-col items-center gap-4 p-6 text-center">
        <span className="bg-info-soft text-info grid size-16 place-items-center rounded-full">
          <Smartphone className="size-7" aria-hidden />
        </span>
        <p className="text-muted text-[15px]">
          In a live store you would approve this payment on {label}&apos;s secure page. Choose an outcome to continue the demo.
        </p>
        <p className="font-display text-3xl font-extrabold tabular-nums">{formatPrice(amount)}</p>
        <div className="grid w-full gap-2 sm:grid-cols-2">
          <Button variant="secondary" disabled={processing} onClick={() => run("failure")}>
            Simulate failed payment
          </Button>
          <Button loading={processing} loadingText="Processing…" onClick={() => run("success")}>
            Simulate successful payment
          </Button>
        </div>
      </div>
    </Sheet>
  );
}
