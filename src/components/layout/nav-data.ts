import { COLLECTION_INFO, SPORT_INFO } from "@/lib/data/catalog";
import { COLLECTIONS, SPORTS } from "@/lib/types";

export const SPORT_LINKS = SPORTS.map((sport) => ({
  label: sport,
  href: `/shop/${SPORT_INFO[sport].slug}`,
  description: SPORT_INFO[sport].blurb,
}));

export const COLLECTION_LINKS = COLLECTIONS.map((collection) => ({
  label: COLLECTION_INFO[collection].title,
  href: `/collections/${COLLECTION_INFO[collection].slug}`,
}));

export const SHOP_BY_LINKS = [
  { label: "All jerseys", href: "/shop" },
  { label: "Customizable", href: "/shop?custom=1" },
  { label: "On sale", href: "/shop?sale=1" },
  { label: "Kids", href: "/collections/kids" },
  { label: "Top rated", href: "/shop?sort=rating" },
];

export const PRIMARY_NAV = [
  { label: "New", href: "/collections/new-arrivals" },
  { label: "Retro", href: "/collections/retro" },
  { label: "Custom", href: "/shop?custom=1" },
  { label: "Kids", href: "/collections/kids" },
  { label: "Sale", href: "/shop?sale=1", highlight: true },
];

export const HELP_LINKS = [
  { label: "Track order", href: "/track" },
  { label: "Shipping", href: "/shipping" },
  { label: "Returns & exchanges", href: "/returns" },
  { label: "Size guide", href: "/size-guide" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact us", href: "/contact" },
];

export const POPULAR_SEARCHES = ["Retro football", "Cricket jersey", "Basketball tank", "Kids", "Custom name"];
