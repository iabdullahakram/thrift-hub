import type { SearchSuggestion } from "../types/navigation";
import { products } from "@/features/marketplace/data/sample-products";

export const SEARCH_SUGGESTIONS: SearchSuggestion[] = [
  ...products.map((item) => ({ id: item.id, label: item.name, category: item.kind, price: `PKR ${item.price}`, href: `/product/${item.id}` })),
  { id: "guide-buy", label: "Buying with confidence", category: "Help", price: "Guide", href: "/#guides" },
  { id: "guide-sell", label: "Preparing your first listing", category: "Help", price: "Guide", href: "/#sell" },
  { id: "guide-ai", label: "AI and 3D product preview", category: "Help", price: "Guide", href: "/#product-lab" },
  { id: "guide-trust", label: "Planned sandbox payments and offers", category: "Help", price: "Guide", href: "/#trust" },
];
