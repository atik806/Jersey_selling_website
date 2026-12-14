import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";
import { COLLECTION_INFO, SPORT_INFO } from "@/lib/data/catalog";
import { PRODUCTS } from "@/lib/data/products";
import { COLLECTIONS, SPORTS } from "@/lib/types";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => new URL(path, siteConfig.url).toString();
  const pages = ["", "/shop", "/about", "/contact", "/faq", "/shipping", "/returns", "/size-guide", "/track", "/privacy", "/terms"];
  return [
    ...pages.map((path) => ({ url: url(path || "/"), changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.6 })),
    ...SPORTS.map((sport) => ({ url: url(`/shop/${SPORT_INFO[sport].slug}`), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...COLLECTIONS.map((collection) => ({
      url: url(`/collections/${COLLECTION_INFO[collection].slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...PRODUCTS.map((product) => ({
      url: url(`/product/${product.slug}`),
      lastModified: product.releasedAt,
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];
}
