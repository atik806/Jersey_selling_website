import { PRODUCTS } from "@/lib/data/products";
import { AUDIENCES, COLLECTIONS, SIZES, KIDS_SIZES, SPORTS, type Collection, type Product, type Sport } from "@/lib/types";

/*
 * Synchronous catalog helpers. They are safe to import in Client Components
 * (the cart needs product lookups). Server pages should prefer the async
 * API in ./index.ts so a real backend can be swapped in.
 */

export const productsById = new Map(PRODUCTS.map((product) => [product.id, product]));
export const productsBySlug = new Map(PRODUCTS.map((product) => [product.slug, product]));

export function findProduct(id: string): Product | undefined {
  return productsById.get(id);
}

export function totalStock(product: Product): number {
  return Object.values(product.stock).reduce((sum, count) => sum + (count ?? 0), 0);
}

export function isInStock(product: Product): boolean {
  return totalStock(product) > 0;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const SPORT_INFO: Record<Sport, { slug: string; blurb: string; silhouette: string }> = {
  Football: { slug: "football", blurb: "Home, away, third and keeper kits.", silhouette: "Crew and V-neck jerseys" },
  Cricket: { slug: "cricket", blurb: "ODI, T20 and Test whites.", silhouette: "Collared playing shirts" },
  Basketball: { slug: "basketball", blurb: "Game tanks and city editions.", silhouette: "Sleeveless tanks" },
  Baseball: { slug: "baseball", blurb: "Button-front home and road jerseys.", silhouette: "Button-front jerseys" },
  Hockey: { slug: "hockey", blurb: "Oversized, lace-up game sweaters.", silhouette: "Lace-up sweaters" },
  Esports: { slug: "esports", blurb: "Sublimated pro-team jerseys.", silhouette: "Stretch raglan jerseys" },
};

export function sportFromSlug(slug: string): Sport | undefined {
  return SPORTS.find((sport) => SPORT_INFO[sport].slug === slug);
}

export const COLLECTION_INFO: Record<Collection, { slug: string; title: string; description: string }> = {
  "New arrivals": { slug: "new-arrivals", title: "New arrivals", description: "The latest drops across every sport." },
  "Match day": { slug: "match-day", title: "Match day", description: "Home, away and third kits built for game time." },
  Retro: { slug: "retro", title: "Retro", description: "Classic designs from the eras that made the game." },
  Essentials: { slug: "essentials", title: "Essentials", description: "Clean, versatile jerseys for every day." },
  Training: { slug: "training", title: "Training", description: "Tough, breathable tops for practice and drills." },
  Kids: { slug: "kids", title: "Kids", description: "Jerseys sized for young players aged 6–13." },
};

export function collectionFromSlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((collection) => COLLECTION_INFO[collection].slug === slug);
}

export const COLOR_FAMILIES = [
  { name: "Black", hex: "#16181c" },
  { name: "White", hex: "#f7f6f2" },
  { name: "Blue", hex: "#1f4bb0" },
  { name: "Green", hex: "#0f7a45" },
  { name: "Red", hex: "#c2222f" },
  { name: "Orange", hex: "#ea6a2a" },
  { name: "Yellow", hex: "#f2c230" },
  { name: "Grey", hex: "#9aa0a8" },
  { name: "Teal", hex: "#0f8b8d" },
  { name: "Purple", hex: "#6b3fb5" },
] as const;

/** Rough colour family of a product, from the hue of its main colour. */
export function colorFamily(product: Product): string {
  const hex = product.color.hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((offset) => parseInt(hex.slice(offset, offset + 2), 16) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lightness = (max + min) / 2;
  const saturation = max === min ? 0 : (max - min) / (1 - Math.abs(2 * lightness - 1));
  if (saturation < 0.18) return lightness > 0.75 ? "White" : lightness < 0.25 ? "Black" : "Grey";
  if (lightness < 0.13) return "Black";
  let hue = 0;
  if (max === r) hue = ((g - b) / (max - min)) % 6;
  else if (max === g) hue = (b - r) / (max - min) + 2;
  else hue = (r - g) / (max - min) + 4;
  hue = (hue * 60 + 360) % 360;
  if (lightness > 0.85) return "White";
  if (hue < 15 || hue >= 340) return "Red";
  if (hue < 40) return "Orange";
  if (hue < 65) return "Yellow";
  if (hue < 160) return "Green";
  if (hue < 195) return "Teal";
  if (hue < 255) return "Blue";
  return "Purple";
}

export const FILTER_OPTIONS = {
  sports: SPORTS,
  collections: COLLECTIONS,
  audiences: AUDIENCES,
  sizes: [...SIZES, ...KIDS_SIZES],
  colors: COLOR_FAMILIES,
};
