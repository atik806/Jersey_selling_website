import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ShopHeading, ShopSkeleton, ShopView } from "@/components/shop/shop-view";
import { SportPills } from "@/components/shop/sport-pills";
import type { SearchParamsRecord } from "@/lib/filters";

export const metadata: Metadata = {
  title: "Shop all jerseys",
  description: "Browse football, cricket, basketball, baseball, hockey and esports jerseys. Filter by size, colour, price and more.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage({ searchParams }: { searchParams: Promise<SearchParamsRecord> }) {
  return (
    <div className="container-page pb-20">
      <Breadcrumbs items={[{ label: "Shop" }]} />
      <ShopHeading title="All jerseys" description="Every sport, every era. Personalise most styles with your name and number." />
      <SportPills />
      <Suspense fallback={<ShopSkeleton />}>
        <ShopView searchParams={searchParams} basePath="/shop" />
      </Suspense>
    </div>
  );
}
