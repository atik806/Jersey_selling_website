import { getBestSellers, getNewArrivals, getProducts } from "@/lib/data";
import { Hero } from "@/components/home/hero";
import { SportTiles } from "@/components/home/sport-tiles";
import { CampaignBanner } from "@/components/home/campaign-banner";
import { CustomizeFeature } from "@/components/home/customize-feature";
import { TrustStrip } from "@/components/home/trust-strip";
import { Testimonials } from "@/components/home/testimonials";
import { CommunityGallery } from "@/components/home/community-gallery";
import { ProductGrid } from "@/components/product/product-card";
import { ProductEdit } from "@/components/home/product-edit";

export default async function HomePage() {
  const [newArrivals, bestSellers, retro] = await Promise.all([
    getNewArrivals(4),
    getBestSellers(4),
    getProducts({ collection: ["Retro"] }),
  ]);
  return (
    <>
      <Hero />
      <TrustStrip className="border-line bg-surface border-b" />
      <SportTiles />

      <ProductEdit
        edits={[
          { label: "New arrivals", href: "/collections/new-arrivals", content: <ProductGrid products={newArrivals} /> },
          { label: "Best sellers", href: "/shop?sort=rating", content: <ProductGrid products={bestSellers} /> },
          { label: "The retro edit", href: "/collections/retro", content: <ProductGrid products={retro.slice(0, 4)} /> },
        ]}
      />

      <CampaignBanner />
      <CustomizeFeature />

      <Testimonials />
      <CommunityGallery />
    </>
  );
}
