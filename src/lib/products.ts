export type CategoryId = "cakes" | "chocolates" | "healthy";

export type Product = {
  id: string;
  name: string;
  /** Price in rupees. */
  price: number;
  unit: string;
  category: CategoryId;
  emoji: string;
  /** Pastel tile colour class. */
  tint: string;
  stock: number;
};

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "cakes", label: "Cakes" },
  { id: "chocolates", label: "Chocolates" },
  { id: "healthy", label: "Healthy Corner" },
];

export const PRODUCTS: Product[] = [
  { id: "chocolate-cake", name: "Chocolate Cake", price: 650, unit: "500 g", category: "cakes", emoji: "🍫", tint: "bg-peach", stock: 8 },
  { id: "black-forest-cake", name: "Black Forest Cake", price: 700, unit: "500 g", category: "cakes", emoji: "🍒", tint: "bg-pink", stock: 6 },
  { id: "red-velvet-cake", name: "Red Velvet Cake", price: 750, unit: "500 g", category: "cakes", emoji: "❤️", tint: "bg-pink", stock: 5 },
  { id: "vanilla-cake", name: "Vanilla Cake", price: 550, unit: "500 g", category: "cakes", emoji: "🍦", tint: "bg-vanilla", stock: 9 },
  { id: "strawberry-cake", name: "Strawberry Cake", price: 650, unit: "500 g", category: "cakes", emoji: "🍓", tint: "bg-pink", stock: 4 },
  { id: "birthday-cake", name: "Birthday Cake", price: 900, unit: "1 kg", category: "cakes", emoji: "🎂", tint: "bg-lavender", stock: 7 },
  { id: "customized-cake", name: "Customized Cake", price: 1200, unit: "from, 1 kg", category: "cakes", emoji: "🎨", tint: "bg-sky", stock: 10 },
  { id: "dark-chocolate", name: "Dark Chocolate", price: 180, unit: "box of 6", category: "chocolates", emoji: "🍫", tint: "bg-peach", stock: 20 },
  { id: "milk-chocolate", name: "Milk Chocolate", price: 160, unit: "box of 6", category: "chocolates", emoji: "🥛", tint: "bg-vanilla", stock: 18 },
  { id: "white-chocolate", name: "White Chocolate", price: 170, unit: "box of 6", category: "chocolates", emoji: "🤍", tint: "bg-sky", stock: 3 },
  { id: "brownies", name: "Brownies", price: 120, unit: "pack of 2", category: "chocolates", emoji: "🟫", tint: "bg-peach", stock: 14 },
  { id: "donuts", name: "Donuts", price: 90, unit: "pack of 2", category: "chocolates", emoji: "🍩", tint: "bg-lavender", stock: 12 },
  { id: "sugar-free-cake", name: "Sugar-Free Cake", price: 750, unit: "500 g", category: "healthy", emoji: "🌿", tint: "bg-mint", stock: 5 },
  { id: "low-sugar-cake", name: "Low-Sugar Cake", price: 700, unit: "500 g", category: "healthy", emoji: "🍃", tint: "bg-mint", stock: 6 },
  { id: "millet-cake", name: "Millet Cake", price: 680, unit: "500 g", category: "healthy", emoji: "🌾", tint: "bg-vanilla", stock: 2 },
  { id: "dry-fruit-cake", name: "Dry Fruit Cake", price: 800, unit: "500 g", category: "healthy", emoji: "🥜", tint: "bg-peach", stock: 7 },
];

export function findProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function formatRupees(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
