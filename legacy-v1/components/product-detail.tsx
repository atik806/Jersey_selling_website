"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, ChevronRight, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { JerseyArt } from "@/components/jersey-art";
import { useStore } from "@/components/store-provider";
import { formatPrice, storeConfig, type Product } from "@/lib/catalog";

export function ProductDetail({ product }: { product: Product }) {
  const [size, setSize] = useState("");
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [added, setAdded] = useState(false);
  const [error, setError] = useState("");
  const { addItem, cart } = useStore();
  const router = useRouter();
  const customized = Boolean(name.trim() || number.trim());
  const displayPrice = product.price + (customized ? storeConfig.customizationPrice : 0);
  function addToCart() {
    if (!size) { setError("Choose a size to continue."); return; }
    if ((product.stock[size] || 0) < 1) { setError("That size is currently unavailable."); return; }
    if (cart.filter((item) => item.productId === product.id && item.size === size).reduce((sum, item) => sum + item.quantity, 0) >= product.stock[size]) { setError("You have added all available demo stock for this size."); return; }
    if (number && !/^\d{1,2}$/.test(number)) { setError("Use one or two digits for the number."); return; }
    setError("");
    addItem({ productId: product.id, size, name: name.trim().toUpperCase() || undefined, number: number || undefined });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 3500);
  }
  return <main className="product-page page-shell"><div className="breadcrumbs"><Link href="/">Home</Link><ChevronRight size={14}/><Link href="/shop">Shop</Link><ChevronRight size={14}/><Link href={`/shop?sport=${product.sport}`}>{product.sport}</Link><ChevronRight size={14}/><span>{product.name}</span></div><div className="product-layout"><div className="detail-visuals"><div className="detail-main-art" style={{ backgroundColor: product.palette.background }}>{product.badge && <span className="product-badge">{product.badge}</span>}<JerseyArt product={product}/><span className="visual-caption">DEMO PRODUCT ILLUSTRATION · FRONT VIEW</span></div><div className="detail-thumbs"><div style={{ backgroundColor: product.palette.background }}><JerseyArt product={product}/></div><div className="detail-fabric"><span>MADE FOR<br/>THE GAME.</span></div></div></div><div className="detail-info"><span className="eyebrow accent-eyebrow">{product.sport.toUpperCase()} / {product.collection.toUpperCase()}</span><h1>{product.name}</h1><p className="detail-subtitle">{product.season} EDITION · {product.fit.toUpperCase()}</p><div className="detail-price">{formatPrice(displayPrice)} {product.compareAt && <del>{formatPrice(product.compareAt)}</del>}</div><p className="detail-description">{product.description}</p><div className="detail-divider"/><div className="size-heading"><strong>SELECT SIZE</strong><a href="#size-guide">Size guide ↗</a></div><div className="size-options">{Object.entries(product.stock).map(([entry, stock]) => <button key={entry} type="button" disabled={stock < 1} aria-pressed={size === entry} className={size === entry ? "selected" : ""} onClick={() => { setSize(entry); setError(""); }}>{entry}</button>)}</div><p className="stock-note">{size ? `${product.stock[size]} available in ${size} · demo stock` : "Select a size to check availability"}</p>{product.customizable && <div className="custom-section"><div className="custom-heading"><span>CUSTOMIZE YOUR JERSEY</span><small>+{formatPrice(storeConfig.customizationPrice)} when used</small></div><div className="custom-inputs"><label>NAME <input maxLength={12} placeholder="Your name" value={name} onChange={(event) => setName(event.target.value.replace(/[^a-zA-Z ]/g, ""))}/></label><label>NUMBER <input maxLength={2} inputMode="numeric" placeholder="00" value={number} onChange={(event) => setNumber(event.target.value.replace(/\D/g, ""))}/></label></div><p>Up to 12 letters and a 1–2 digit number. Preview and production details are illustrative.</p></div>}{error && <p className="form-error" role="alert">{error}</p>}<button className="add-cart-button" onClick={addToCart}>{added ? <><Check size={20}/> ADDED TO BAG</> : <>ADD TO BAG — {formatPrice(displayPrice)} <ArrowRight size={21}/></>}</button>{added && <button className="view-cart-link" onClick={() => router.push("/cart")}>View your bag <ArrowRight size={15}/></button>}<div className="product-perks"><div><Truck size={20}/><span>Demo delivery in Bangladesh<br/><small>Free over {formatPrice(storeConfig.freeShippingOver)}</small></span></div><div><RotateCcw size={20}/><span>Easy returns concept<br/><small>Review policy before launch</small></span></div><div><ShieldCheck size={20}/><span>Frontend demo checkout<br/><small>No payment is collected</small></span></div></div><div id="size-guide" className="detail-accordion"><h3>SIZE & FIT</h3><p>{product.fit}. This demo size guide is illustrative; replace with supplier measurements before accepting real orders.</p><div className="size-table"><span>SIZE</span><span>S</span><span>M</span><span>L</span><span>XL</span><span>XXL</span><span>CHEST (CM)</span><span>90</span><span>98</span><span>106</span><span>114</span><span>122</span></div></div></div></div></main>;
}
