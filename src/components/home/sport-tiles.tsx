import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SPORT_INFO } from "@/lib/data/catalog";
import { PRODUCTS } from "@/lib/data/products";
import { SPORTS } from "@/lib/types";
import { ProductArt } from "@/components/product/product-art";
import { SectionHeader } from "@/components/home/section-header";

const HERO_PRODUCT: Record<string, string> = {
  Football: "p01",
  Cricket: "p09",
  Basketball: "p14",
  Baseball: "p18",
  Hockey: "p21",
  Esports: "p24",
};

export function SportTiles() {
  return (
    <section className="container-page py-12 sm:py-16" aria-labelledby="sports-heading">
      <SectionHeader
        id="sports-heading"
        eyebrow="Different sports. Same obsession."
        title="Find your game."
        href="/shop"
        linkLabel="Explore all jerseys"
      />
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {SPORTS.map((sport, index) => {
          const product = PRODUCTS.find((item) => item.id === HERO_PRODUCT[sport])!;
          const count = PRODUCTS.filter((item) => item.sport === sport).length;
          return (
            <li key={sport}>
              <Link
                href={`/shop/${SPORT_INFO[sport].slug}`}
                className="sport-tile group border-line bg-surface relative block overflow-hidden border"
              >
                <span className="text-solid/60 absolute top-3 left-3 z-10 text-[10px] font-medium tracking-widest" aria-hidden>
                  0{index + 1}
                </span>
                <ProductArt
                  product={product}
                  className="aspect-[1/1.05]"
                  artClassName="p-[15%] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
                  decorative
                />
                <div className="border-line bg-canvas flex items-center justify-between gap-2 border-t px-3 py-4">
                  <div>
                    <p className="font-display text-sm font-bold">{sport}</p>
                    <p className="text-muted mt-1 text-[11px]">{count} styles</p>
                  </div>
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden
                  />
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
