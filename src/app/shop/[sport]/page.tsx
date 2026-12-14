import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SPORT_INFO, sportFromSlug } from "@/lib/data/catalog";
import { SPORTS } from "@/lib/types";
import type { SearchParamsRecord } from "@/lib/filters";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { ShopHeading, ShopSkeleton, ShopView } from "@/components/shop/shop-view";
import { SportPills } from "@/components/shop/sport-pills";

type Props = { params: Promise<{ sport: string }>; searchParams: Promise<SearchParamsRecord> };

export function generateStaticParams() {
  return SPORTS.map((sport) => ({ sport: SPORT_INFO[sport].slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const sport = sportFromSlug((await params).sport);
  if (!sport) return { title: "Not found" };
  return {
    title: `${sport} jerseys`,
    description: `${SPORT_INFO[sport].blurb} Shop ${sport.toLowerCase()} jerseys with delivery across Bangladesh.`,
    alternates: { canonical: `/shop/${SPORT_INFO[sport].slug}` },
  };
}

export default async function SportPage({ params, searchParams }: Props) {
  const slug = (await params).sport;
  const sport = sportFromSlug(slug);
  if (!sport) notFound();
  return (
    <div className="container-page pb-20">
      <Breadcrumbs items={[{ label: "Shop", href: "/shop" }, { label: sport }]} />
      <ShopHeading eyebrow={SPORT_INFO[sport].silhouette} title={`${sport} jerseys`} description={SPORT_INFO[sport].blurb} />
      <SportPills active={sport} />
      <Suspense fallback={<ShopSkeleton />}>
        <ShopView searchParams={searchParams} basePath={`/shop/${slug}`} locked={{ sport }} />
      </Suspense>
    </div>
  );
}
