export type Sport = "Football" | "Cricket" | "Basketball" | "Baseball" | "Hockey" | "Esports";
export type JerseyPattern = "stripe" | "sash" | "hoops" | "pinstripe" | "split" | "plain";

export type Product = {
  id: string;
  slug: string;
  name: string;
  sport: Sport;
  collection: string;
  season: string;
  fit: string;
  price: number;
  compareAt?: number;
  badge?: string;
  featured?: boolean;
  customizable?: boolean;
  palette: { base: string; accent: string; trim: string; background: string; pattern: JerseyPattern };
  stock: Record<string, number>;
  description: string;
};

export const storeConfig = {
  name: "KITLINE",
  currency: "BDT",
  country: "Bangladesh",
  shipping: 150,
  freeShippingOver: 5000,
  customizationPrice: 400,
};

export const products: Product[] = [
  { id: "p01", slug: "midnight-striker", name: "Midnight Striker Jersey", sport: "Football", collection: "New arrivals", season: "2026", fit: "Regular fit", price: 2890, badge: "BEST SELLER", featured: true, customizable: true, palette: { base: "#192b70", accent: "#e7eee8", trim: "#c4f23d", background: "#dce3eb", pattern: "sash" }, stock: { S: 8, M: 12, L: 9, XL: 4, XXL: 2 }, description: "A bold match-day silhouette with breathable, lightweight fabric and a striking contrast sash." },
  { id: "p02", slug: "heritage-98", name: "Heritage 98 Jersey", sport: "Football", collection: "Retro", season: "1998 inspired", fit: "Relaxed fit", price: 3290, badge: "RETRO EDIT", featured: true, palette: { base: "#eee7cf", accent: "#243d33", trim: "#c95e38", background: "#e8e2d6", pattern: "hoops" }, stock: { S: 4, M: 7, L: 6, XL: 3 }, description: "Old-school color blocking meets a modern everyday fit. Made for the stands and beyond." },
  { id: "p03", slug: "harbor-cricket", name: "Harbor Cricket Jersey", sport: "Cricket", collection: "Match day", season: "2026", fit: "Regular fit", price: 2490, featured: true, customizable: true, palette: { base: "#076d79", accent: "#cbf8f1", trim: "#102b46", background: "#dcebe7", pattern: "split" }, stock: { S: 6, M: 10, L: 12, XL: 8, XXL: 3 }, description: "A crisp cricket jersey designed for long innings, with a smooth feel and confident color." },
  { id: "p04", slug: "court-vision", name: "Court Vision Jersey", sport: "Basketball", collection: "New arrivals", season: "2026", fit: "Relaxed fit", price: 2690, badge: "NEW", featured: true, customizable: true, palette: { base: "#c95a35", accent: "#f8e6ca", trim: "#492323", background: "#eee1d6", pattern: "stripe" }, stock: { S: 5, M: 9, L: 8, XL: 5 }, description: "Built with court energy and street-ready attitude. An easy layer for every day." },
  { id: "p05", slug: "diamond-pinstripe", name: "Diamond Pinstripe Jersey", sport: "Baseball", collection: "Essentials", season: "2026", fit: "Relaxed fit", price: 2790, palette: { base: "#f7f4e9", accent: "#24324e", trim: "#24324e", background: "#e4e8ec", pattern: "pinstripe" }, stock: { S: 4, M: 8, L: 8, XL: 5, XXL: 2 }, description: "A clean pinstripe classic with a relaxed profile and timeless ballpark style." },
  { id: "p06", slug: "ice-breaker", name: "Ice Breaker Jersey", sport: "Hockey", collection: "Match day", season: "2026", fit: "Regular fit", price: 3190, palette: { base: "#152b4f", accent: "#dceaf1", trim: "#e95c52", background: "#dce5eb", pattern: "hoops" }, stock: { S: 2, M: 5, L: 7, XL: 5 }, description: "Cold-weather color, big-game presence, and a substantial jersey feel." },
  { id: "p07", slug: "neon-circuit", name: "Neon Circuit Jersey", sport: "Esports", collection: "New arrivals", season: "2026", fit: "Regular fit", price: 2390, badge: "NEW", palette: { base: "#1a1732", accent: "#b4ec4f", trim: "#a47bf0", background: "#dedce9", pattern: "sash" }, stock: { S: 7, M: 11, L: 10, XL: 7, XXL: 3 }, description: "A sharp digital-age look for game nights, tournaments, and everything after." },
  { id: "p08", slug: "away-day", name: "Away Day Jersey", sport: "Football", collection: "Essentials", season: "2026", fit: "Regular fit", price: 2590, palette: { base: "#e8ddd0", accent: "#a53a43", trim: "#243850", background: "#eee5df", pattern: "stripe" }, stock: { S: 6, M: 6, L: 9, XL: 4 }, description: "A warm neutral base with bold stripes, made to stand out anywhere the game takes you." },
  { id: "p09", slug: "sunday-five", name: "Sunday Five Jersey", sport: "Basketball", collection: "Essentials", season: "2026", fit: "Relaxed fit", price: 2290, palette: { base: "#262a2a", accent: "#e9ecdc", trim: "#d1ef4a", background: "#e2e4d8", pattern: "plain" }, stock: { S: 4, M: 7, L: 9, XL: 5 }, description: "An understated court staple with a comfortable fit and crisp contrast details." },
  { id: "p10", slug: "green-wicket", name: "Green Wicket Jersey", sport: "Cricket", collection: "Match day", season: "2026", fit: "Regular fit", price: 2490, palette: { base: "#295a3b", accent: "#e5efd5", trim: "#e6ad56", background: "#e0e9dd", pattern: "sash" }, stock: { S: 5, M: 9, L: 7, XL: 5, XXL: 2 }, description: "Fresh green tones and a clean athletic fit for every cricket fan." },
  { id: "p11", slug: "future-generation", name: "Future Generation Kids Jersey", sport: "Football", collection: "Kids", season: "2026", fit: "Youth fit", price: 1790, badge: "KIDS", palette: { base: "#e0a947", accent: "#173b5d", trim: "#f3e8ca", background: "#eee8d9", pattern: "split" }, stock: { "6Y": 4, "8Y": 7, "10Y": 6, "12Y": 5 }, description: "A bright, comfortable jersey for the next generation of game changers." },
  { id: "p12", slug: "custom-eleven", name: "Custom Eleven Jersey", sport: "Football", collection: "Custom", season: "2026", fit: "Regular fit", price: 2990, badge: "MAKE IT YOURS", customizable: true, palette: { base: "#3143a3", accent: "#edf2e6", trim: "#c2f242", background: "#e0e4ed", pattern: "stripe" }, stock: { S: 7, M: 9, L: 9, XL: 6, XXL: 3 }, description: "A blank canvas for your name and number, built for personal match-day style." },
];

export const sports: Array<Sport | "All jerseys"> = ["All jerseys", "Football", "Cricket", "Basketball", "Baseball", "Hockey", "Esports"];
export const collections = ["New arrivals", "Match day", "Retro", "Essentials", "Kids", "Custom"];
export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
export const formatPrice = (amount: number) => `৳${amount.toLocaleString("en-BD")}`;
