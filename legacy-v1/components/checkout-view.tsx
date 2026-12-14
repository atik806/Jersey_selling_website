"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import { useStore } from "@/components/store-provider";
import { formatPrice, products, storeConfig } from "@/lib/catalog";

export function CheckoutView() {
  const { ready, cart, placeOrder } = useStore();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  if (!ready) return <main className="page-shell state-page"><p>Loading checkout...</p></main>;
  const subtotal = cart.reduce((sum, item) => { const product = products.find((entry) => entry.id === item.productId); return sum + (product ? product.price + (item.name || item.number ? storeConfig.customizationPrice : 0) : 0) * item.quantity; }, 0);
  const shipping = subtotal >= storeConfig.freeShippingOver ? 0 : storeConfig.shipping;
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!cart.length || submitting) return;
    const data = new FormData(event.currentTarget);
    setSubmitting(true);
    const order = placeOrder({ customer: String(data.get("customer") || ""), email: String(data.get("email") || ""), phone: String(data.get("phone") || ""), address: String(data.get("address") || ""), city: String(data.get("city") || "") });
    router.push(`/order/${order.id}`);
  }
  return <main className="page-shell checkout-page"><div className="inner-page-heading"><span className="eyebrow accent-eyebrow">ONE STEP AWAY</span><h1>CHECKOUT<span>.</span></h1><p>Place a browser-only demo order. No payment will be taken.</p></div>{!cart.length ? <div className="empty-cart"><h2>Your bag is empty.</h2><Link className="button-dark" href="/shop">SHOP JERSEYS <ArrowRight size={18}/></Link></div> : <div className="checkout-layout"><form id="checkout-form" onSubmit={submit} className="checkout-form"><Link className="back-link" href="/cart"><ArrowLeft size={16}/> Back to bag</Link><div className="demo-alert"><LockKeyhole size={20}/><div><strong>DEMO CHECKOUT</strong><p>This form saves an order in your browser only. No payment, email, shipping, or inventory update occurs.</p></div></div><h2>CONTACT INFORMATION</h2><div className="form-grid"><label className="full">Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label><label className="full">Full name<input name="customer" autoComplete="name" required placeholder="Your full name"/></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" required placeholder="01XXXXXXXXX"/></label><label>City<input name="city" autoComplete="address-level2" required placeholder="Dhaka"/></label><label className="full">Delivery address<input name="address" autoComplete="street-address" required placeholder="Street address, area, postal code"/></label></div><h2>DELIVERY METHOD</h2><div className="delivery-option"><div className="radio-dot"/><div><strong>Demo standard delivery</strong><span>Illustrative Bangladesh delivery · 3–5 business days</span></div><strong>{shipping ? formatPrice(shipping) : "FREE"}</strong></div><button disabled={submitting} className="button-dark checkout-submit" type="submit">{submitting ? "PLACING DEMO ORDER..." : "PLACE DEMO ORDER"}<ArrowRight size={19}/></button></form><aside className="checkout-summary"><h2>YOUR ORDER <span>({cart.reduce((sum, item) => sum + item.quantity, 0)})</span></h2>{cart.map((item) => { const product = products.find((entry) => entry.id === item.productId); if (!product) return null; return <div className="checkout-item" key={item.key}><div className="checkout-item-art" style={{ backgroundColor: product.palette.background }}><span>{item.quantity}</span><div className="mini-jersey">✦</div></div><div><strong>{product.name}</strong><small>{item.size}{item.name ? ` · ${item.name}` : ""}{item.number ? ` #${item.number}` : ""}</small></div><strong>{formatPrice((product.price + (item.name || item.number ? storeConfig.customizationPrice : 0)) * item.quantity)}</strong></div>; })}<div className="checkout-totals"><div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><div><span>Shipping</span><strong>{shipping ? formatPrice(shipping) : "FREE"}</strong></div><div><span>Total</span><strong>{formatPrice(subtotal + shipping)}</strong></div></div><p>Prices and delivery charges are demo values.</p></aside></div>}</main>;
}
