"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { ArrowDown, Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { collections, products, sports } from "@/lib/catalog";

export function ShopClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const sport = searchParams.get("sport") || "All jerseys";
  const collection = searchParams.get("collection") || "";
  const sort = searchParams.get("sort") || "featured";
  const query = searchParams.get("q") || "";
  const size = searchParams.get("size") || "";
  const [searchText, setSearchText] = useState(query);
  const [mobileFilters, setMobileFilters] = useState(false);
  function update(key: string, value: string) {
    const next = new URLSearchParams(searchParams.toString());
    if (value && value !== "All jerseys" && value !== "featured") next.set(key, value); else next.delete(key);
    router.push(`/shop${next.size ? `?${next.toString()}` : ""}`);
  }
  const filtered = useMemo(() => {
    const items = products.filter((product) => {
      const matchesText = !query || `${product.name} ${product.sport} ${product.collection} ${product.season}`.toLowerCase().includes(query.toLowerCase());
      return matchesText && (sport === "All jerseys" || product.sport === sport) && (!collection || product.collection === collection) && (!size || (product.stock[size] || 0) > 0);
    });
    if (sort === "price-asc") items.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") items.sort((a, b) => b.price - a.price);
    if (sort === "name") items.sort((a, b) => a.name.localeCompare(b.name));
    return items;
  }, [sport, collection, sort, query, size]);
  return <main className="shop-page page-shell"><div className="shop-heading"><div><span className="eyebrow accent-eyebrow">THE FULL LINEUP</span><h1>FIND YOUR <em>JERSEY.</em></h1><p>Whatever your game, there&apos;s a jersey for it.</p></div><div className="shop-count">{filtered.length.toString().padStart(2, "0")} <span>STYLES</span></div></div><div className="shop-toolbar"><div className="sport-tabs">{sports.map((entry) => <button key={entry} className={sport === entry ? "active" : ""} onClick={() => update("sport", entry)}>{entry}</button>)}</div><button className="filter-mobile-toggle" onClick={() => setMobileFilters(!mobileFilters)}><SlidersHorizontal size={17}/> Filters</button></div><div className="shop-body"><aside className={`filters ${mobileFilters ? "filters-open" : ""}`}><div className="filter-title"><span>FILTER & EXPLORE</span><SlidersHorizontal size={17}/></div><form className="filter-search" onSubmit={(event) => { event.preventDefault(); update("q", searchText.trim()); }}><Search size={16}/><input aria-label="Search jerseys" placeholder="Search jerseys..." value={searchText} onChange={(event) => setSearchText(event.target.value)}/><button aria-label="Submit search" type="submit">→</button></form><div className="filter-group"><h3>COLLECTION</h3>{collections.map((entry) => <label key={entry} className="filter-option"><input type="radio" name="collection" checked={collection === entry} onChange={() => update("collection", entry)}/><span>{entry}</span></label>)}{collection && <button className="clear-filter" onClick={() => update("collection", "")}>Clear collection <X size={13}/></button>}</div><div className="filter-group"><h3>SIZE</h3><div className="size-filter">{["S", "M", "L", "XL", "XXL"].map((entry) => <button key={entry} className={size === entry ? "active" : ""} onClick={() => update("size", size === entry ? "" : entry)}>{entry}</button>)}</div></div><div className="filter-note">All products and availability shown here are demo data.</div></aside><section className="shop-results"><div className="results-top"><p>Showing <strong>{filtered.length}</strong> {filtered.length === 1 ? "jersey" : "jerseys"}{query && <> for &ldquo;{query}&rdquo;</>}</p><label>Sort by <select value={sort} onChange={(event) => update("sort", event.target.value)}><option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name">Name: A to Z</option></select><ArrowDown size={14}/></label></div>{filtered.length ? <div className="product-grid shop-grid">{filtered.map((product, index) => <ProductCard key={product.id} product={product} index={index}/>)}</div> : <div className="empty-results"><h2>No jerseys found.</h2><p>Try another search or clear the filters to see the full lineup.</p><button className="button-dark" onClick={() => router.push("/shop")}>CLEAR FILTERS</button></div>}</section></div></main>;
}
