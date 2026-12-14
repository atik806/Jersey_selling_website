import { commerceConfig, type PromoCode } from "@/lib/config";
import { isInsideDhaka } from "@/lib/locations";
import type { CartLine, Customization, Product, Size } from "@/lib/types";

export function hasCustomization(customization?: Customization): boolean {
  return Boolean(customization?.name?.trim() || customization?.number?.trim());
}

export function lineKey(productId: string, size: Size, customization?: Customization): string {
  const name = customization?.name?.trim().toUpperCase() ?? "";
  const number = customization?.number?.trim() ?? "";
  const style = name || number ? (customization?.style ?? "block") : "";
  return [productId, size, name, number, style].join("|");
}

export function unitPrice(product: Product, customization?: Customization): number {
  return product.price + (hasCustomization(customization) ? commerceConfig.customization.price : 0);
}

export function stockFor(product: Product, size: Size): number {
  return product.stock[size] ?? 0;
}

/** Units of a product+size already in the cart, across all customization variants. */
export function quantityInCart(lines: CartLine[], productId: string, size: Size, exceptKey?: string): number {
  return lines
    .filter((line) => line.productId === productId && line.size === size && line.key !== exceptKey)
    .reduce((sum, line) => sum + line.quantity, 0);
}

/** Highest quantity allowed for a line, given stock shared with other lines of the same size. */
export function maxQuantityFor(lines: CartLine[], product: Product, size: Size, key?: string): number {
  const remaining = stockFor(product, size) - quantityInCart(lines, product.id, size, key);
  return Math.max(0, Math.min(remaining, commerceConfig.maxQuantityPerLine));
}

export type AddResult = { lines: CartLine[]; added: number; reason?: "out-of-stock" | "limit" };

export function addLine(lines: CartLine[], product: Product, size: Size, quantity: number, customization?: Customization): AddResult {
  if (stockFor(product, size) === 0) return { lines, added: 0, reason: "out-of-stock" };
  const key = lineKey(product.id, size, customization);
  const existing = lines.find((line) => line.key === key);
  const allowed = maxQuantityFor(lines, product, size, key) - (existing?.quantity ?? 0);
  const available = Math.min(quantity, allowed);
  if (available <= 0) return { lines, added: 0, reason: "limit" };

  const clean = hasCustomization(customization)
    ? {
        name: customization?.name?.trim().toUpperCase() || undefined,
        number: customization?.number?.trim() || undefined,
        style: customization?.style ?? "block",
      }
    : undefined;
  const next = existing
    ? lines.map((line) => (line.key === key ? { ...line, quantity: line.quantity + available } : line))
    : [...lines, { key, productId: product.id, size, quantity: available, customization: clean }];
  return { lines: next, added: available, reason: available < quantity ? "limit" : undefined };
}

export function setLineQuantity(lines: CartLine[], key: string, quantity: number, product?: Product): CartLine[] {
  return lines.map((line) => {
    if (line.key !== key) return line;
    const max = product ? maxQuantityFor(lines, product, line.size, key) : commerceConfig.maxQuantityPerLine;
    return { ...line, quantity: Math.max(1, Math.min(quantity, max)) };
  });
}

export type PromoResult = { valid: true; code: PromoCode; label: string } | { valid: false; message: string };

export function validatePromo(input: string, subtotal: number): PromoResult {
  const code = input.trim().toUpperCase();
  if (!code) return { valid: false, message: "Enter a promo code." };
  const promo = commerceConfig.promoCodes[code as PromoCode];
  if (!promo) return { valid: false, message: "That code isn't valid." };
  if ("minSubtotal" in promo && subtotal < promo.minSubtotal) {
    return { valid: false, message: `Spend at least ৳${promo.minSubtotal.toLocaleString("en-IN")} to use ${code}.` };
  }
  return { valid: true, code: code as PromoCode, label: promo.label };
}

export function deliveryFee(subtotal: number, district?: string, promo?: PromoCode): number {
  const { delivery } = commerceConfig;
  if (subtotal === 0) return 0;
  if (subtotal >= delivery.freeOver) return 0;
  if (promo && commerceConfig.promoCodes[promo].type === "shipping") return 0;
  return isInsideDhaka(district) || !district ? delivery.insideDhaka : delivery.outsideDhaka;
}

export type Totals = {
  itemCount: number;
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  freeDeliveryRemaining: number;
};

export function cartTotals(
  lines: CartLine[],
  findProduct: (id: string) => Product | undefined,
  options: { promo?: PromoCode; district?: string } = {},
): Totals {
  let subtotal = 0;
  let itemCount = 0;
  for (const line of lines) {
    const product = findProduct(line.productId);
    if (!product) continue;
    subtotal += unitPrice(product, line.customization) * line.quantity;
    itemCount += line.quantity;
  }

  let discount = 0;
  let promo = options.promo;
  if (promo) {
    const result = validatePromo(promo, subtotal);
    if (!result.valid) promo = undefined;
    else {
      const rule = commerceConfig.promoCodes[promo];
      if (rule.type === "percent") discount = Math.round((subtotal * rule.value) / 100);
      if (rule.type === "fixed") discount = Math.min(rule.value, subtotal);
    }
  }

  const delivery = deliveryFee(subtotal, options.district, promo);
  return {
    itemCount,
    subtotal,
    discount,
    delivery,
    total: subtotal - discount + delivery,
    freeDeliveryRemaining: Math.max(0, commerceConfig.delivery.freeOver - subtotal),
  };
}
