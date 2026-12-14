"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useId, useMemo, useState } from "react";
import { ArrowRight, Clock, Search, TrendingUp } from "lucide-react";
import { cn } from "@/lib/cn";
import { filterProducts } from "@/lib/data";
import { PRODUCTS } from "@/lib/data/products";
import { createPersistentStore } from "@/lib/store/persistent-store";
import { useStore } from "@/lib/store/stores";
import { useUI } from "@/components/layout/ui-provider";
import { POPULAR_SEARCHES } from "@/components/layout/nav-data";
import { ProductArt } from "@/components/product/product-art";
import { Price } from "@/components/ui/price";
import { CloseIcon } from "@/components/ui/sheet";

const recentSearchStore = createPersistentStore<string[]>("kitline:recent-searches:v2", []);

export function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useUI();
  return (
    <Dialog.Root open={searchOpen} onOpenChange={setSearchOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="bg-solid/55 data-[state=open]:animate-fade-in fixed inset-0 z-[60]" />
        <Dialog.Content className="shadow-pop bg-canvas data-[state=open]:animate-fade-in fixed inset-x-0 top-0 z-[61] max-h-dvh overflow-y-auto focus:outline-none">
          <Dialog.Title className="sr-only">Search the store</Dialog.Title>
          <Dialog.Description className="sr-only">
            Type to see matching jerseys. Use the arrow keys to move through results.
          </Dialog.Description>
          {searchOpen && <SearchPanel onClose={() => setSearchOpen(false)} />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function SearchPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const recent = useStore(recentSearchStore);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(-1);
  const deferred = useDeferredValue(query);
  const listId = useId();
  const results = useMemo(() => (deferred.trim() ? filterProducts([...PRODUCTS], { q: deferred }).slice(0, 6) : []), [deferred]);

  function submit(term: string) {
    const value = term.trim();
    if (!value) return;
    recentSearchStore.set((current) => [value, ...current.filter((item) => item.toLowerCase() !== value.toLowerCase())].slice(0, 5));
    onClose();
    router.push(`/search?q=${encodeURIComponent(value)}`);
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!results.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((index) => (index <= 0 ? results.length - 1 : index - 1));
    } else if (event.key === "Enter" && active >= 0) {
      event.preventDefault();
      onClose();
      router.push(`/product/${results[active].slug}`);
    }
  }

  return (
    <div className="container-page py-5">
      <form
        role="search"
        className="flex items-center gap-3"
        onSubmit={(event) => {
          event.preventDefault();
          submit(query);
        }}
      >
        <div className="relative flex-1">
          <Search className="text-muted pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2" aria-hidden />
          <input
            autoFocus
            type="search"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
            aria-label="Search jerseys"
            placeholder="Search by sport, team style or colour"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(-1);
            }}
            onKeyDown={onKeyDown}
            className="border-line-strong bg-surface focus:border-ink focus:bg-canvas h-14 w-full rounded-full border pr-4 pl-12 text-[17px] outline-none"
          />
        </div>
        <Dialog.Close className="hover:bg-surface grid size-12 shrink-0 place-items-center rounded-full" aria-label="Close search">
          <CloseIcon />
        </Dialog.Close>
      </form>

      <div className="mx-auto max-w-5xl py-6">
        {!query.trim() ? (
          <div className="grid gap-8 sm:grid-cols-2">
            {recent.length > 0 && (
              <SuggestionList title="Recent searches" icon={<Clock className="size-4" aria-hidden />} items={recent} onPick={submit} />
            )}
            <SuggestionList
              title="Popular right now"
              icon={<TrendingUp className="size-4" aria-hidden />}
              items={POPULAR_SEARCHES}
              onPick={submit}
            />
          </div>
        ) : (
          <>
            <p className="text-muted mb-3 text-sm" aria-live="polite">
              {results.length
                ? `${results.length === 6 ? "Top" : results.length} results for “${query.trim()}”`
                : `No jerseys match “${query.trim()}”.`}
            </p>
            <ul id={listId} role="listbox" aria-label="Matching jerseys" className="grid gap-2 sm:grid-cols-2">
              {results.map((product, index) => (
                <li key={product.id} id={`${listId}-${index}`} role="option" aria-selected={active === index}>
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={onClose}
                    tabIndex={-1}
                    className={cn(
                      "hover:bg-surface flex items-center gap-4 rounded-md p-2",
                      active === index && "bg-surface ring-ink ring-2",
                    )}
                  >
                    <ProductArt product={product} className="size-18 shrink-0 rounded-sm" artClassName="p-1" decorative />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium">{product.name}</span>
                      <span className="text-muted block text-sm">
                        {product.sport} · {product.collection}
                      </span>
                    </span>
                    <Price price={product.price} compareAt={product.compareAt} size="sm" />
                  </Link>
                </li>
              ))}
            </ul>
            {results.length > 0 && (
              <button
                type="button"
                onClick={() => submit(query)}
                className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline"
              >
                View all results <ArrowRight className="size-4" aria-hidden />
              </button>
            )}
            {!results.length && (
              <div className="mt-2">
                <SuggestionList title="Try one of these" items={POPULAR_SEARCHES} onPick={submit} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function SuggestionList({
  title,
  icon,
  items,
  onPick,
}: {
  title: string;
  icon?: React.ReactNode;
  items: string[];
  onPick: (term: string) => void;
}) {
  return (
    <div>
      <p className="text-muted mb-3 flex items-center gap-2 text-sm font-semibold">
        {icon}
        {title}
      </p>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item}>
            <button
              type="button"
              onClick={() => onPick(item)}
              className="border-line hover:border-ink min-h-10 rounded-full border px-4 text-[15px]"
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
