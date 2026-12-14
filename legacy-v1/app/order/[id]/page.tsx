import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderView } from "@/components/order-view";
export const metadata: Metadata = { title: "Demo Order" };
async function OrderFromParams({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; return <OrderView id={id}/>; }
export default function OrderPage({ params }: { params: Promise<{ id: string }> }) { return <Suspense fallback={<main className="page-shell state-page">Loading order...</main>}><OrderFromParams params={params}/></Suspense>; }
