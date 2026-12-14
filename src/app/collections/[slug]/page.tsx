import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { COLLECTION_INFO, collectionFromSlug } from "@/lib/data/catalog";
import { COLLECTIONS } from "@/lib/types";
import type { SearchParamsRecord } from "@/lib/filters";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ShopHeading, ShopSkeleton, ShopView } from "@/components/shop/shop-view";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<SearchParamsRecord> };

export function generateStaticParams() {
  return COLLECTIONS.map((collection) => ({ slug: COLLECTION_INFO[collection].slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const collection = collectionFromSlug((await params).slug);
  if (!collection) return { title: "Not found" };
  const info = COLLECTION_INFO[collection];
  return { title: info.title, description: info.description, alternates: { canonical: `/collections/${info.slug}` } };
}

export default async function CollectionPage({ params, searchParams }: Props) {
  const slug = (await params).slug;
  const collection = collectionFromSlug(slug);
  if (!collection) notFound();
  const info = COLLECTION_INFO[collection];
  return (
    <div className="container-page pb-20">
      <Breadcrumbs items={[{ label: "Collections", href: "/shop" }, { label: info.title }]} />
      <ShopHeading eyebrow="Collection" title={info.title} description={info.description} />
      <Suspense fallback={<ShopSkeleton />}>
        <ShopView searchParams={searchParams} basePath={`/collections/${slug}`} locked={{ collection }} />
      </Suspense>
    </div>
  );
}
