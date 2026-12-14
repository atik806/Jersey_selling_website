import { describe, expect, it } from "vitest";
import { addLine, cartTotals, deliveryFee, lineKey, maxQuantityFor, setLineQuantity, unitPrice, validatePromo } from "@/lib/cart";
import { commerceConfig } from "@/lib/config";
import { findProduct } from "@/lib/data/catalog";
import { formatPrice, discountPercent } from "@/lib/money";
import type { CartLine, Product } from "@/lib/types";

const product = (id: string) => findProduct(id) as Product;
const striker = product("p01"); // ৳2,890, stock XS4 S9 M12 L7 XL3 XXL0, customizable

describe("formatPrice", () => {
  it("formats whole taka with Indian grouping", () => {
    expect(formatPrice(2890)).toBe("৳2,890");
    expect(formatPrice(125000)).toBe("৳1,25,000");
  });
  it("computes discount percent only for real reductions", () => {
    expect(discountPercent(2790, 3290)).toBe(15);
    expect(discountPercent(2790, 2790)).toBeNull();
    expect(discountPercent(2790)).toBeNull();
  });
});

describe("unit price and line keys", () => {
  it("adds the customization fee only when lettering is present", () => {
    expect(unitPrice(striker)).toBe(2890);
    expect(unitPrice(striker, { style: "block" })).toBe(2890);
    expect(unitPrice(striker, { name: "SAKIB" })).toBe(2890 + commerceConfig.customization.price);
  });
  it("separates lines by size, lettering and style", () => {
    expect(lineKey("p01", "M")).not.toBe(lineKey("p01", "L"));
    expect(lineKey("p01", "M", { name: "a" })).toBe(lineKey("p01", "M", { name: " A " }));
    expect(lineKey("p01", "M", { name: "A", style: "block" })).not.toBe(lineKey("p01", "M", { name: "A", style: "classic" }));
  });
});

describe("stock caps", () => {
  it("refuses sold-out sizes", () => {
    const result = addLine([], striker, "XXL", 1);
    expect(result.added).toBe(0);
    expect(result.reason).toBe("out-of-stock");
  });
  it("caps quantity at available stock and reports the limit", () => {
    const result = addLine([], striker, "XL", 5);
    expect(result.added).toBe(3);
    expect(result.reason).toBe("limit");
    expect(result.lines[0].quantity).toBe(3);
  });
  it("shares stock across customized and plain lines of the same size", () => {
    let lines: CartLine[] = addLine([], striker, "XL", 2).lines;
    lines = addLine(lines, striker, "XL", 5, { name: "RAFI" }).lines;
    expect(lines.reduce((sum, line) => sum + line.quantity, 0)).toBe(3);
    expect(addLine(lines, striker, "XL", 1).added).toBe(0);
  });
  it("merges repeat adds into one line", () => {
    let lines = addLine([], striker, "M", 1).lines;
    lines = addLine(lines, striker, "M", 2).lines;
    expect(lines).toHaveLength(1);
    expect(lines[0].quantity).toBe(3);
  });
  it("clamps manual quantity changes between 1 and the stock limit", () => {
    const lines = addLine([], striker, "XL", 1).lines;
    expect(setLineQuantity(lines, lines[0].key, 99, striker)[0].quantity).toBe(3);
    expect(setLineQuantity(lines, lines[0].key, 0, striker)[0].quantity).toBe(1);
    expect(maxQuantityFor(lines, striker, "XL", lines[0].key)).toBe(3);
  });
});

describe("promo codes", () => {
  it("validates codes case-insensitively", () => {
    expect(validatePromo("welcome10", 1000)).toMatchObject({ valid: true, code: "WELCOME10" });
    expect(validatePromo("nope", 1000).valid).toBe(false);
    expect(validatePromo("", 1000).valid).toBe(false);
  });
  it("enforces minimum spend", () => {
    expect(validatePromo("KIT200", 2999).valid).toBe(false);
    expect(validatePromo("KIT200", 3000).valid).toBe(true);
  });
});

describe("delivery and totals", () => {
  it("charges by district and frees delivery over the threshold", () => {
    expect(deliveryFee(2000, "Dhaka")).toBe(commerceConfig.delivery.insideDhaka);
    expect(deliveryFee(2000, "Sylhet")).toBe(commerceConfig.delivery.outsideDhaka);
    expect(deliveryFee(commerceConfig.delivery.freeOver, "Sylhet")).toBe(0);
    expect(deliveryFee(2000, "Sylhet", "FREESHIP")).toBe(0);
    expect(deliveryFee(0, "Dhaka")).toBe(0);
  });
  it("computes subtotal, discount, delivery and total", () => {
    const lines = addLine(addLine([], striker, "M", 1).lines, striker, "L", 1, { name: "TAMIM", number: "28" }).lines;
    const totals = cartTotals(lines, findProduct, { promo: "WELCOME10", district: "Khulna" });
    const subtotal = 2890 + 2890 + commerceConfig.customization.price;
    expect(totals.subtotal).toBe(subtotal);
    expect(totals.discount).toBe(Math.round(subtotal * 0.1));
    expect(totals.delivery).toBe(0); // subtotal is over the free-delivery threshold
    expect(totals.total).toBe(subtotal - Math.round(subtotal * 0.1));
    expect(totals.itemCount).toBe(2);
  });
  it("drops a promo that no longer qualifies", () => {
    const lines = addLine([], product("p16"), "M", 1).lines; // ৳1,590
    expect(cartTotals(lines, findProduct, { promo: "KIT200" }).discount).toBe(0);
  });
});
