"use client";

import { useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page flex flex-col items-center py-24 text-center">
      <p className="text-error text-sm font-semibold">Something went wrong</p>
      <h1 className="font-display mt-2 text-4xl font-extrabold">We dropped the ball.</h1>
      <p className="text-muted mt-3 max-w-md text-[17px]">
        An unexpected error stopped this page from loading. Your bag is safe — try again, or head back to the shop.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button onClick={() => retry()} size="lg">
          <RotateCcw className="size-4.5" aria-hidden /> Try again
        </Button>
        <ButtonLink href="/shop" variant="secondary" size="lg">
          Go to shop
        </ButtonLink>
      </div>
    </div>
  );
}
