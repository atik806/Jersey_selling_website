import type { Metadata } from "next";
import { PRODUCTS } from "@/lib/data/products";
import { ContentPage, ProseSection } from "@/components/layout/content-page";
import { ProductArt } from "@/components/product/product-art";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "About us",
  description: "KITLINE designs original jerseys for every sport, made for fans across Bangladesh.",
};

const STATS = [
  { value: "6", label: "sports covered" },
  { value: "30+", label: "original designs" },
  { value: "64", label: "districts delivered to" },
  { value: "4.7★", label: "average rating" },
];

export default function AboutPage() {
  const showcase = ["p02", "p09", "p14"].map((id) => PRODUCTS.find((product) => product.id === id)!);
  return (
    <ContentPage
      title="About KITLINE"
      intro="We make jerseys for people who play, watch and live their sport — from the gully cricket match to the stadium stands."
    >
      <div className="grid grid-cols-3 gap-3">
        {showcase.map((product) => (
          <ProductArt key={product.id} product={product} className="aspect-[4/5] rounded-lg" artClassName="p-[10%]" />
        ))}
      </div>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {STATS.map((stat) => (
          <li key={stat.label} className="bg-surface rounded-lg p-5 text-center">
            <p className="font-display text-3xl font-extrabold">{stat.value}</p>
            <p className="text-muted text-sm">{stat.label}</p>
          </li>
        ))}
      </ul>
      <ProseSection title="Original designs, never knock-offs">
        <p>
          Every KITLINE jersey is designed in-house. We take inspiration from the history of each sport — terrace hoops, cricket whites,
          hardwood throwbacks — and create our own kits. We don&apos;t sell counterfeit or unlicensed team merchandise.
        </p>
      </ProseSection>
      <ProseSection title="Made to be worn hard">
        <p>
          Our fabrics are chosen for Bangladesh&apos;s climate: light, breathable and quick-drying. Names and numbers are heat-pressed to
          survive many washes, and every order is quality-checked before it ships.
        </p>
      </ProseSection>
      <ProseSection title="Delivered across Bangladesh">
        <p>From Dhaka to Panchagarh, we deliver to every district with cash on delivery available everywhere.</p>
      </ProseSection>
      <ButtonLink href="/shop" size="lg">
        Shop the collection
      </ButtonLink>
    </ContentPage>
  );
}
