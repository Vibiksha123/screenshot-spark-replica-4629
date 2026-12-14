import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductCard } from "@/components/product-card";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/products";
import { useShop } from "@/lib/shop-store";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Your wishlist — ABI BAKES" },
      { name: "description", content: "The ABI BAKES treats you have saved for later." },
      { property: "og:title", content: "Your wishlist — ABI BAKES" },
      { property: "og:description", content: "The ABI BAKES treats you have saved for later." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist } = useShop();
  const items = PRODUCTS.filter((p) => wishlist.includes(p.id));
  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-center text-4xl font-bold">Your Wishlist</h1>
        {items.length === 0 ? (
          <div className="mt-10 text-center">
            <p className="text-muted-foreground">
              No favourites yet. Tap the heart on any treat to save it here.
            </p>
            <Button asChild className="mt-6 rounded-full">
              <Link to="/menu">Browse the menu</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </SiteShell>
  );
}
