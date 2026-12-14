"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useStore } from "@/components/store-provider";
import { formatPrice, products } from "@/lib/catalog";

export function OrderView({ id }: { id: string }) {
  const { ready, orders } = useStore();
  if (!ready) return <main className="page-shell state-page">Loading order...</main>;
  const order = orders.find((item) => item.id === id);
  if (!order) return <main className="page-shell state-page"><h1>Order not found.</h1><p>Demo orders live only in this browser. They disappear if you clear its storage.</p><Link className="button-dark" href="/shop">BACK TO SHOP <ArrowRight size={18}/></Link></main>;
  return <main className="page-shell order-page"><div className="order-success-icon"><Check size={34}/></div><span className="eyebrow accent-eyebrow">DEMO ORDER PLACED</span><h1>THANK YOU,<br/><em>{order.customer.split(" ")[0].toUpperCase()}.</em></h1><p className="order-intro">Your concept order is saved in this browser. No payment was collected, no email was sent, and no package will be shipped.</p><div className="order-reference"><div><span>ORDER NUMBER</span><strong>{order.id}</strong></div><div><span>DATE</span><strong>{new Date(order.createdAt).toLocaleDateString("en-BD", { dateStyle: "medium" })}</strong></div><div><span>STATUS</span><strong>{order.status}</strong></div></div><div className="order-details-grid"><section><h2>ORDER ITEMS</h2>{order.items.map((item) => { const product = products.find((entry) => entry.id === item.productId); return product ? <div className="order-item" key={item.key}><div><strong>{product.name}</strong><small>Size {item.size} · Qty {item.quantity}{item.name ? ` · ${item.name}` : ""}{item.number ? ` #${item.number}` : ""}</small></div><strong>{formatPrice((product.price + (item.name || item.number ? 400 : 0)) * item.quantity)}</strong></div> : null; })}<div className="order-total"><span>Demo total</span><strong>{formatPrice(order.total)}</strong></div></section><section><h2>DELIVERY DETAILS</h2><p>{order.customer}<br/>{order.address}<br/>{order.city}, Bangladesh<br/>{order.phone}<br/>{order.email}</p></section></div><div className="order-actions"><Link className="button-dark" href="/shop">KEEP EXPLORING <ArrowRight size={18}/></Link><Link className="button-outline" href="/account">VIEW DEMO ORDERS</Link></div></main>;
}
