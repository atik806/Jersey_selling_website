import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { getFeaturedReviews } from "@/lib/data";
import { PRODUCTS } from "@/lib/data/products";
import { Stars } from "@/components/ui/rating";
import { SectionHeader } from "@/components/home/section-header";
import { ProductArt } from "@/components/product/product-art";

export async function Testimonials() {
  const reviews = await getFeaturedReviews(3);
  // Derived from the catalog so the headline figure always matches the product pages.
  const total = PRODUCTS.reduce((sum, product) => sum + product.reviewCount, 0);
  const average = PRODUCTS.reduce((sum, product) => sum + product.rating * product.reviewCount, 0) / total;
  return (
    <section className="bg-surface py-14 sm:py-20" aria-labelledby="reviews-heading">
      <div className="container-page">
        <SectionHeader
          id="reviews-heading"
          eyebrow={`${average.toFixed(1)} average from ${total.toLocaleString("en-IN")} reviews`}
          title="Loved on match day"
        />
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.id} className="shadow-card bg-canvas flex flex-col rounded-lg p-6">
              <Stars rating={review.rating} />
              <p className="mt-4 font-semibold">“{review.title}”</p>
              <p className="text-ink-soft mt-2 flex-1 text-[15px]">{review.body}</p>
              <div className="border-line mt-5 flex items-center gap-3 border-t pt-4">
                <ProductArt product={review.product} className="size-12 shrink-0 rounded-sm" artClassName="p-0.5" decorative />
                <div className="min-w-0 text-sm">
                  <p className="flex items-center gap-1.5 font-semibold">
                    {review.author}, {review.city}
                    {review.verified && <BadgeCheck className="text-brand size-4" aria-label="Verified buyer" />}
                  </p>
                  <Link href={`/product/${review.product.slug}`} className="text-muted hover:text-ink block truncate hover:underline">
                    {review.product.name}
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
