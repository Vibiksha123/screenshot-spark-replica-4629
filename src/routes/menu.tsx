import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useState } from "react";

import { ProductCard } from "@/components/product-card";
import { SiteShell } from "@/components/site-shell";
import { Input } from "@/components/ui/input";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { cn } from "@/lib/utils";

type MenuSearch = { q?: string; cat?: string };

export const Route = createFileRoute("/menu")({
  validateSearch: (search: Record<string, unknown>): MenuSearch => {
    const result: MenuSearch = {};
    const q = search["q"];
    const cat = search["cat"];
    if (typeof q === "string" && q) result.q = q;
    if (typeof cat === "string" && cat) result.cat = cat;
    return result;
  },
  head: () => ({
    meta: [
      { title: "Menu — ABI BAKES cakes, chocolates and healthy bakes" },
      {
        name: "description",
        content:
          "Browse ABI BAKES cakes, chocolates, brownies, donuts and healthy sugar-free, millet and dry fruit cakes with prices.",
      },
      { property: "og:title", content: "Menu — ABI BAKES" },
      {
        property: "og:description",
        content: "Cakes, chocolates and healthy bakes with prices. Search and filter the menu.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [text, setText] = useState(search.q ?? "");
  const activeCat = CATEGORIES.find((c) => c.id === search.cat)?.id;

  const update = (q: string, cat: string | undefined) => {
    const next: MenuSearch = {};
    if (q.trim()) next.q = q;
    if (cat) next.cat = cat;
    void navigate({ to: ".", search: next, replace: true });
  };

  const term = text.trim().toLowerCase();
  const shown = PRODUCTS.filter(
    (p) => (!activeCat || p.category === activeCat) && (!term || p.name.toLowerCase().includes(term)),
  );

  const chip = (active: boolean) =>
    cn(
      "rounded-full px-4 py-2 text-sm font-bold transition-colors",
      active ? "bg-primary text-primary-foreground" : "bg-card text-foreground hover:bg-secondary",
    );

  return (
    <SiteShell>
      <div className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-center text-4xl font-bold">Our Menu</h1>
        <div className="mx-auto mt-6 max-w-md">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              aria-label="Search the menu"
              placeholder="Search cakes, chocolates…"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                update(e.target.value, activeCat);
              }}
              className="h-12 rounded-full bg-card pl-11 text-base"
            />
          </div>
        </div>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <button type="button" className={chip(!activeCat)} onClick={() => update(text, undefined)}>
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              className={chip(activeCat === c.id)}
              onClick={() => update(text, c.id)}
            >
              {c.label}
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <p className="mt-12 text-center text-muted-foreground">
            Nothing matches your search. Try another name or category.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {shown.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </SiteShell>
  );
}
