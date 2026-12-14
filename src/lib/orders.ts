import { cartTotals, unitPrice } from "@/lib/cart";
import { findProduct } from "@/lib/data/catalog";
import type { PromoCode } from "@/lib/config";
import type { Address, CartLine, Order, OrderStatus } from "@/lib/types";

export function createOrderId(now = Date.now()): string {
  const random = Math.floor(Math.random() * 1296)
    .toString(36)
    .padStart(2, "0");
  return `KL-${now.toString(36).toUpperCase().slice(-6)}${random.toUpperCase()}`;
}

/** Builds an order with a price snapshot, so later catalog changes never alter past orders. */
export function buildOrder(input: {
  lines: CartLine[];
  email: string;
  address: Address;
  notes?: string;
  paymentMethod: string;
  promo?: PromoCode;
  now?: Date;
}): Order {
  const totals = cartTotals(input.lines, findProduct, { promo: input.promo, district: input.address.district });
  const lines = input.lines.flatMap((line) => {
    const product = findProduct(line.productId);
    if (!product) return [];
    return [
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        size: line.size,
        quantity: line.quantity,
        unitPrice: unitPrice(product, line.customization),
        customization: line.customization,
      },
    ];
  });
  const now = input.now ?? new Date();
  return {
    id: createOrderId(now.getTime()),
    createdAt: now.toISOString(),
    email: input.email,
    address: input.address,
    notes: input.notes || undefined,
    paymentMethod: input.paymentMethod,
    lines,
    subtotal: totals.subtotal,
    discount: totals.discount,
    delivery: totals.delivery,
    total: totals.total,
    promoCode: totals.discount > 0 || totals.delivery === 0 ? input.promo : undefined,
    status: "Placed",
  };
}

export const ORDER_STEPS: OrderStatus[] = ["Placed", "Confirmed", "Shipped", "Delivered"];

/** Demo progression so the tracking timeline moves: confirmed after 2 min, shipped after 1 day, delivered after 2. */
export function demoStatus(order: Order, now: number): OrderStatus {
  const elapsed = now - new Date(order.createdAt).getTime();
  if (elapsed > 2 * 86_400_000) return "Delivered";
  if (elapsed > 86_400_000) return "Shipped";
  if (elapsed > 120_000) return "Confirmed";
  return "Placed";
}

export function paymentLabel(id: string): string {
  return { cod: "Cash on delivery", bkash: "bKash", nagad: "Nagad", card: "Card" }[id] ?? id;
}
