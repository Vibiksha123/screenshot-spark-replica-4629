import { Heart, Plus } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { formatRupees, type Product } from "@/lib/products";
import { useShop } from "@/lib/shop-store";
import { cn } from "@/lib/utils";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useShop();
  const wished = wishlist.includes(product.id);
  return (
    <article className="flex flex-col rounded-3xl bg-card p-3 shadow-soft">
      <div
        className={cn(
          "relative flex aspect-[4/3] items-center justify-center rounded-2xl text-6xl",
          product.tint,
        )}
      >
        <span aria-hidden="true">{product.emoji}</span>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={wished}
          className="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full bg-card text-foreground shadow-soft"
        >
          <Heart className={cn("size-5", wished && "fill-current")} />
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-3 px-1 pb-1 pt-3">
        <div className="min-w-0">
          <h3 className="truncate text-lg font-semibold">{product.name}</h3>
          <p className="text-sm text-muted-foreground">
            <span className="font-bold text-foreground">{formatRupees(product.price)}</span> ·{" "}
            {product.unit}
          </p>
        </div>
        <Button
          className="mt-auto rounded-full"
          onClick={() => {
            addToCart(product.id);
            toast.success(`${product.name} added to cart`);
          }}
        >
          <Plus /> Add to cart
        </Button>
      </div>
    </article>
  );
}
