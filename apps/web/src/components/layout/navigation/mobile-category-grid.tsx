import { Localized } from "@/features/locale/localized";
import Link from "next/link";
import { MEGA_CATEGORIES } from "./data/categories";
import { ICON_MAP } from "./data/category-icons";

export function MobileCategoryGrid() {
  return <div className="mobile-category-strip" aria-label="Quick categories">{MEGA_CATEGORIES.map((category) => { const Icon = ICON_MAP[category.iconName]; return <Link key={category.id} href={category.href}><Icon size={19} weight="duotone" aria-hidden="true" /><Localized en={category.label}/></Link>; })}</div>;
}
