"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { filterProducts, SORT_OPTIONS } from "@/lib/data";
import { PRODUCTS } from "@/lib/data/products";
import { countActiveFilters, parseFilters } from "@/lib/filters";
import { withParam } from "@/lib/url";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { FilterPanel } from "@/components/shop/filter-panel";
import { useShopNavigation } from "@/components/shop/shop-navigation";

/** Sidebar filters: every change navigates immediately. */
export function DesktopFilters() {
  const { params, navigate, locked } = useShopNavigation();
  return <FilterPanel params={params} onChange={navigate} locked={locked} />;
}

/** Bottom sheet with a draft copy of the filters and a live result count. */
export function MobileFilterButton() {
  const { params, navigate, locked, lockedValues } = useShopNavigation();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(params);
  const active = countActiveFilters(params, locked);
  const draftCount = useMemo(
    () => filterProducts([...PRODUCTS], parseFilters({ ...Object.fromEntries(draft), ...lockedValues })).length,
    [draft, lockedValues],
  );

  return (
    <>
      <Button
        variant="secondary"
        className="lg:hidden"
        onClick={() => {
          setDraft(params);
          setOpen(true);
        }}
      >
        <SlidersHorizontal className="size-4.5" aria-hidden />
        Filters{active > 0 && ` (${active})`}
      </Button>
      <Sheet
        open={open}
        onOpenChange={setOpen}
        side="bottom"
        title="Filters"
        footer={
          <div className="grid grid-cols-[auto_1fr] gap-3">
            <Button
              variant="secondary"
              onClick={() => {
                const cleared = new URLSearchParams();
                const sort = params.get("sort");
                if (sort) cleared.set("sort", sort);
                setDraft(cleared);
              }}
            >
              Clear all
            </Button>
            <Button
              onClick={() => {
                navigate(draft);
                setOpen(false);
              }}
              disabled={draftCount === 0}
            >
              {draftCount === 0 ? "No matches" : `Show ${draftCount} result${draftCount === 1 ? "" : "s"}`}
            </Button>
          </div>
        }
      >
        <div className="px-5">
          <FilterPanel params={draft} onChange={setDraft} locked={locked} />
        </div>
      </Sheet>
    </>
  );
}

export function SortSelect() {
  const { params, navigate } = useShopNavigation();
  const value = params.get("sort") ?? "featured";
  return (
    <label className="flex items-center gap-2 text-[15px]">
      <span className="text-muted hidden sm:inline">Sort by</span>
      <span className="relative">
        <select
          value={value}
          onChange={(event) => navigate(withParam(params, "sort", event.target.value === "featured" ? null : event.target.value))}
          className="border-line-strong bg-canvas hover:border-ink focus:border-ink h-11 max-w-[150px] appearance-none truncate rounded-full border pr-9 pl-4 font-medium focus:outline-none sm:max-w-none"
          aria-label="Sort products"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <svg viewBox="0 0 16 16" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2" fill="none" aria-hidden>
          <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </label>
  );
}
