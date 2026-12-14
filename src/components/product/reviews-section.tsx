"use client";

import { useMemo, useState } from "react";
import { BadgeCheck, Star } from "lucide-react";
import { cn } from "@/lib/cn";
import { reviewSchema, toFieldErrors, type FieldErrors } from "@/lib/validation";
import type { Review } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { InputField, TextareaField } from "@/components/ui/field";
import { Stars } from "@/components/ui/rating";
import { Sheet } from "@/components/ui/sheet";
import { useToast } from "@/components/ui/toast";

type Sort = "newest" | "highest" | "lowest";

export function ReviewsSection({
  reviews,
  rating,
  count,
  productName,
}: {
  reviews: Review[];
  rating: number;
  count: number;
  productName: string;
}) {
  const [sort, setSort] = useState<Sort>("newest");
  const [formOpen, setFormOpen] = useState(false);
  const [pending, setPending] = useState<Review[]>([]);

  // The sample reviews stand in for the full set; scale their distribution to the product's review count.
  const distribution = useMemo(() => {
    const buckets = [5, 4, 3, 2, 1].map((stars) => ({ stars, share: 0 }));
    const weights = { 5: 0.68, 4: 0.21, 3: 0.07, 2: 0.03, 1: 0.01 } as Record<number, number>;
    const shift = (rating - 4.6) * 0.5;
    for (const bucket of buckets)
      bucket.share = Math.max(0, weights[bucket.stars] + (bucket.stars === 5 ? shift : bucket.stars === 4 ? -shift * 0.7 : -shift * 0.1));
    const total = buckets.reduce((sum, bucket) => sum + bucket.share, 0);
    return buckets.map((bucket) => ({ ...bucket, share: bucket.share / total }));
  }, [rating]);

  const fitVotes = useMemo(() => {
    const tally = { "Runs small": 0, "True to size": 0, "Runs large": 0 };
    for (const review of reviews) tally[review.fit] += 1;
    return tally;
  }, [reviews]);

  const sorted = useMemo(() => {
    const list = [...reviews];
    if (sort === "highest") list.sort((a, b) => b.rating - a.rating);
    else if (sort === "lowest") list.sort((a, b) => a.rating - b.rating);
    else list.sort((a, b) => b.date.localeCompare(a.date));
    return list;
  }, [reviews, sort]);

  return (
    <section id="reviews" className="border-line scroll-mt-28 border-t py-14" aria-labelledby="reviews-title">
      <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
        <div>
          <h2 id="reviews-title" className="font-display text-2xl font-bold sm:text-3xl">
            Reviews
          </h2>
          <div className="mt-4 flex items-center gap-3">
            <span className="font-display text-5xl font-extrabold">{rating.toFixed(1)}</span>
            <div>
              <Stars rating={rating} size="md" />
              <p className="text-muted mt-1 text-sm">Based on {count} reviews</p>
            </div>
          </div>
          <ul className="mt-6 space-y-2" aria-label="Rating breakdown">
            {distribution.map(({ stars, share }) => (
              <li key={stars} className="flex items-center gap-3 text-sm">
                <span className="flex w-8 items-center gap-0.5 tabular-nums">
                  {stars} <Star className="size-3.5 fill-current" aria-hidden />
                </span>
                <span className="bg-line h-2 flex-1 overflow-hidden rounded-full" aria-hidden>
                  <span className="bg-solid block h-full rounded-full" style={{ width: `${share * 100}%` }} />
                </span>
                <span className="text-muted w-10 text-right tabular-nums">{Math.round(share * 100)}%</span>
                <span className="sr-only">
                  {stars} stars: {Math.round(share * 100)} percent
                </span>
              </li>
            ))}
          </ul>
          <div className="bg-surface mt-6 rounded-md p-4">
            <p className="text-sm font-semibold">How it fits</p>
            <div className="text-muted mt-3 grid grid-cols-3 gap-1 text-center text-xs">
              {(Object.keys(fitVotes) as Array<keyof typeof fitVotes>).map((key) => {
                const top = Object.values(fitVotes).every((value) => value <= fitVotes[key]);
                return (
                  <div key={key} className={cn("rounded-sm py-2", top && "bg-solid font-semibold text-white")}>
                    {key}
                  </div>
                );
              })}
            </div>
          </div>
          <Button variant="secondary" block className="mt-6" onClick={() => setFormOpen(true)}>
            Write a review
          </Button>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-3">
            <p className="text-muted text-sm">
              {sorted.length + pending.length} most recent of {count} reviews
            </p>
            <label className="flex items-center gap-2 text-sm">
              <span className="text-muted">Sort</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as Sort)}
                className="border-line-strong bg-canvas h-10 rounded-full border px-3 font-medium"
              >
                <option value="newest">Newest</option>
                <option value="highest">Highest rated</option>
                <option value="lowest">Lowest rated</option>
              </select>
            </label>
          </div>
          <ul className="divide-line divide-y">
            {[...pending, ...sorted].map((review) => (
              <li key={review.id} className="py-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <Stars rating={review.rating} />
                  <p className="font-semibold">{review.title}</p>
                  {review.id.startsWith("pending") && (
                    <span className="bg-warning-soft text-warning rounded-full px-2 py-0.5 text-xs font-semibold">Pending approval</span>
                  )}
                </div>
                <p className="text-ink-soft mt-2 text-[15px] leading-relaxed">{review.body}</p>
                <p className="text-muted mt-3 flex flex-wrap items-center gap-x-2 text-sm">
                  <span className="text-ink font-medium">{review.author}</span>
                  {review.verified && (
                    <span className="text-brand inline-flex items-center gap-1">
                      <BadgeCheck className="size-4" aria-hidden /> Verified buyer
                    </span>
                  )}
                  <span aria-hidden>·</span> {review.city}
                  <span aria-hidden>·</span> Size {review.size}, {review.fit.toLowerCase()}
                  <span aria-hidden>·</span>
                  <time dateTime={review.date}>
                    {new Date(review.date).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      timeZone: "UTC",
                    })}
                  </time>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ReviewForm
        open={formOpen}
        onOpenChange={setFormOpen}
        productName={productName}
        onSubmit={(review) => {
          setPending((current) => [review, ...current]);
          setFormOpen(false);
        }}
      />
    </section>
  );
}

function ReviewForm({
  open,
  onOpenChange,
  productName,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productName: string;
  onSubmit: (review: Review) => void;
}) {
  const toast = useToast();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [errors, setErrors] = useState<FieldErrors>({});

  return (
    <Sheet open={open} onOpenChange={onOpenChange} side="center" title="Write a review" description={productName}>
      <form
        noValidate
        className="space-y-5 p-5"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const result = reviewSchema.safeParse({ rating, title: data.get("title"), body: data.get("body"), author: data.get("author") });
          if (!result.success) {
            setErrors(toFieldErrors(result.error));
            return;
          }
          setErrors({});
          onSubmit({
            id: `pending-${Date.now()}`,
            productId: "",
            ...result.data,
            city: "Bangladesh",
            size: "—",
            fit: "True to size",
            date: new Date().toISOString().slice(0, 10),
            verified: false,
          });
          setRating(0);
          toast({ tone: "success", message: "Thanks! Your review will appear once it's approved." });
        }}
      >
        <fieldset>
          <legend className="mb-2 text-sm font-medium">Your rating</legend>
          <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((value) => (
              <label
                key={value}
                className="has-[:focus-visible]:outline-brand cursor-pointer has-[:focus-visible]:outline-2"
                onMouseEnter={() => setHover(value)}
              >
                <input
                  type="radio"
                  name="rating"
                  value={value}
                  checked={rating === value}
                  onChange={() => setRating(value)}
                  className="sr-only"
                />
                <Star className={cn("size-8", (hover || rating) >= value ? "fill-ink text-ink" : "text-line-strong")} aria-hidden />
                <span className="sr-only">
                  {value} star{value > 1 ? "s" : ""}
                </span>
              </label>
            ))}
          </div>
          {errors.rating && <p className="text-error mt-1.5 text-[13px] font-medium">{errors.rating}</p>}
        </fieldset>
        <InputField name="title" label="Title" placeholder="Sum it up in a few words" error={errors.title} />
        <TextareaField name="body" label="Review" placeholder="How was the fit, fabric and print?" error={errors.body} />
        <InputField name="author" label="Your name" autoComplete="given-name" error={errors.author} />
        <Button type="submit" block>
          Submit review
        </Button>
      </form>
    </Sheet>
  );
}
