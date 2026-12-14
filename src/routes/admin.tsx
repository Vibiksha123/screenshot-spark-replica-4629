import { createFileRoute, Link } from "@tanstack/react-router";

import { LogoMark } from "@/components/logo";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CATEGORIES, PRODUCTS, formatRupees } from "@/lib/products";

const TABS = ["orders", "products", "sales", "customers", "inventory"] as const;
type TabId = (typeof TABS)[number];

export const Route = createFileRoute("/admin")({
  validateSearch: (search: Record<string, unknown>): { tab?: string } => {
    const tab = search["tab"];
    return typeof tab === "string" && tab ? { tab } : {};
  },
  head: () => ({
    meta: [
      { title: "Owner dashboard — ABI BAKES" },
      { name: "description", content: "ABI BAKES owner dashboard." },
      { property: "og:title", content: "Owner dashboard — ABI BAKES" },
      { property: "og:description", content: "ABI BAKES owner dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

// Sample figures shown until the dashboard is connected to real orders.
const SAMPLE_ORDERS = [
  { id: "#1008", customer: "Sample Customer A", items: "Birthday Cake × 1", total: 900, status: "New" },
  { id: "#1007", customer: "Sample Customer B", items: "Brownies × 2, Donuts × 1", total: 330, status: "Baking" },
  { id: "#1006", customer: "Sample Customer C", items: "Millet Cake × 1", total: 680, status: "Ready" },
  { id: "#1005", customer: "Sample Customer D", items: "Red Velvet Cake × 1", total: 750, status: "Delivered" },
  { id: "#1004", customer: "Sample Customer A", items: "Dark Chocolate × 2", total: 360, status: "Delivered" },
];
const SAMPLE_SALES = [
  { day: "Mon", amount: 2400 },
  { day: "Tue", amount: 1800 },
  { day: "Wed", amount: 3100 },
  { day: "Thu", amount: 2200 },
  { day: "Fri", amount: 3900 },
  { day: "Sat", amount: 5200 },
  { day: "Sun", amount: 4600 },
];
const SAMPLE_CUSTOMERS = [
  { name: "Sample Customer A", orders: 2, spent: 1260 },
  { name: "Sample Customer B", orders: 1, spent: 330 },
  { name: "Sample Customer C", orders: 1, spent: 680 },
  { name: "Sample Customer D", orders: 1, spent: 750 },
];

const LOW_STOCK = 5;
const panel = "rounded-3xl bg-card p-4 shadow-soft sm:p-6";

function AdminPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const tab: TabId = TABS.find((t) => t === search.tab) ?? "orders";

  const weekSales = SAMPLE_SALES.reduce((sum, d) => sum + d.amount, 0);
  const maxSale = Math.max(...SAMPLE_SALES.map((d) => d.amount));
  const lowStock = PRODUCTS.filter((p) => p.stock < LOW_STOCK).length;
  const stats = [
    { label: "Orders", value: String(SAMPLE_ORDERS.length) },
    { label: "Products", value: String(PRODUCTS.length) },
    { label: "Sales this week", value: formatRupees(weekSales) },
    { label: "Customers", value: String(SAMPLE_CUSTOMERS.length) },
    { label: "Low stock", value: String(lowStock) },
  ];

  return (
    <div className="min-h-screen bg-pink">
      <header className="border-b border-border/60 bg-secondary">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <LogoMark className="size-9 shrink-0" />
            <h1 className="truncate text-xl font-bold">ABI BAKES Dashboard</h1>
          </div>
          <Link to="/" className="shrink-0 rounded-full bg-card px-4 py-2 text-sm font-bold">
            View shop
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        <p className="rounded-2xl bg-vanilla px-4 py-3 text-sm font-semibold">
          Orders, sales, customers and stock numbers on this page are sample figures. Products and
          prices are your real menu.
        </p>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="rounded-3xl bg-card p-4 shadow-soft">
              <p className="text-sm text-muted-foreground">{s.label}</p>
              <p className="mt-1 font-display text-2xl font-bold">{s.value}</p>
            </div>
          ))}
        </div>

        <Tabs
          value={tab}
          onValueChange={(value) => void navigate({ to: ".", search: { tab: value }, replace: true })}
        >
          <TabsList className="h-auto w-full flex-wrap justify-start gap-1 rounded-3xl bg-secondary p-1.5">
            {TABS.map((t) => (
              <TabsTrigger key={t} value={t} className="rounded-full px-4 py-2 capitalize">
                {t}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="orders" className={panel}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Items</TableHead>
                  <TableHead>Total</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {SAMPLE_ORDERS.map((o) => (
                  <TableRow key={o.id}>
                    <TableCell className="font-bold">{o.id}</TableCell>
                    <TableCell>{o.customer}</TableCell>
                    <TableCell>{o.items}</TableCell>
                    <TableCell>{formatRupees(o.total)}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{o.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="products" className={panel}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Price</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PRODUCTS.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-bold">
                      {p.emoji} {p.name}
                    </TableCell>
                    <TableCell>{CATEGORIES.find((c) => c.id === p.category)?.label}</TableCell>
                    <TableCell>{p.unit}</TableCell>
                    <TableCell>{formatRupees(p.price)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="sales" className={panel}>
            <h2 className="text-xl font-semibold">Sales this week</h2>
            <div className="mt-6 flex h-48 items-end gap-2 sm:gap-4">
              {SAMPLE_SALES.map((d) => (
                <div key={d.day} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                  <span className="text-xs font-bold">{formatRupees(d.amount)}</span>
                  <div
                    className="w-full rounded-t-xl bg-primary"
                    style={{ height: `${(d.amount / maxSale) * 75}%` }}
                  />
                  <span className="text-sm text-muted-foreground">{d.day}</span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="customers" className={panel}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Orders</TableHead>
                  <TableHead>Total spent</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {SAMPLE_CUSTOMERS.map((c) => (
                  <TableRow key={c.name}>
                    <TableCell className="font-bold">{c.name}</TableCell>
                    <TableCell>{c.orders}</TableCell>
                    <TableCell>{formatRupees(c.spent)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="inventory" className={panel}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>In stock</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PRODUCTS.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-bold">{p.name}</TableCell>
                    <TableCell>{p.stock}</TableCell>
                    <TableCell>
                      <Badge variant={p.stock < LOW_STOCK ? "destructive" : "secondary"}>
                        {p.stock < LOW_STOCK ? "Low stock" : "In stock"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
