import Link from "next/link";
import { SearchX } from "lucide-react";
import { getProducts, PAGE_SIZE } from "@/lib/data";
import { formatPrice } from "@/lib/money";
import { parseFilters, toSearchParams, type SearchParamsRecord } from "@/lib/filters";
import { hrefWith, toggleListParam, withParam } from "@/lib/url";
import { ProductGrid, ProductCardSkeleton } from "@/components/product/product-card";
import { ButtonLink } from "@/components/ui/button";
import { DesktopFilters, MobileFilterButton, SortSelect } from "@/components/shop/filter-controls";
import { PendingRegion, ShopNavigationProvider } from "@/components/shop/shop-navigation";
import { SPORT_LINKS } from "@/components/layout/nav-data";

type ShopViewProps = {
  searchParams: Promise<SearchParamsRecord>;
  basePath: string;
  /** Route-level filters, e.g. { sport: "Football" } on /shop/football. */
  locked?: Record<string, string>;
};

export async function ShopView({ searchParams, basePath, locked = {} }: ShopViewProps) {
  const raw = await searchParams;
  const params = toSearchParams(raw);
  for (const key of Object.keys(locked)) params.delete(key);
  const filters = parseFilters({ ...raw, ...locked });
  const products = await getProducts(filters);
  const visible = products.slice(0, filters.page * PAGE_SIZE);
  const chips = activeChips(params);

  return (
    <ShopNavigationProvider basePath={basePath} query={params.toString()} lockedValues={locked}>
      <div className="border-line bg-canvas/95 sticky top-15 z-30 -mx-4 mb-6 flex items-center justify-between gap-3 border-y px-4 py-3 backdrop-blur md:-mx-6 md:px-6 lg:static lg:mx-0 lg:border-0 lg:bg-transparent lg:px-0 lg:py-0">
        <p className="text-muted min-w-0 text-[15px] whitespace-nowrap" aria-live="polite">
          <span className="text-ink font-semibold">{products.length}</span> {products.length === 1 ? "jersey" : "jerseys"}
          {filters.q && (
            <>
              {" "}
              for “<span className="text-ink">{filters.q}</span>”
            </>
          )}
        </p>
        <div className="flex min-w-0 items-center gap-2">
          <MobileFilterButton />
          <SortSelect />
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto pr-2 pb-6">
            <DesktopFilters />
          </div>
        </aside>

        <div className="min-w-0">
          {chips.length > 0 && (
            <ul className="mb-6 flex flex-wrap items-center gap-2" aria-label="Active filters">
              {chips.map((chip) => (
                <li key={chip.key}>
                  <Link
                    href={hrefWith(basePath, chip.remove)}
                    scroll={false}
                    className="bg-surface hover:bg-surface-2 inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium"
                    aria-label={`Remove filter ${chip.label}`}
                  >
                    {chip.label}
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" aria-hidden>
                      <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={hrefWith(basePath, params.get("sort") ? new URLSearchParams({ sort: params.get("sort")! }) : new URLSearchParams())}
                  scroll={false}
                  className="inline-flex min-h-9 items-center px-2 text-sm font-semibold underline underline-offset-4"
                >
                  Clear all
                </Link>
              </li>
            </ul>
          )}

          <PendingRegion>
            {products.length === 0 ? (
              <EmptyResults query={filters.q} basePath={basePath} hasFilters={chips.length > 0} />
            ) : (
              <>
                <ProductGrid products={visible} className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 2xl:grid-cols-4" />
                <div className="mt-12 flex flex-col items-center gap-4">
                  <p className="text-muted text-sm">
                    Showing {visible.length} of {products.length}
                  </p>
                  <div className="bg-line h-1 w-48 overflow-hidden rounded-full" aria-hidden>
                    <div className="bg-solid h-full" style={{ width: `${(visible.length / products.length) * 100}%` }} />
                  </div>
                  {visible.length < products.length && (
                    <ButtonLink
                      href={hrefWith(basePath, withParam(params, "page", String(filters.page + 1)))}
                      scroll={false}
                      variant="secondary"
                      size="lg"
                    >
                      Load more
                    </ButtonLink>
                  )}
                </div>
              </>
            )}
          </PendingRegion>
        </div>
      </div>
    </ShopNavigationProvider>
  );
}

type Chip = { key: string; label: string; remove: URLSearchParams };

function activeChips(params: URLSearchParams): Chip[] {
  const chips: Chip[] = [];
  for (const key of ["sport", "collection", "audience", "size", "color"]) {
    for (const value of (params.get(key) ?? "").split(",").filter(Boolean)) {
      chips.push({ key: `${key}-${value}`, label: key === "size" ? `Size ${value}` : value, remove: toggleListParam(params, key, value) });
    }
  }
  if (params.get("min") || params.get("max")) {
    const min = Number(params.get("min")) || 1000;
    const max = Number(params.get("max")) || 4000;
    let remove = withParam(params, "min", null);
    remove = withParam(remove, "max", null);
    chips.push({ key: "price", label: `${formatPrice(min)} – ${formatPrice(max)}`, remove });
  }
  const flags: Record<string, string> = { inStock: "In stock", custom: "Customizable", sale: "On sale" };
  for (const [key, label] of Object.entries(flags)) {
    if (params.get(key) === "1") chips.push({ key, label, remove: withParam(params, key, null) });
  }
  if (params.get("q")) chips.push({ key: "q", label: `“${params.get("q")}”`, remove: withParam(params, "q", null) });
  return chips;
}

function EmptyResults({ query, basePath, hasFilters }: { query?: string; basePath: string; hasFilters: boolean }) {
  return (
    <div className="bg-surface flex flex-col items-center rounded-lg px-6 py-16 text-center">
      <span className="bg-canvas grid size-16 place-items-center rounded-full">
        <SearchX className="size-7" aria-hidden />
      </span>
      <h2 className="font-display mt-5 text-2xl font-bold">{query ? `No jerseys match “${query}”` : "No jerseys match these filters"}</h2>
      <p className="text-muted mt-2 max-w-md">
        {hasFilters
          ? "Try removing a filter or two, or browse a sport below."
          : "Check the spelling or try a broader term like “football” or “retro”."}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-2">
        {hasFilters && (
          <ButtonLink href={basePath} variant="primary">
            Clear filters
          </ButtonLink>
        )}
        {SPORT_LINKS.slice(0, 4).map((link) => (
          <ButtonLink key={link.href} href={link.href} variant="secondary">
            {link.label}
          </ButtonLink>
        ))}
      </div>
    </div>
  );
}

export function ShopSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading jerseys">
      <div className="mb-6 flex items-center justify-between">
        <div className="skeleton h-5 w-28 rounded-sm" />
        <div className="skeleton h-11 w-44 rounded-full" />
      </div>
      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        <div className="hidden space-y-4 lg:block">
          {Array.from({ length: 6 }, (_, index) => (
            <div key={index} className="skeleton h-10 rounded-sm" />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 2xl:grid-cols-4">
          {Array.from({ length: 6 }, (_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function ShopHeading({ title, description, eyebrow }: { title: string; description?: string; eyebrow?: string }) {
  return (
    <div className="pt-2 pb-6 sm:pb-8">
      {eyebrow && <p className="text-brand mb-2 text-sm font-semibold">{eyebrow}</p>}
      <h1 className="font-display text-4xl font-extrabold sm:text-5xl">{title}</h1>
      {description && <p className="text-muted mt-3 max-w-2xl text-[17px]">{description}</p>}
    </div>
  );
}
