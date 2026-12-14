"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { COLOR_FAMILIES } from "@/lib/data/catalog";
import { formatPrice } from "@/lib/money";
import { toggleListParam, withParam } from "@/lib/url";
import { AUDIENCES, COLLECTIONS, KIDS_SIZES, SIZES, SPORTS } from "@/lib/types";
import { Checkbox } from "@/components/ui/field";

export const PRICE_RANGE = { min: 1000, max: 4000, step: 100 };

type PanelProps = {
  params: URLSearchParams;
  onChange: (next: URLSearchParams) => void;
  locked: string[];
};

/** All shop filters. Controlled by URLSearchParams so desktop (instant) and mobile (draft) share it. */
export function FilterPanel({ params, onChange, locked }: PanelProps) {
  const list = (key: string) => (params.get(key) ?? "").split(",").filter(Boolean);
  const toggle = (key: string, value: string) => onChange(toggleListParam(params, key, value));
  const flag = (key: string) => params.get(key) === "1";

  return (
    <div className="divide-line border-line divide-y border-y">
      {!locked.includes("sport") && (
        <FilterGroup title="Sport" count={list("sport").length}>
          {SPORTS.map((sport) => (
            <Checkbox key={sport} label={sport} checked={list("sport").includes(sport)} onChange={() => toggle("sport", sport)} />
          ))}
        </FilterGroup>
      )}
      {!locked.includes("collection") && (
        <FilterGroup title="Collection" count={list("collection").length}>
          {COLLECTIONS.map((collection) => (
            <Checkbox
              key={collection}
              label={collection}
              checked={list("collection").includes(collection)}
              onChange={() => toggle("collection", collection)}
            />
          ))}
        </FilterGroup>
      )}
      <FilterGroup title="Size" count={list("size").length}>
        <div className="grid grid-cols-4 gap-2">
          {[...SIZES, ...KIDS_SIZES].map((size) => {
            const active = list("size").includes(size);
            return (
              <button
                key={size}
                type="button"
                aria-pressed={active}
                onClick={() => toggle("size", size)}
                className={cn(
                  "h-10 rounded-sm border text-sm font-medium transition-colors",
                  active ? "border-ink bg-solid text-white" : "border-line-strong hover:border-ink",
                )}
              >
                {size}
              </button>
            );
          })}
        </div>
      </FilterGroup>
      <FilterGroup title="Colour" count={list("color").length}>
        <div className="grid grid-cols-5 gap-x-2 gap-y-3">
          {COLOR_FAMILIES.map((color) => {
            const active = list("color").includes(color.name);
            return (
              <button
                key={color.name}
                type="button"
                aria-pressed={active}
                aria-label={color.name}
                title={color.name}
                onClick={() => toggle("color", color.name)}
                className="text-muted flex flex-col items-center gap-1 text-[12px]"
              >
                <span
                  className={cn(
                    "size-8 rounded-full ring-1 ring-black/15 transition-shadow ring-inset",
                    active && "shadow-[0_0_0_2px_var(--color-canvas),0_0_0_4px_var(--color-ink)]",
                  )}
                  style={{ background: color.hex }}
                />
                <span aria-hidden>{color.name}</span>
              </button>
            );
          })}
        </div>
      </FilterGroup>
      <FilterGroup title="Price" count={params.get("min") || params.get("max") ? 1 : 0}>
        {/* Keyed on the URL values so "Clear all" resets the draft slider. */}
        <PriceRange
          key={`${params.get("min")}-${params.get("max")}`}
          min={Number(params.get("min")) || PRICE_RANGE.min}
          max={Number(params.get("max")) || PRICE_RANGE.max}
          onCommit={(min, max) => {
            let next = withParam(params, "min", min > PRICE_RANGE.min ? String(min) : null);
            next = withParam(next, "max", max < PRICE_RANGE.max ? String(max) : null);
            onChange(next);
          }}
        />
      </FilterGroup>
      <FilterGroup title="Audience" count={list("audience").length}>
        {AUDIENCES.map((audience) => (
          <Checkbox
            key={audience}
            label={audience}
            checked={list("audience").includes(audience)}
            onChange={() => toggle("audience", audience)}
          />
        ))}
      </FilterGroup>
      <FilterGroup title="Availability & offers" count={["inStock", "custom", "sale"].filter(flag).length}>
        <Checkbox
          label="In stock only"
          checked={flag("inStock")}
          onChange={() => onChange(withParam(params, "inStock", flag("inStock") ? null : "1"))}
        />
        <Checkbox
          label="Customizable"
          checked={flag("custom")}
          onChange={() => onChange(withParam(params, "custom", flag("custom") ? null : "1"))}
        />
        <Checkbox label="On sale" checked={flag("sale")} onChange={() => onChange(withParam(params, "sale", flag("sale") ? null : "1"))} />
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ title, count, children }: { title: string; count: number; children: React.ReactNode }) {
  return (
    <details className="group py-1" open>
      <summary className="flex min-h-12 list-none items-center justify-between font-semibold">
        <span>
          {title}
          {count > 0 && <span className="bg-solid ml-2 rounded-full px-2 py-0.5 text-xs text-white">{count}</span>}
        </span>
        <svg viewBox="0 0 16 16" className="size-4 transition-transform group-open:rotate-180" fill="none" aria-hidden>
          <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="flex flex-col gap-1 pb-4">{children}</div>
    </details>
  );
}

function PriceRange({ min, max, onCommit }: { min: number; max: number; onCommit: (min: number, max: number) => void }) {
  const [low, setLow] = useState(min);
  const [high, setHigh] = useState(max);

  const span = PRICE_RANGE.max - PRICE_RANGE.min;
  const left = ((low - PRICE_RANGE.min) / span) * 100;
  const right = ((high - PRICE_RANGE.min) / span) * 100;
  const commit = () => onCommit(low, high);

  return (
    <div className="px-1 pt-2">
      <div className="relative h-6">
        <div className="bg-line absolute top-1/2 h-1 w-full -translate-y-1/2 rounded-full" />
        <div className="bg-solid absolute top-1/2 h-1 -translate-y-1/2 rounded-full" style={{ left: `${left}%`, right: `${100 - right}%` }} />
        <input
          type="range"
          className="range-dual"
          min={PRICE_RANGE.min}
          max={PRICE_RANGE.max}
          step={PRICE_RANGE.step}
          value={low}
          aria-label="Minimum price"
          aria-valuetext={formatPrice(low)}
          onChange={(event) => setLow(Math.min(Number(event.target.value), high - PRICE_RANGE.step))}
          onPointerUp={commit}
          onKeyUp={commit}
        />
        <input
          type="range"
          className="range-dual"
          min={PRICE_RANGE.min}
          max={PRICE_RANGE.max}
          step={PRICE_RANGE.step}
          value={high}
          aria-label="Maximum price"
          aria-valuetext={formatPrice(high)}
          onChange={(event) => setHigh(Math.max(Number(event.target.value), low + PRICE_RANGE.step))}
          onPointerUp={commit}
          onKeyUp={commit}
        />
      </div>
      <div className="mt-3 flex justify-between text-sm tabular-nums">
        <span>{formatPrice(low)}</span>
        <span>
          {formatPrice(high)}
          {high >= PRICE_RANGE.max && "+"}
        </span>
      </div>
    </div>
  );
}
