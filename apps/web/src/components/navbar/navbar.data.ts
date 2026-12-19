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

export const LOCALES: Locale[] = [
  { code: "EN", label: "English", dir: "ltr" },
  { code: "UR", label: "اردو", dir: "rtl" },
  { code: "PA", label: "پنجابی", dir: "rtl" },
  { code: "SD", label: "سنڌي", dir: "rtl" },
  { code: "PS", label: "پښتو", dir: "rtl" },
];

export const MEGA_CATEGORIES: MegaCategory[] = [
  {
    id: "drops",
    label: "Drops",
    href: "/explore?sort=newest",
    iconName: "Sparkle",
    badge: "Live",
    isLive: true,
    accentColor: "text-[#1D3BF5]",
    accentBg: "bg-[#1D3BF5]/10",
    dotColor: "bg-[#1D3BF5]",
    accentBorder: "border-[#1D3BF5]/25",
    buyerTip:
      "New listings move fast. Check the measurements and condition photos before buying.",
    subLinks: [
      {
        label: "Lahore Winter Finds",
        href: "/explore?drop=winter",
        hint: "Coats, knits, and more",
        iconName: "CoatHanger",
      },
      {
        label: "Top AI Condition Scores",
        href: "/explore?minScore=9",
        hint: "Items scored 9+ out of 10",
        iconName: "Sparkle",
      },
      {
        label: "Detailed Photos",
        href: "/explore?hasPhotos=true",
        hint: "Inspect wear up close",
        iconName: "Camera",
      },
      {
        label: "Under PKR 2,500",
        href: "/explore?maxPrice=2500",
        hint: "Great finds at lower prices",
        iconName: "Tag",
      },
    ],
    featured: [
      {
        title: "Vintage Wool Overcoat",
        subtitle: "Gulberg III • Verified Seller",
        price: "PKR 4,800",
        condition: "9.4/10",
        href: "/product/vintage-wool-overcoat",
        imageUrl:
          "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=85",
      },
      {
        title: "Sony WH-1000XM4",
        subtitle: "DHA Phase 5 • Box Included",
        price: "PKR 34,500",
        condition: "9.1/10",
        href: "/product/sony-wh-1000xm4",
        imageUrl:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
      },
    ],
  },
  {
    id: "apparel",
    label: "Apparel",
    href: "/explore?category=apparel",
    iconName: "TShirt",
    isLive: false,
    accentColor: "text-[#C85A32]",
    accentBg: "bg-[#C85A32]/10",
    dotColor: "bg-[#C85A32]",
    accentBorder: "border-[#C85A32]/25",
    buyerTip:
      "Compare the seller's garment measurements with a similar piece that fits you.",
    subLinks: [
      {
        label: "Jackets & Coats",
        href: "/explore?category=jackets",
        hint: "Puffers, denim, and wool",
        iconName: "CoatHanger",
      },
      {
        label: "Hoodies & Sweaters",
        href: "/explore?category=hoodies",
        hint: "Warm everyday layers",
        iconName: "TShirt",
      },
      {
        label: "Eastern & Formal Wear",
        href: "/explore?category=eastern",
        hint: "For Eid and special occasions",
        iconName: "Dress",
      },
      {
        label: "Multi-item Bundles",
        href: "/explore?bundle=true",
        hint: "Save more from one seller",
        iconName: "Stack",
      },
    ],
    featured: [
      {
        title: "Carhartt Chore Jacket",
        subtitle: "Model Town • Flaw Pin Added",
        price: "PKR 6,200",
        condition: "8.8/10",
        href: "/product/carhartt-chore-jacket",
        imageUrl:
          "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=900&q=85",
      },
    ],
  },
  {
    id: "footwear",
    label: "Sneakers",
    href: "/explore?category=footwear",
    iconName: "Sneaker",
    isLive: false,
    accentColor: "text-[#0F5132]",
    accentBg: "bg-[#0F5132]/10",
    dotColor: "bg-[#0F5132]",
    accentBorder: "border-[#0F5132]/25",
    buyerTip:
      "Confirm the size label, sole wear, and original-box details before you buy.",
    subLinks: [
      {
        label: "Running & Training",
        href: "/explore?category=running",
        hint: "Nike, Adidas, ASICS",
        iconName: "PersonSimpleRun",
      },
      {
        label: "Streetwear Sneakers",
        href: "/explore?category=streetwear",
        hint: "AF1, Dunks, New Balance",
        iconName: "SneakerMove",
      },
      {
        label: "Boots & Loafers",
        href: "/explore?category=boots",
        hint: "Leather & suede",
        iconName: "Boot",
      },
    ],
    featured: [
      {
        title: "New Balance 550",
        subtitle: "Johar Town • Sole Macro Pin",
        price: "PKR 9,500",
        condition: "9.0/10",
        href: "/product/new-balance-550",
        imageUrl:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
      },
    ],
  },
  {
    id: "tech",
    label: "Tech",
    href: "/explore?category=tech",
    iconName: "DeviceMobile",
    isLive: false,
    accentColor: "text-[#4F46E5]",
    accentBg: "bg-[#4F46E5]/10",
    dotColor: "bg-[#4F46E5]",
    accentBorder: "border-[#4F46E5]/25",
    buyerTip:
      "Check battery health, included accessories, and any listed test results.",
    subLinks: [
      {
        label: "Phones & Tablets",
        href: "/explore?category=phones",
        hint: "Battery health listed",
        iconName: "DeviceMobile",
      },
      {
        label: "Audio & Cameras",
        href: "/explore?category=audio",
        hint: "Headphones, speakers, lenses",
        iconName: "Headphones",
      },
      {
        label: "Tech Accessories",
        href: "/explore?category=accessories",
        hint: "Cables, chargers, and more",
        iconName: "Plug",
      },
    ],
    featured: [
      {
        title: "iPad Air M1 64GB",
        subtitle: "Cantt • 93% Battery",
        price: "PKR 108,000",
        condition: "9.2/10",
        href: "/product/ipad-air-m1",
        imageUrl:
          "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=85",
      },
    ],
  },
  {
    id: "bags",
    label: "Bags",
    href: "/explore?category=bags",
    iconName: "Handbag",
    isLive: false,
    accentColor: "text-[#C26D1F]",
    accentBg: "bg-[#C26D1F]/10",
    dotColor: "bg-[#C26D1F]",
    accentBorder: "border-[#C26D1F]/25",
    buyerTip:
      "Inspect close-ups of the lining, straps, corners, and hardware.",
    subLinks: [
      {
        label: "Handbags & Totes",
        href: "/explore?category=handbags",
        hint: "Everyday and occasion styles",
        iconName: "Handbag",
      },
      {
        label: "Backpacks",
        href: "/explore?category=backpacks",
        hint: "Commute and travel",
        iconName: "Backpack",
      },
      {
        label: "Wallets & Belts",
        href: "/explore?category=wallets",
        hint: "Small leather goods",
        iconName: "Wallet",
      },
    ],
    featured: [],
  },
  {
    id: "sports",
    label: "Sports",
    href: "/explore?category=sports",
    iconName: "Basketball",
    isLive: false,
    accentColor: "text-[#0F5132]",
    accentBg: "bg-[#0F5132]/10",
    dotColor: "bg-[#0F5132]",
    accentBorder: "border-[#0F5132]/25",
    buyerTip:
      "Check dimensions, wear points, and whether the listed accessories are included.",
    subLinks: [
      {
        label: "Fitness Equipment",
        href: "/explore?category=fitness",
        hint: "Weights and home gym gear",
        iconName: "Barbell",
      },
      {
        label: "Outdoor & Hiking",
        href: "/explore?category=outdoor",
        hint: "Gear for the next trail",
        iconName: "Mountains",
      },
      {
        label: "Sportswear",
        href: "/explore?category=sportswear",
        hint: "Comfortable training layers",
        iconName: "TShirt",
      },
    ],
    featured: [],
  },
  {
    id: "home",
    label: "Home",
    href: "/explore?category=home",
    iconName: "Armchair",
    isLive: false,
    accentColor: "text-[#C26D1F]",
    accentBg: "bg-[#C26D1F]/10",
    dotColor: "bg-[#C26D1F]",
    accentBorder: "border-[#C26D1F]/25",
    buyerTip:
      "Measure your space and confirm pickup or delivery details before purchasing.",
    subLinks: [
      {
        label: "Desk & Workspace",
        href: "/explore?category=desk",
        hint: "Lamps, chairs, and organizers",
        iconName: "Desk",
      },
      {
        label: "Home Decor & Vintage",
        href: "/explore?category=decor",
        hint: "Ceramics, prints, and more",
        iconName: "Lamp",
      },
    ],
    featured: [],
  },
  {
    id: "books",
    label: "Books",
    href: "/explore?category=books",
    iconName: "Books",
    isLive: false,
    accentColor: "text-[#0D7377]",
    accentBg: "bg-[#0D7377]/10",
    dotColor: "bg-[#0D7377]",
    accentBorder: "border-[#0D7377]/25",
    buyerTip:
      "Check the edition, format, and any notes or highlighting shown in the photos.",
    subLinks: [
      {
        label: "Tech & Engineering",
        href: "/explore?category=tech-books",
        hint: "Textbooks & notes",
        iconName: "DeviceMobile",
      },
      {
        label: "Fiction & Design",
        href: "/explore?category=fiction",
        hint: "Stories and inspiration",
        iconName: "BookOpenText",
      },
    ],
    featured: [],
  },
  {
    id: "deals",
    label: "AI Deals",
    href: "/explore?bargain=true",
    iconName: "Tag",
    badge: "Offers",
    isLive: true,
    accentColor: "text-[#D93848]",
    accentBg: "bg-[#D93848]/10",
    dotColor: "bg-[#D93848]",
    accentBorder: "border-[#D93848]/25",
    buyerTip:
      "Compare similar listings and base your offer on condition and included extras.",
    subLinks: [
      {
        label: "Make an Offer",
        href: "/explore?bargain=true",
        hint: "Get a fair price with AI",
        iconName: "Percent",
      },
      {
        label: "New Price Drops",
        href: "/explore?markdown=true",
        hint: "Recently reduced by sellers",
        iconName: "Tag",
      },
    ],
    featured: [],
  },
];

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