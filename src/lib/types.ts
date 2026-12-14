export const SPORTS = ["Football", "Cricket", "Basketball", "Baseball", "Hockey", "Esports"] as const;
export type Sport = (typeof SPORTS)[number];

export const COLLECTIONS = ["New arrivals", "Match day", "Retro", "Essentials", "Training", "Kids"] as const;
export type Collection = (typeof COLLECTIONS)[number];

export const AUDIENCES = ["Men", "Women", "Kids", "Unisex"] as const;
export type Audience = (typeof AUDIENCES)[number];

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;
export const KIDS_SIZES = ["6-7Y", "8-9Y", "10-11Y", "12-13Y"] as const;
export type Size = (typeof SIZES)[number] | (typeof KIDS_SIZES)[number];

export type Pattern = "plain" | "stripes" | "sash" | "hoops" | "pinstripe" | "halves" | "chevron" | "fade" | "shards";

export type Neckline = "crew" | "v-neck" | "collar";

export type ColorOption = { name: string; hex: string };

export type JerseyDesign = {
  base: string;
  accent: string;
  trim: string;
  pattern: Pattern;
  neckline?: Neckline;
  longSleeve?: boolean;
  /** Background of the product image tile. */
  backdrop: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  sport: Sport;
  collection: Collection;
  audience: Audience;
  season: string;
  fit: "Slim fit" | "Regular fit" | "Relaxed fit";
  /** Whole taka. */
  price: number;
  compareAt?: number;
  color: ColorOption;
  design: JerseyDesign;
  stock: Partial<Record<Size, number>>;
  customizable: boolean;
  isNew?: boolean;
  bestSeller?: boolean;
  rating: number;
  reviewCount: number;
  tags: string[];
  description: string;
  highlights: string[];
  material: string;
  care: string[];
  /** ISO date, used for "newest" sorting. */
  releasedAt: string;
};

export type Review = {
  id: string;
  productId: string;
  author: string;
  city: string;
  rating: number;
  title: string;
  body: string;
  size: string;
  fit: "Runs small" | "True to size" | "Runs large";
  date: string;
  verified: boolean;
};

export const LETTERING_STYLES = ["block", "classic", "modern"] as const;
export type LetteringStyle = (typeof LETTERING_STYLES)[number];

export type Customization = { name?: string; number?: string; style?: LetteringStyle };

export type CartLine = {
  key: string;
  productId: string;
  size: Size;
  quantity: number;
  customization?: Customization;
};

export type OrderStatus = "Placed" | "Confirmed" | "Shipped" | "Delivered";

export type OrderLine = {
  productId: string;
  slug: string;
  name: string;
  size: Size;
  quantity: number;
  unitPrice: number;
  customization?: Customization;
};

export type Address = {
  id: string;
  fullName: string;
  phone: string;
  division: string;
  district: string;
  area: string;
  line1: string;
};

export type Order = {
  id: string;
  createdAt: string;
  email: string;
  address: Address;
  notes?: string;
  paymentMethod: string;
  lines: OrderLine[];
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  promoCode?: string;
  status: OrderStatus;
};
