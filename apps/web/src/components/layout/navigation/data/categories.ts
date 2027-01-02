import type { MegaCategory } from "../types/navigation";

export const MEGA_CATEGORIES: MegaCategory[] = [
  { id: "drops", label: "All finds", href: "/explore", iconName: "Sparkle", buyerTip: "Discover both new and pre-loved sample collections. Filter by condition, category or price." },
  { id: "apparel", label: "Fashion", href: "/explore?category=apparel", iconName: "TShirt", buyerTip: "Ask for measurements and photos of care labels, stitching and wear." },
  { id: "footwear", label: "Footwear", href: "/explore?category=footwear", iconName: "Sneaker", buyerTip: "Confirm actual size and inspect the soles before choosing." },
  { id: "tech", label: "Tech", href: "/explore?category=tech", iconName: "DeviceMobile", buyerTip: "Check model, compatibility, battery and functioning with a seller." },
  { id: "home", label: "Home", href: "/explore?category=home", iconName: "Armchair", buyerTip: "Confirm dimensions, materials and delivery needs." },
  { id: "bags", label: "Bags", href: "/explore?category=bags", iconName: "Handbag", buyerTip: "Inspect handles, lining and closures using original photos." },
  { id: "sports", label: "Sports", href: "/explore?category=sports", iconName: "Basketball", buyerTip: "No sports samples yet. Check suitability and condition when live listings arrive." },
  { id: "books", label: "Books", href: "/explore?category=books", iconName: "BookOpen", buyerTip: "No book samples yet. Confirm edition, binding and page condition with a seller." },
  { id: "deals", label: "Offers", href: "/explore?category=deals", iconName: "Tag", buyerTip: "Offers and smart bargaining are planned. There are no active deals in this demo." },
];
