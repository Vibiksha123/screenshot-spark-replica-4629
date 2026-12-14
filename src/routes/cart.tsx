import { useMutation } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { MessageCircle, Minus, Plus, Trash2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cartLines, cartTotal, orderMessage } from "@/lib/cart";
import { whatsappUrl } from "@/lib/config";
import { placeOrder } from "@/lib/orders.functions";
import { formatRupees } from "@/lib/products";
import { useShop } from "@/lib/shop-store";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your cart and order — ABI BAKES" },
      { name: "description", content: "Review your cart and place your ABI BAKES order." },
      { property: "og:title", content: "Your cart and order — ABI BAKES" },
      { property: "og:description", content: "Review your cart and place your ABI BAKES order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { cart, setQty, clearCart } = useShop();
  const lines = cartLines(cart);
  const total = cartTotal(lines);
  const [placed, setPlaced] = useState<{ total: number; waUrl: string } | null>(null);

  const submit = useServerFn(placeOrder);
  const order = useMutation({ mutationFn: submit });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const field = (name: string) => String(form.get(name) ?? "").trim();
    const details = {
      name: field("name"),
      phone: field("phone"),
      address: field("address"),
      wantedDate: field("wantedDate"),
      notes: field("notes"),
    };
    if (!/^\+?[\d\s-]{7,18}$/.test(details.phone)) {
      toast.error("Please enter a valid phone number.");
      return;
    }
    const waUrl = whatsappUrl(orderMessage(lines, details));
    order.mutate(
      {
        data: {
          ...details,
          trap: field("website"),
          items: lines.map((l) => ({ id: l.product.id, qty: l.qty })),
        },
      },
      {
        onSuccess: (result) => {
          if (!result.ok) {
            toast.error("We couldn't send your order. Please try again.");
            return;
          }
          setPlaced({ total: result.total, waUrl });
          clearCart();
        },
        onError: () => toast.error("We couldn't send your order. Please try again."),
      },
    );
  };

  if (placed) {
    return (
      <SiteShell>
        <div className="mx-auto max-w-xl px-4 py-16">
          <div className="rounded-3xl bg-card p-8 text-center shadow-soft">
            <p className="text-5xl" aria-hidden="true">
              🎉
            </p>
            <h1 className="mt-4 text-3xl font-bold">Order received!</h1>
            <p className="mt-3 text-muted-foreground">
              Thank you! Your order of {formatRupees(placed.total)} has been sent to ABI BAKES.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button asChild className="rounded-full bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
                <a href={placed.waUrl} target="_blank" rel="noreferrer">
                  <MessageCircle /> Send it on WhatsApp too
                </a>
              </Button>
              <Button asChild variant="secondary" className="rounded-full">
                <Link to="/menu">Back to menu</Link>
              </Button>
            </div>
          </div>
        </div>
      </SiteShell>
    );
  }

  return (
    <SiteShell>
      <div className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-center text-4xl font-bold">Your Order</h1>
        {lines.length === 0 ? (
          <div className="mt-10 text-center">
            <p className="text-muted-foreground">Your cart is empty. Add a treat to start an order.</p>
            <Button asChild className="mt-6 rounded-full">
              <Link to="/menu">Browse the menu</Link>
            </Button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <section className="rounded-3xl bg-card p-5 shadow-soft">
              <h2 className="text-2xl font-semibold">Cart</h2>
              <ul className="mt-4 divide-y divide-border">
                {lines.map((line) => (
                  <li
                    key={line.product.id}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-bold">{line.product.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatRupees(line.product.price)} · {line.product.unit}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <Button
                        size="icon"
                        variant="secondary"
                        className="size-8 rounded-full"
                        aria-label={`Decrease ${line.product.name}`}
                        onClick={() => setQty(line.product.id, line.qty - 1)}
                      >
                        <Minus />
                      </Button>
                      <span className="w-7 text-center font-bold">{line.qty}</span>
                      <Button
                        size="icon"
                        variant="secondary"
                        className="size-8 rounded-full"
                        aria-label={`Increase ${line.product.name}`}
                        onClick={() => setQty(line.product.id, line.qty + 1)}
                      >
                        <Plus />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-8 rounded-full"
                        aria-label={`Remove ${line.product.name}`}
                        onClick={() => setQty(line.product.id, 0)}
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-lg font-bold">
                <span>Total</span>
                <span data-testid="cart-total">{formatRupees(total)}</span>
              </div>
            </section>

            <form onSubmit={onSubmit} className="space-y-4 rounded-3xl bg-card p-5 shadow-soft">
              <h2 className="text-2xl font-semibold">Order form</h2>
              <div className="space-y-1.5">
                <Label htmlFor="name">Your name</Label>
                <Input id="name" name="name" required maxLength={100} className="rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="phone">Phone number</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  maxLength={18}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="address">Delivery address</Label>
                <Textarea id="address" name="address" maxLength={300} rows={2} className="rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="wantedDate">Date needed</Label>
                <Input id="wantedDate" name="wantedDate" type="date" className="rounded-xl" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="notes">Notes (message on cake, flavour, etc.)</Label>
                <Textarea id="notes" name="notes" maxLength={500} rows={2} className="rounded-xl" />
              </div>
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <Button
                type="submit"
                disabled={order.isPending}
                className="h-12 w-full rounded-full text-base"
              >
                {order.isPending ? "Sending…" : `Place order · ${formatRupees(total)}`}
              </Button>
            </form>
          </div>
        )}
      </div>
    </SiteShell>
  );
}
