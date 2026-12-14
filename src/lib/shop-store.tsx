import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import type { Cart } from "./cart";

const STORAGE_KEY = "abi-bakes-shop";

type ShopValue = {
  cart: Cart;
  wishlist: string[];
  cartCount: number;
  addToCart: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
};

const ShopContext = createContext<ShopValue | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({});
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  // Browser storage is read after hydration so server and first client render match.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as { cart?: unknown; wishlist?: unknown };
        if (saved.cart && typeof saved.cart === "object") {
          const next: Cart = {};
          for (const [id, qty] of Object.entries(saved.cart)) {
            if (typeof qty === "number" && qty > 0) next[id] = qty;
          }
          setCart(next);
        }
        if (Array.isArray(saved.wishlist)) {
          setWishlist(saved.wishlist.filter((x): x is string => typeof x === "string"));
        }
      }
    } catch {
      // Ignore unreadable saved data and start empty.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ cart, wishlist }));
  }, [cart, wishlist, ready]);

  const value = useMemo<ShopValue>(() => {
    const setQty = (id: string, qty: number) =>
      setCart((prev) => {
        const next = { ...prev };
        if (qty <= 0) delete next[id];
        else next[id] = Math.min(qty, 50);
        return next;
      });
    return {
      cart,
      wishlist,
      cartCount: Object.values(cart).reduce((a, b) => a + b, 0),
      addToCart: (id) => setCart((prev) => ({ ...prev, [id]: Math.min((prev[id] ?? 0) + 1, 50) })),
      setQty,
      clearCart: () => setCart({}),
      toggleWishlist: (id) =>
        setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    };
  }, [cart, wishlist]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopValue {
  const value = useContext(ShopContext);
  if (!value) throw new Error("useShop must be used inside ShopProvider");
  return value;
}
