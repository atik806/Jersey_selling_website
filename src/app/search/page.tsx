import type { Metadata } from "next";
import { Suspense } from "react";
import type { SearchParamsRecord } from "@/lib/filters";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ShopHeading, ShopSkeleton, ShopView } from "@/components/shop/shop-view";

export const metadata: Metadata = { title: "Search", robots: { index: false, follow: true } };

export default function SearchPage({ searchParams }: { searchParams: Promise<SearchParamsRecord> }) {
  return (
    <div className="container-page pb-20">
      <Breadcrumbs items={[{ label: "Search results" }]} />
      <ShopHeading title="Search results" />
      <Suspense fallback={<ShopSkeleton />}>
        <ShopView searchParams={searchParams} basePath="/search" />
      </Suspense>
    </div>
  );
}
