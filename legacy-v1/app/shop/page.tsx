import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/shop-client";

export const metadata: Metadata = { title: "Shop All Jerseys", description: "Explore football, cricket, basketball, retro, and custom jersey concepts." };
export default function ShopPage() { return <Suspense fallback={<main className="page-shell state-page">Loading jerseys...</main>}><ShopClient/></Suspense>; }
