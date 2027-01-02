export type LocaleCode = "EN" | "UR" | "PA" | "SD" | "PS";

export interface Locale {
  code: LocaleCode;
  label: string;
  dir: "ltr" | "rtl";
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

export interface MegaCategory {
  id: string;
  label: string;
  href: string;
  iconName: MegaIconName;
  buyerTip: string;
}

export interface SearchSuggestion {
  id: string;
  label: string;
  category: string;
  price: string;
  href: string;
}
