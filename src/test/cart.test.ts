import { describe, expect, it } from "vitest";

import { cartLines, cartTotal } from "@/lib/cart";
import type { Product } from "@/lib/products";

const products: Product[] = [
  { id: "cake", name: "Cake", price: 650, unit: "500 g", category: "cakes", emoji: "", tint: "", stock: 1 },
  { id: "brownie", name: "Brownie", price: 120, unit: "pack", category: "chocolates", emoji: "", tint: "", stock: 1 },
];

describe("cart total", () => {
  it("adds price times quantity for every item", () => {
    expect(cartTotal(cartLines({ cake: 2, brownie: 1 }, products))).toBe(1420);
  });

  it("ignores unknown products and zero quantities", () => {
    expect(cartTotal(cartLines({ cake: 0, ghost: 3, brownie: 2 }, products))).toBe(240);
  });
});
