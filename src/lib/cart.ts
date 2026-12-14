import { PRODUCTS, formatRupees, type Product } from "./products";

export type Cart = Record<string, number>;
export type CartLine = { product: Product; qty: number; lineTotal: number };

/** Lines for the products in the cart; unknown products and zero quantities are skipped. */
export function cartLines(cart: Cart, products: Product[] = PRODUCTS): CartLine[] {
  const lines: CartLine[] = [];
  for (const product of products) {
    const qty = cart[product.id] ?? 0;
    if (qty > 0) lines.push({ product, qty, lineTotal: product.price * qty });
  }
  return lines;
}

export function cartTotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.lineTotal, 0);
}

export type OrderDetails = {
  name: string;
  phone: string;
  address: string;
  wantedDate: string;
  notes: string;
};

export function orderMessage(lines: CartLine[], details: OrderDetails): string {
  const rows = lines.map(
    (l) => `• ${l.qty} × ${l.product.name} — ${formatRupees(l.lineTotal)}`,
  );
  const extra = [
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    details.address && `Address: ${details.address}`,
    details.wantedDate && `Date needed: ${details.wantedDate}`,
    details.notes && `Notes: ${details.notes}`,
  ].filter(Boolean);
  return [
    "Hello ABI BAKES! I'd like to order:",
    ...rows,
    `Total: ${formatRupees(cartTotal(lines))}`,
    "",
    ...extra,
  ].join("\n");
}
