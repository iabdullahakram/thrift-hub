import type { SearchSuggestion } from "../types/navigation";

export const SEARCH_SUGGESTIONS: SearchSuggestion[] = [
  {
    id: "s1",
    label: "Vintage Leather Jacket",
    category: "Apparel",
    price: "PKR 4,500",
    href: "/explore?q=leather+jacket",
  },
  {
    id: "s2",
    label: "New Balance 550",
    category: "Sneakers",
    price: "PKR 9,500",
    href: "/explore?q=new+balance+550",
  },
  {
    id: "s3",
    label: "Sony WH-1000XM4",
    category: "Tech",
    price: "PKR 34,500",
    href: "/explore?q=sony+xm4",
  },
  {
    id: "s4",
    label: "Winter Hoodie Bundle",
    category: "Apparel",
    price: "PKR 3,200",
    href: "/explore?q=hoodie",
  },
  {
    id: "s5",
    label: "iPad Air M1",
    category: "Tech",
    price: "PKR 108,000",
    href: "/explore?q=ipad+air",
  },
  {
    id: "s6",
    label: "How does 48-hour escrow work?",
    category: "Help",
    price: "Guide",
    href: "/help/escrow",
  },
  {
    id: "s7",
    label: "How is an item's condition scored?",
    category: "Help",
    price: "Guide",
    href: "/help/ai-condition",
  },
  {
    id: "s8",
    label: "Cash on delivery and phone OTP",
    category: "Help",
    price: "Guide",
    href: "/help/cod",
  },
];
