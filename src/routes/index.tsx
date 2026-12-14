import { createFileRoute, Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";

import birthdayCake from "@/assets/birthday-cake.jpg.asset.json";
import chocolateCake from "@/assets/chocolate-cake.jpg.asset.json";
import chocolates from "@/assets/chocolates.jpg.asset.json";
import healthyCake from "@/assets/healthy-cake.jpg.asset.json";
import { LogoMark } from "@/components/logo";
import { SiteShell } from "@/components/site-shell";
import { Button } from "@/components/ui/button";
import { TAGLINE, whatsappUrl } from "@/lib/config";
import type { CategoryId } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ABI BAKES — A Little Sweetness, A Lot of Happiness!" },
      {
        name: "description",
        content:
          "Cakes, chocolates and healthy bakes from ABI BAKES. Explore the menu and order for birthdays and family treats.",
      },
      { property: "og:title", content: "ABI BAKES — A Little Sweetness, A Lot of Happiness!" },
      {
        property: "og:description",
        content: "Cakes, chocolates and healthy bakes for kids and families.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SHOWCASE: { cat: CategoryId; title: string; text: string; image: string; tint: string }[] = [
  {
    cat: "cakes",
    title: "Cakes",
    text: "Chocolate, Black Forest, Red Velvet, Birthday and Customized cakes.",
    image: birthdayCake.url,
    tint: "bg-pink",
  },
  {
    cat: "chocolates",
    title: "Chocolates",
    text: "Dark, Milk and White chocolate, Brownies and Donuts.",
    image: chocolates.url,
    tint: "bg-lavender",
  },
  {
    cat: "healthy",
    title: "Healthy Corner",
    text: "Sugar-Free, Low-Sugar, Millet and Dry Fruit cakes.",
    image: healthyCake.url,
    tint: "bg-mint",
  },
];

function Index() {
  return (
    <SiteShell>
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-10 pt-10 md:grid-cols-2 md:pt-16">
        <div className="text-center md:text-left">
          <div className="inline-flex items-center gap-3 rounded-full bg-card px-4 py-2 shadow-soft">
            <LogoMark className="size-9" />
            <span className="font-display text-lg font-bold tracking-wide">ABI BAKES</span>
          </div>
          <h1 className="mt-6 text-4xl font-bold leading-tight text-balance sm:text-5xl lg:text-6xl">
            {TAGLINE}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground md:mx-0">
            Cakes, chocolates and healthy bakes made for kids, families and every little
            celebration.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <Button asChild size="lg" className="h-12 rounded-full px-8 text-base">
              <Link to="/menu" search={{ cat: "cakes" }}>
                Explore Cakes
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="h-12 rounded-full px-8 text-base"
            >
              <Link to="/cart">Order Now</Link>
            </Button>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          <div className="absolute -inset-3 -z-10 rotate-3 rounded-[2.5rem] bg-vanilla" />
          <img
            src={chocolateCake.url}
            alt="Chocolate drip cake topped with fresh strawberries"
            width={1472}
            height={1104}
            fetchPriority="high"
            className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft"
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-center text-3xl font-bold">What would you like today?</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {SHOWCASE.map((item) => (
            <Link
              key={item.cat}
              to="/menu"
              search={{ cat: item.cat }}
              className="group rounded-3xl bg-card p-3 shadow-soft transition-transform hover:-translate-y-1"
            >
              <div className={`overflow-hidden rounded-2xl ${item.tint}`}>
                <img
                  src={item.image}
                  alt={item.title}
                  width={1472}
                  height={1104}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="px-2 pb-2 pt-4">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-10">
        <div className="rounded-3xl bg-card p-8 text-center shadow-soft">
          <h2 className="text-3xl font-bold">Customer reviews</h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            Reviews from our customers will appear here. Tried one of our bakes? We'd love to hear
            what you thought.
          </p>
          <Button asChild variant="secondary" className="mt-6 rounded-full">
            <a
              href={whatsappUrl("Hello ABI BAKES! Here is my review:")}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle /> Share your review on WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </SiteShell>
  );
}
