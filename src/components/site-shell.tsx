import { Link } from "@tanstack/react-router";
import { Heart, MessageCircle, ShoppingBag } from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "./logo";
import { TAGLINE_SECONDARY, whatsappUrl } from "@/lib/config";
import { useShop } from "@/lib/shop-store";

function CountBadge({ count }: { count: number }) {
  if (count === 0) return null;
  return (
    <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-primary-foreground">
      {count}
    </span>
  );
}

const iconLink =
  "relative flex size-10 items-center justify-center rounded-full bg-card text-foreground shadow-soft transition-colors hover:bg-secondary";

export function SiteShell({ children }: { children: ReactNode }) {
  const { cartCount, wishlist } = useShop();
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Logo />
          <nav className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/menu"
              className="rounded-full px-3 py-2 text-sm font-bold text-foreground hover:bg-secondary"
              activeProps={{ className: "bg-secondary" }}
            >
              Menu
            </Link>
            <Link to="/wishlist" aria-label="Wishlist" className={iconLink}>
              <Heart className="size-5" />
              <CountBadge count={wishlist.length} />
            </Link>
            <Link to="/cart" aria-label="Cart" className={iconLink}>
              <ShoppingBag className="size-5" />
              <CountBadge count={cartCount} />
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-16 border-t border-border/60 bg-background/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-8 text-center">
          <p className="font-display text-xl font-bold">ABI BAKES</p>
          <p className="text-sm text-muted-foreground">{TAGLINE_SECONDARY}</p>
          <div className="mt-2 flex gap-4 text-sm font-semibold">
            <Link to="/menu" className="hover:underline">
              Menu
            </Link>
            <Link to="/cart" className="hover:underline">
              Order
            </Link>
            <Link to="/admin" className="hover:underline">
              Owner dashboard
            </Link>
          </div>
        </div>
      </footer>

      <a
        href={whatsappUrl("Hello ABI BAKES! I have a question.")}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-sm font-bold text-whatsapp-foreground shadow-soft transition-transform hover:scale-105"
      >
        <MessageCircle className="size-5" />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
        <span className="sr-only sm:hidden">Chat on WhatsApp</span>
      </a>
    </div>
  );
}
