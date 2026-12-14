"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import { ArrowUpRight, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useStore } from "@/components/store-provider";

const links = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop?sport=Football", label: "Football" },
  { href: "/shop?sport=Cricket", label: "Cricket" },
  { href: "/shop?collection=Retro", label: "Retro" },
  { href: "/shop?collection=Custom", label: "Custom" },
];

function NavLinks({ pathname }: { pathname?: string }) {
  return <>{links.map((link) => <Link key={link.label} className={pathname === "/shop" && link.href === "/shop" ? "nav-active" : ""} href={link.href}>{link.label}</Link>)}</>;
}

// usePathname suspends while prerendering dynamic routes, so keep it in this leaf behind Suspense.
function ActiveNavLinks() {
  return <NavLinks pathname={usePathname()}/>;
}

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { cart, ready } = useStore();
  const router = useRouter();
  const count = ready ? cart.reduce((sum, item) => sum + item.quantity, 0) : 0;
  return (
    <>
      <div className="announcement"><span>DEMO STORE · NO REAL PAYMENTS</span><span className="announcement-center">Every jersey tells a story. Find yours.</span><Link href="/shop">Explore the collection <ArrowUpRight size={13}/></Link></div>
      <header className="site-header">
        <div className="header-inner page-shell">
          <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMobileOpen(true)}><Menu size={24}/></button>
          <Link href="/" className="brand" aria-label="Kitline home"><span className="brand-mark">K<span>✳</span></span><span>KITLINE<span className="brand-dot">.</span></span></Link>
          <nav className="desktop-nav" aria-label="Main navigation"><Suspense fallback={<NavLinks/>}><ActiveNavLinks/></Suspense></nav>
          <div className="header-actions">
            <button className="icon-button" aria-label="Search jerseys" onClick={() => setSearchOpen((value) => !value)}><Search size={21}/></button>
            <Link className="icon-button account-link" href="/account" aria-label="My demo orders"><UserRound size={21}/></Link>
            <Link className="icon-button cart-icon" href="/cart" aria-label={`Cart, ${count} items`}><ShoppingBag size={21}/>{count > 0 && <span className="cart-count">{count}</span>}</Link>
          </div>
        </div>
        {searchOpen && <form className="header-search page-shell" onSubmit={(event) => { event.preventDefault(); router.push(`/shop?q=${encodeURIComponent(query)}`); setSearchOpen(false); }}><Search size={20}/><input autoFocus aria-label="Search products" placeholder="Search jerseys, sports, collections..." value={query} onChange={(event) => setQuery(event.target.value)} /><button type="submit">SEARCH <ArrowUpRight size={17}/></button></form>}
      </header>
      {mobileOpen && <div className="mobile-overlay" role="dialog" aria-modal="true" aria-label="Navigation menu"><div className="mobile-panel"><div className="mobile-panel-head"><span className="brand">KITLINE<span className="brand-dot">.</span></span><button className="icon-button" aria-label="Close menu" onClick={() => setMobileOpen(false)}><X/></button></div><nav>{links.map((link) => <Link key={link.label} href={link.href} onClick={() => setMobileOpen(false)}>{link.label}<ArrowUpRight size={19}/></Link>)}</nav><p>Made for the moments that move you.</p></div></div>}
    </>
  );
}
