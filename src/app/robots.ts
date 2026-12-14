import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/cart", "/checkout", "/account", "/order/", "/sign-in", "/wishlist", "/search", "/styleguide"],
    },
    sitemap: new URL("/sitemap.xml", siteConfig.url).toString(),
  };
}
