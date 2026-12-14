import { SORT_OPTIONS, type ProductFilters, type SortOption } from "@/lib/data";
import { COLOR_FAMILIES } from "@/lib/data/catalog";
import { AUDIENCES, COLLECTIONS, KIDS_SIZES, SIZES, SPORTS, type Size } from "@/lib/types";

export type SearchParamsRecord = Record<string, string | string[] | undefined>;

/** Multi-value filters are stored comma-separated in the URL: ?sport=Football,Cricket */
function list<T extends string>(value: string | string[] | undefined, allowed: readonly T[]): T[] {
  const raw = Array.isArray(value) ? value.join(",") : (value ?? "");
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter((item): item is T => (allowed as readonly string[]).includes(item));
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function number(value: string | string[] | undefined): number | undefined {
  const parsed = Number(first(value));
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

export function parseFilters(params: SearchParamsRecord): ProductFilters & { page: number } {
  const sort = first(params.sort);
  return {
    q: first(params.q)?.trim() || undefined,
    sport: list(params.sport, SPORTS),
    collection: list(params.collection, COLLECTIONS),
    audience: list(params.audience, AUDIENCES),
    size: list<Size>(params.size, [...SIZES, ...KIDS_SIZES]),
    color: list(
      params.color,
      COLOR_FAMILIES.map((color) => color.name),
    ),
    minPrice: number(params.min),
    maxPrice: number(params.max),
    inStock: first(params.inStock) === "1",
    customizable: first(params.custom) === "1",
    onSale: first(params.sale) === "1",
    sort: SORT_OPTIONS.some((option) => option.value === sort) ? (sort as SortOption) : "featured",
    page: Math.max(1, Math.floor(number(params.page) ?? 1)),
  };
}

/** URL keys for each filter, so chips and controls agree. */
export const FILTER_KEYS = {
  sport: "sport",
  collection: "collection",
  audience: "audience",
  size: "size",
  color: "color",
} as const;

export function countActiveFilters(params: URLSearchParams, locked: string[] = []): number {
  let count = 0;
  for (const key of ["sport", "collection", "audience", "size", "color"]) {
    if (locked.includes(key)) continue;
    count += (params.get(key) ?? "").split(",").filter(Boolean).length;
  }
  for (const key of ["inStock", "custom", "sale"]) if (params.get(key) === "1") count += 1;
  if (params.get("min") || params.get("max")) count += 1;
  return count;
}

export function toSearchParams(params: SearchParamsRecord): URLSearchParams {
  const result = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined) continue;
    result.set(key, Array.isArray(value) ? value.join(",") : value);
  }
  return result;
}
