import { PRODUCTS } from "@/lib/data/products";
import { buildReviews } from "@/lib/data/reviews";
import { colorFamily, isInStock, productsBySlug } from "@/lib/data/catalog";
import type { Audience, Collection, Product, Review, Size, Sport } from "@/lib/types";

/*
 * Async data API. Pages and Server Components read the catalog only through
 * these functions; replace their bodies with API calls to connect a backend.
 */

export type SortOption = "featured" | "newest" | "price-asc" | "price-desc" | "rating";

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
];

export type ProductFilters = {
  q?: string;
  sport?: Sport[];
  collection?: Collection[];
  audience?: Audience[];
  size?: Size[];
  color?: string[];
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
  customizable?: boolean;
  onSale?: boolean;
  sort?: SortOption;
};

export const PAGE_SIZE = 12;

function matchesQuery(product: Product, q: string): boolean {
  const haystack = [product.name, product.sport, product.collection, product.season, product.brand, product.color.name, ...product.tags]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

function featuredScore(product: Product): number {
  return (product.bestSeller ? 3 : 0) + (product.isNew ? 2 : 0) + product.rating;
}

export function filterProducts(products: Product[], filters: ProductFilters): Product[] {
  const result = products.filter((product) => {
    if (filters.q && !matchesQuery(product, filters.q)) return false;
    if (filters.sport?.length && !filters.sport.includes(product.sport)) return false;
    if (filters.collection?.length && !filters.collection.includes(product.collection)) return false;
    if (filters.audience?.length && !filters.audience.includes(product.audience)) return false;
    if (filters.size?.length && !filters.size.some((size) => (product.stock[size] ?? 0) > 0)) return false;
    if (filters.color?.length && !filters.color.includes(colorFamily(product))) return false;
    if (filters.minPrice !== undefined && product.price < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && product.price > filters.maxPrice) return false;
    if (filters.inStock && !isInStock(product)) return false;
    if (filters.customizable && !product.customizable) return false;
    if (filters.onSale && !product.compareAt) return false;
    return true;
  });

  const sorters: Record<SortOption, (a: Product, b: Product) => number> = {
    featured: (a, b) => featuredScore(b) - featuredScore(a),
    newest: (a, b) => b.releasedAt.localeCompare(a.releasedAt),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
  };
  return result.sort(sorters[filters.sort ?? "featured"]);
}

export async function getProducts(filters: ProductFilters = {}): Promise<Product[]> {
  return filterProducts([...PRODUCTS], filters);
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return productsBySlug.get(slug);
}

export async function getAllProductSlugs(): Promise<string[]> {
  return PRODUCTS.map((product) => product.slug);
}

export async function getReviews(productId: string): Promise<Review[]> {
  const product = PRODUCTS.find((entry) => entry.id === productId);
  return product ? buildReviews(product) : [];
}

export async function searchProducts(q: string, limit = 6): Promise<Product[]> {
  return filterProducts([...PRODUCTS], { q }).slice(0, limit);
}

/** Same sport first, then same collection, excluding the product itself. */
export async function getRelatedProducts(product: Product, limit = 8): Promise<Product[]> {
  const score = (other: Product) =>
    (other.sport === product.sport ? 2 : 0) + (other.collection === product.collection ? 1 : 0) + other.rating / 10;
  return PRODUCTS.filter((other) => other.id !== product.id && other.audience !== "Kids")
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

/** Products in a different sport or collection that share the colour story. */
export async function getCompleteTheLook(product: Product, limit = 4): Promise<Product[]> {
  const family = colorFamily(product);
  return PRODUCTS.filter((other) => other.id !== product.id && colorFamily(other) === family)
    .concat(PRODUCTS.filter((other) => other.id !== product.id && other.collection === "Training"))
    .filter((item, index, list) => list.findIndex((entry) => entry.id === item.id) === index)
    .slice(0, limit);
}

export async function getNewArrivals(limit = 8): Promise<Product[]> {
  return filterProducts([...PRODUCTS], { sort: "newest" })
    .filter((p) => p.audience !== "Kids")
    .slice(0, limit);
}

/** Flagged best sellers, topped up with the top-rated adult jerseys so grids fill complete rows. */
export async function getBestSellers(limit = 8): Promise<Product[]> {
  const flagged = PRODUCTS.filter((product) => product.bestSeller);
  const topUp = filterProducts(
    PRODUCTS.filter((product) => !product.bestSeller && product.audience !== "Kids"),
    { sort: "rating" },
  );
  return [...flagged, ...topUp].slice(0, limit);
}

/** One glowing review per popular product, never repeating the same words twice on the page. */
export async function getFeaturedReviews(limit = 6): Promise<Array<Review & { product: Product }>> {
  const seen = new Set<string>();
  const picked: Array<Review & { product: Product }> = [];
  const popular = [...PRODUCTS].sort((a, b) => b.reviewCount - a.reviewCount);
  for (const minRating of [5, 4]) {
    for (const product of popular) {
      if (picked.length >= limit) return picked;
      if (picked.some((entry) => entry.product.id === product.id)) continue;
      const review = buildReviews(product).find((item) => item.rating >= minRating && !seen.has(item.title));
      if (!review) continue;
      seen.add(review.title);
      picked.push({ ...review, product });
    }
  }
  return picked;
}
