import type { Product, Review } from "@/lib/types";

const AUTHORS = [
  ["Tanvir H.", "Dhaka"],
  ["Nusrat J.", "Chattogram"],
  ["Arif R.", "Sylhet"],
  ["Farhana K.", "Dhaka"],
  ["Sakib A.", "Rajshahi"],
  ["Mehedi H.", "Khulna"],
  ["Riya S.", "Gazipur"],
  ["Imran M.", "Cumilla"],
  ["Sadia T.", "Dhaka"],
  ["Rafiq U.", "Bogura"],
  ["Maliha N.", "Narayanganj"],
  ["Zubair C.", "Barishal"],
] as const;

const TEMPLATES: Array<Pick<Review, "rating" | "title" | "body" | "fit">> = [
  {
    rating: 5,
    title: "Better than expected",
    body: "The fabric feels premium and the colours are exactly like the photos. Washed it twice and the print still looks new.",
    fit: "True to size",
  },
  {
    rating: 5,
    title: "Perfect for match day",
    body: "Wore it to the stadium and got asked where I bought it three times. Breathes well even in the heat.",
    fit: "True to size",
  },
  {
    rating: 4,
    title: "Great jersey, size up if unsure",
    body: "Quality is excellent and stitching is neat. It's a little snug across the chest, so I'd go one size up for a relaxed look.",
    fit: "Runs small",
  },
  {
    rating: 5,
    title: "Customisation came out sharp",
    body: "Name and number were perfectly aligned and the letters feel durable. Delivery to my door took two days.",
    fit: "True to size",
  },
  {
    rating: 4,
    title: "Comfortable and light",
    body: "Very light and quick-drying. I use it for weekend games. Only wish it came in one more colour.",
    fit: "True to size",
  },
  {
    rating: 3,
    title: "Nice design, roomy cut",
    body: "Design is lovely but the fit is quite loose on me. Exchange was easy though, and the smaller size fits well.",
    fit: "Runs large",
  },
  {
    rating: 5,
    title: "Gift was a hit",
    body: "Bought this for my brother's birthday. Packaging was neat and the jersey looks fantastic in person.",
    fit: "True to size",
  },
  {
    rating: 4,
    title: "Solid quality for the price",
    body: "Much better than the jerseys I've bought at local markets. Colours haven't faded after several washes.",
    fit: "True to size",
  },
];

function hash(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic demo reviews (3–6 per product) so server and client render identically. */
export function buildReviews(product: Product): Review[] {
  const seed = hash(product.id);
  const count = 3 + (seed % 4);
  const sizes = Object.keys(product.stock);
  return Array.from({ length: count }, (_, index) => {
    const template = TEMPLATES[(seed + index * 3) % TEMPLATES.length];
    const [author, city] = AUTHORS[(seed + index * 5) % AUTHORS.length];
    const day = 1 + ((seed >>> (index + 1)) % 27);
    const month = 1 + ((seed + index) % 9);
    return {
      id: `${product.id}-r${index + 1}`,
      productId: product.id,
      author,
      city,
      ...template,
      size: sizes[(seed + index) % sizes.length],
      date: `2026-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
      verified: index % 4 !== 3,
    };
  }).sort((a, b) => b.date.localeCompare(a.date));
}
