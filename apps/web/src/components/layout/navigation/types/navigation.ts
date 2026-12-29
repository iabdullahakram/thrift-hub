export type LocaleCode = "EN" | "UR" | "PA" | "SD" | "PS";

export interface Locale {
  code: LocaleCode;
  label: string;
  dir: "ltr" | "rtl";
}

export interface MegaSubLink {
  label: string;
  href: string;
  hint: string;
  iconName: MegaIconName;
}

export type MegaIconName =
  | "Sparkle"
  | "TShirt"
  | "Sneaker"
  | "DeviceMobile"
  | "Armchair"
  | "BookOpen"
  | "Tag"
  | "CoatHanger"
  | "Dress"
  | "Stack"
  | "PersonSimpleRun"
  | "SneakerMove"
  | "Boot"
  | "Headphones"
  | "Plug"
  | "Handbag"
  | "Backpack"
  | "Wallet"
  | "Basketball"
  | "Barbell"
  | "Mountains"
  | "Desk"
  | "Lamp"
  | "Books"
  | "BookOpenText"
  | "Camera"
  | "Percent";

export interface MegaFeaturedItem {
  title: string;
  subtitle: string;
  price: string;
  condition: string;
  href: string;
  imageUrl: string;
}

export interface MegaCategory {
  id: string;
  label: string;
  href: string;
  iconName: MegaIconName;
  badge?: "Live" | "Offers";
  isLive: boolean;
  accentColor: string;
  accentBg: string;
  dotColor: string;
  accentBorder: string;
  buyerTip: string;
  subLinks: MegaSubLink[];
  featured: MegaFeaturedItem[];
}

export interface SearchSuggestion {
  id: string;
  label: string;
  category: string;
  price: string;
  href: string;
}
