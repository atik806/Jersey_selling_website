"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, UserRound } from "lucide-react";
import { cn } from "@/lib/cn";
import { cartStore, useHydrated, useStore, wishlistStore } from "@/lib/store/stores";
import { PRODUCTS } from "@/lib/data/products";
import { useUI } from "@/components/layout/ui-provider";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { SearchOverlay } from "@/components/layout/search-overlay";
import { MiniCart } from "@/components/layout/mini-cart";
import { ProductArt } from "@/components/product/product-art";
import { COLLECTION_LINKS, PRIMARY_NAV, SHOP_BY_LINKS, SPORT_LINKS } from "@/components/layout/nav-data";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";

const FEATURED = PRODUCTS.find((product) => product.slug === "heritage-98-retro") ?? PRODUCTS[0];

export function SiteHeader() {
  const [compact, setCompact] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setCartOpen, setSearchOpen } = useUI();
  const hydrated = useHydrated();
  const cart = useStore(cartStore);
  const wishlist = useStore(wishlistStore);
  const cartCount = hydrated ? cart.reduce((sum, line) => sum + line.quantity, 0) : 0;
  const wishlistCount = hydrated ? wishlist.length : 0;
  const megaRef = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMegaOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      if (!megaRef.current?.contains(event.target as Node)) setMegaOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [megaOpen]);

  const openMega = () => {
    window.clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setMegaOpen(false), 140);
  };
  const closeMega = () => setMegaOpen(false);

  return (
    <>
      <header
        className={cn(
          "bg-canvas/95 sticky top-0 z-40 border-b backdrop-blur transition-[border-color,box-shadow] duration-200",
          compact ? "border-line shadow-[0_1px_12px_rgb(15_17_21/0.06)]" : "border-transparent",
        )}
      >
        <div
          className={cn(
            "container-page grid grid-cols-[1fr_auto_1fr] items-center gap-4 transition-[height] duration-200 lg:grid-cols-[auto_1fr_auto]",
            compact ? "h-15" : "h-[72px]",
          )}
        >
          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              className="hover:bg-surface -ml-2 grid size-11 place-items-center rounded-full"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="size-6" aria-hidden />
            </button>
            <button
              type="button"
              className="hover:bg-surface grid size-11 place-items-center rounded-full"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="size-5.5" aria-hidden />
            </button>
          </div>

          <Logo className="justify-self-center lg:justify-self-start" />

          <nav aria-label="Main" className="hidden justify-center lg:flex">
            <ul className="flex items-center gap-1">
              <li ref={megaRef} onMouseEnter={openMega} onMouseLeave={scheduleClose} className="static">
                <button
                  type="button"
                  className={cn(
                    "hover:bg-surface flex h-11 items-center gap-1 rounded-sm px-3 text-xs font-semibold transition-colors",
                    megaOpen && "bg-surface",
                  )}
                  aria-expanded={megaOpen}
                  aria-controls="mega-menu"
                  onClick={() => setMegaOpen((open) => !open)}
                >
                  Shop
                  <ChevronDown className={cn("size-4 transition-transform", megaOpen && "rotate-180")} aria-hidden />
                </button>
                <div
                  id="mega-menu"
                  hidden={!megaOpen}
                  className="border-line shadow-pop bg-canvas absolute inset-x-0 top-full border-t"
                  onMouseEnter={openMega}
                  onMouseLeave={scheduleClose}
                >
                  <div className="container-page grid grid-cols-[1.4fr_1fr_1fr_1.1fr] gap-10 py-9">
                    <div>
                      <p className="text-muted mb-4 text-xs font-semibold tracking-wider uppercase">Shop by sport</p>
                      <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
                        {SPORT_LINKS.map((link) => (
                          <li key={link.href}>
                            <Link href={link.href} onClick={closeMega} className="group hover:bg-surface -mx-2.5 block rounded-md p-2.5">
                              <span className="block font-semibold group-hover:underline">{link.label}</span>
                              <span className="text-muted block text-sm">{link.description}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <MegaColumn title="Collections" links={COLLECTION_LINKS} onNavigate={closeMega} />
                    <MegaColumn title="Shop by" links={SHOP_BY_LINKS} onNavigate={closeMega} />
                    <Link href={`/product/${FEATURED.slug}`} onClick={closeMega} className="group relative overflow-hidden rounded-lg">
                      <ProductArt
                        product={FEATURED}
                        className="aspect-[4/3.4]"
                        artClassName="p-6 transition-transform duration-300 group-hover:scale-[1.03]"
                        decorative
                      />
                      <div className="from-solid/80 absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent p-4 text-white">
                        <p className="text-xs font-semibold tracking-wider uppercase opacity-80">Retro edit</p>
                        <p className="font-display text-lg font-bold">{FEATURED.name}</p>
                      </div>
                    </Link>
                  </div>
                </div>
              </li>
              {PRIMARY_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "hover:bg-surface flex h-11 items-center rounded-sm px-3 text-xs font-semibold transition-colors",
                      item.highlight && "text-sale",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-end gap-0.5">
            <button
              type="button"
              className="border-line text-muted hover:border-ink-soft bg-surface hidden h-10 items-center gap-2 rounded-sm border px-3 text-xs transition-colors lg:flex"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="size-4.5" aria-hidden />
              <span>Search jerseys</span>
            </button>
            <div className="hidden lg:block">
              <ThemeToggle />
            </div>
            <Link href="/account" className="hover:bg-surface hidden size-11 place-items-center rounded-full sm:grid" aria-label="Account">
              <UserRound className="size-5.5" aria-hidden />
            </Link>
            <Link
              href="/wishlist"
              className="hover:bg-surface relative grid size-11 place-items-center rounded-full"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <Heart className="size-5.5" aria-hidden />
              <CountBubble count={wishlistCount} />
            </Link>
            <button
              type="button"
              className="hover:bg-surface relative -mr-2 grid size-11 place-items-center rounded-full"
              aria-label={`Bag, ${cartCount} items`}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag className="size-5.5" aria-hidden />
              <CountBubble count={cartCount} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={mobileOpen} onOpenChange={setMobileOpen} />
      <SearchOverlay />
      <MiniCart />
    </>
  );
}

function MegaColumn({ title, links, onNavigate }: { title: string; links: { label: string; href: string }[]; onNavigate: () => void }) {
  return (
    <div>
      <p className="text-muted mb-4 text-xs font-semibold tracking-wider uppercase">{title}</p>
      <ul className="space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} onClick={onNavigate} className="block py-1.5 text-[15px] hover:underline">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CountBubble({ count }: { count: number }) {
  if (!count) return null;
  return (
    <span
      className="bg-solid absolute top-1 right-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 text-[11px] leading-none font-bold text-white"
      aria-hidden
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}
