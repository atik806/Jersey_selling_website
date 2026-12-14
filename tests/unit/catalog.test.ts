import { describe, expect, it } from "vitest";
import { filterProducts, getBestSellers, getFeaturedReviews } from "@/lib/data";
import { colorFamily } from "@/lib/data/catalog";
import { PRODUCTS } from "@/lib/data/products";
import { buildReviews } from "@/lib/data/reviews";
import { parseFilters } from "@/lib/filters";
import { buildOrder, demoStatus } from "@/lib/orders";
import { addLine } from "@/lib/cart";
import { contrastRatio, readableOn } from "@/lib/color";
import { customizationSchema, checkoutSchema } from "@/lib/validation";

describe("catalog data", () => {
  it("has unique ids and slugs and only fictional brands", () => {
    expect(new Set(PRODUCTS.map((p) => p.id)).size).toBe(PRODUCTS.length);
    expect(new Set(PRODUCTS.map((p) => p.slug)).size).toBe(PRODUCTS.length);
    expect(new Set(PRODUCTS.map((p) => p.brand))).toEqual(new Set(["KITLINE", "Heritage Club"]));
  });
  it("generates valid, deterministic review dates", () => {
    for (const product of PRODUCTS) {
      const reviews = buildReviews(product);
      expect(reviews.length).toBeGreaterThanOrEqual(3);
      for (const review of reviews) expect(Number.isNaN(new Date(review.date).getTime())).toBe(false);
      expect(buildReviews(product)).toEqual(reviews);
    }
  });
});

describe("URL filters", () => {
  it("parses and sanitises search params", () => {
    const filters = parseFilters({ sport: "Football,Curling", size: "M", sort: "bogus", page: "-3", sale: "1" });
    expect(filters.sport).toEqual(["Football"]);
    expect(filters.size).toEqual(["M"]);
    expect(filters.sort).toBe("featured");
    expect(filters.page).toBe(1);
    expect(filters.onSale).toBe(true);
  });
  it("filters and sorts", () => {
    const cheapFirst = filterProducts([...PRODUCTS], { sport: ["Cricket"], sort: "price-asc" });
    expect(cheapFirst.every((p) => p.sport === "Cricket")).toBe(true);
    expect(cheapFirst.map((p) => p.price)).toEqual([...cheapFirst.map((p) => p.price)].sort((a, b) => a - b));
    const sized = filterProducts([...PRODUCTS], { size: ["XXL"] });
    expect(sized.every((p) => (p.stock.XXL ?? 0) > 0)).toBe(true);
    expect(filterProducts([...PRODUCTS], { q: "retro hoops" }).map((p) => p.slug)).toContain("heritage-98-retro");
  });
  it("maps colours to families", () => {
    expect(colorFamily(PRODUCTS.find((p) => p.id === "p09")!)).toBe("Green");
    expect(colorFamily(PRODUCTS.find((p) => p.id === "p15")!)).toBe("Black");
  });
});

describe("customization", () => {
  it("accepts valid lettering and rejects bad input", () => {
    expect(customizationSchema.safeParse({ name: "ABDUR RAZZAK", number: "99", style: "classic" }).success).toBe(true);
    expect(customizationSchema.safeParse({ name: "TOO LONG NAME HERE" }).success).toBe(false);
    expect(customizationSchema.safeParse({ name: "R0BOT" }).success).toBe(false);
    expect(customizationSchema.safeParse({ number: "100" }).success).toBe(false);
  });
  it("always picks a readable lettering colour", () => {
    for (const product of PRODUCTS) {
      const { base, trim, accent } = product.design;
      const fill = readableOn(base, [trim, accent, "#ffffff", "#0f1115"], 3);
      expect(contrastRatio(fill, base)).toBeGreaterThanOrEqual(3);
    }
  });
});

describe("checkout and orders", () => {
  const valid = {
    email: "fan@example.com",
    address: {
      fullName: "Rafi Ahmed",
      phone: "01712 345678",
      division: "Dhaka",
      district: "Gazipur",
      area: "Tongi",
      line1: "House 4, Road 2",
    },
    paymentMethod: "cod",
  };
  it("validates Bangladeshi phone numbers and district/division pairs", () => {
    expect(checkoutSchema.safeParse(valid).success).toBe(true);
    expect(checkoutSchema.safeParse({ ...valid, address: { ...valid.address, phone: "12345" } }).success).toBe(false);
    expect(checkoutSchema.safeParse({ ...valid, address: { ...valid.address, district: "Sylhet" } }).success).toBe(false);
    expect(checkoutSchema.safeParse({ ...valid, address: { ...valid.address, phone: "+8801712345678" } }).success).toBe(true);
  });
  it("snapshots prices and totals into the order", () => {
    const product = PRODUCTS.find((p) => p.id === "p01")!;
    const lines = addLine([], product, "M", 2, { name: "RAFI" }).lines;
    const order = buildOrder({ lines, email: valid.email, address: { id: "a1", ...valid.address }, paymentMethod: "cod" });
    expect(order.id).toMatch(/^KL-[A-Z0-9]+$/);
    expect(order.lines[0]).toMatchObject({ name: product.name, quantity: 2, unitPrice: product.price + 350 });
    expect(order.total).toBe(order.subtotal - order.discount + order.delivery);
    expect(demoStatus(order, new Date(order.createdAt).getTime())).toBe("Placed");
    expect(demoStatus(order, new Date(order.createdAt).getTime() + 3 * 86_400_000)).toBe("Delivered");
  });
});

describe("home page merchandising", () => {
  it("fills the best-seller grid with flagged jerseys first, without duplicates or kids' kits", async () => {
    const products = await getBestSellers(8);
    expect(products).toHaveLength(8);
    expect(new Set(products.map((product) => product.id)).size).toBe(8);
    const flagged = PRODUCTS.filter((product) => product.bestSeller).length;
    expect(products.slice(0, flagged).every((product) => product.bestSeller)).toBe(true);
    expect(products.slice(flagged).every((product) => product.audience !== "Kids")).toBe(true);
  });

  it("never repeats a testimonial's wording or product", async () => {
    const reviews = await getFeaturedReviews(6);
    expect(reviews).toHaveLength(6);
    expect(new Set(reviews.map((review) => review.title)).size).toBe(6);
    expect(new Set(reviews.map((review) => review.product.id)).size).toBe(6);
    expect(reviews.every((review) => review.rating >= 4)).toBe(true);
  });
});
