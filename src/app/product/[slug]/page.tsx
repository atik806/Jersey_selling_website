import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { commerceConfig, siteConfig } from "@/lib/config";
import { COLLECTION_INFO, SPORT_INFO, totalStock } from "@/lib/data/catalog";
import { PRODUCTS } from "@/lib/data/products";
import { getAllProductSlugs, getCompleteTheLook, getProduct, getRelatedProducts, getReviews } from "@/lib/data";
import { formatPrice } from "@/lib/money";
import { AccordionItem } from "@/components/ui/accordion";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Carousel } from "@/components/ui/carousel";
import { JsonLd } from "@/components/ui/json-ld";
import { SectionHeader } from "@/components/home/section-header";
import { ProductCard, ProductGrid } from "@/components/product/product-card";
import { ProductExperience } from "@/components/product/product-experience";
import { RecentlyViewed } from "@/components/product/recently-viewed";
import { ReviewsSection } from "@/components/product/reviews-section";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getAllProductSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return { title: "Jersey not found" };
  const description = `${product.description} ${formatPrice(product.price)} · ${product.customizable ? "Personalise with your name and number. " : ""}Cash on delivery across Bangladesh.`;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: { title: product.name, description, type: "website" },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const [reviews, related, completeLook] = await Promise.all([
    getReviews(product.id),
    getRelatedProducts(product),
    getCompleteTheLook(product),
  ]);

  // Adult ↔ kids version of the same design.
  const twin = PRODUCTS.find(
    (other) =>
      other.id !== product.id &&
      other.sport === product.sport &&
      other.design.base === product.design.base &&
      other.design.pattern === product.design.pattern,
  );
  const sibling = twin ? { slug: twin.slug, label: twin.audience === "Kids" ? "Also in kids' sizes" : "Also in adult sizes" } : undefined;

  const details = (
    <div className="border-line border-t">
      <AccordionItem title="Product details" defaultOpen>
        <ul className="list-disc space-y-1 pl-5">
          {product.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
          <li>
            {product.fit} · {product.season} edition
          </li>
        </ul>
      </AccordionItem>
      <AccordionItem title="Material & care">
        <p>{product.material}</p>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          {product.care.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </AccordionItem>
      <AccordionItem title="Delivery & returns">
        <p>
          Inside Dhaka: {commerceConfig.delivery.estimate.insideDhaka}, {formatPrice(commerceConfig.delivery.insideDhaka)}. Outside Dhaka:{" "}
          {commerceConfig.delivery.estimate.outsideDhaka}, {formatPrice(commerceConfig.delivery.outsideDhaka)}. Free delivery over{" "}
          {formatPrice(commerceConfig.delivery.freeOver)}.
        </p>
        <p className="mt-2">
          Return or exchange unworn, non-personalised items within {commerceConfig.returnWindowDays} days.{" "}
          <Link href="/returns" className="underline underline-offset-4">
            Returns policy
          </Link>
        </p>
      </AccordionItem>
    </div>
  );

  const url = new URL(`/product/${product.slug}`, siteConfig.url).toString();
  const inStock = totalStock(product) > 0;

  return (
    <div className="container-page pb-24 lg:pb-16">
      <Breadcrumbs
        items={[
          { label: "Shop", href: "/shop" },
          { label: product.sport, href: `/shop/${SPORT_INFO[product.sport].slug}` },
          { label: COLLECTION_INFO[product.collection].title, href: `/collections/${COLLECTION_INFO[product.collection].slug}` },
          { label: product.name },
        ]}
      />

      <ProductExperience product={product} sibling={sibling} details={details} />

      {completeLook.length > 0 && (
        <section className="border-line mt-16 border-t pt-14" aria-labelledby="look-heading">
          <SectionHeader id="look-heading" title="Complete the look" description="Pairs well with this jersey." />
          <ProductGrid products={completeLook} />
        </section>
      )}

      <ReviewsSection reviews={reviews} rating={product.rating} count={product.reviewCount} productName={product.name} />

      <section className="border-line border-t py-14" aria-labelledby="related-heading">
        <SectionHeader
          id="related-heading"
          title="You may also like"
          href={`/shop/${SPORT_INFO[product.sport].slug}`}
          linkLabel={`More ${product.sport.toLowerCase()}`}
        />
        <Carousel label="You may also like">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </Carousel>
      </section>

      <RecentlyViewed excludeId={product.id} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.description,
          sku: product.id.toUpperCase(),
          brand: { "@type": "Brand", name: product.brand },
          category: `${product.sport} jerseys`,
          color: product.color.name,
          material: product.material,
          url,
          aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviewCount },
          review: reviews.slice(0, 3).map((review) => ({
            "@type": "Review",
            author: { "@type": "Person", name: review.author },
            datePublished: review.date,
            name: review.title,
            reviewBody: review.body,
            reviewRating: { "@type": "Rating", ratingValue: review.rating, bestRating: 5 },
          })),
          offers: {
            "@type": "Offer",
            url,
            priceCurrency: siteConfig.currency,
            price: product.price,
            availability: inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
            itemCondition: "https://schema.org/NewCondition",
          },
        }}
      />
    </div>
  );
}
