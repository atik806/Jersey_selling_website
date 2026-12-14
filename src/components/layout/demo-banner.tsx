"use client";

import { Info } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { bannerStore, useHydrated, useStore } from "@/lib/store/stores";
import { CloseIcon } from "@/components/ui/sheet";

/** The single place the site explains that it is a demo. Controlled by siteConfig.demoMode. */
export function DemoBanner() {
  const dismissed = useStore(bannerStore);
  const hydrated = useHydrated();
  if (!siteConfig.demoMode || !hydrated || dismissed) return null;
  return (
    <div className="border-line bg-surface text-muted border-b">
      <div className="container-page flex items-center gap-3 py-1 text-[11px]">
        <Info className="size-4 shrink-0" aria-hidden />
        <p className="min-w-0 flex-1">
          <strong className="font-semibold">Demo store.</strong> Products are fictional and checkout is simulated — no payment is taken and
          nothing ships.
        </p>
        <button
          type="button"
          className="hover:bg-info/10 grid size-9 shrink-0 place-items-center rounded-full"
          aria-label="Dismiss demo notice"
          onClick={() => bannerStore.set(true)}
        >
          <CloseIcon className="size-4" />
        </button>
      </div>
    </div>
  );
}
