"use client";

import { useState } from "react";
import { MEGA_CATEGORIES } from "./data/categories";
import { DesktopCategoryStrip } from "./desktop-category-strip";
import { MobileCategoryGrid } from "./mobile-category-grid";
import { MegaDropdown } from "./mega-dropdown";

export function MegaMenu() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeCategory = MEGA_CATEGORIES.find((category) => category.id === activeId);
  return (
    <nav
      aria-label="Product categories"
      onMouseLeave={() => setActiveId(null)}
      className="relative border-t border-hairline/80 bg-linen/95 backdrop-blur-md"
    >
      <DesktopCategoryStrip activeId={activeId} setActiveId={setActiveId} />
      <MobileCategoryGrid />
      <MegaDropdown activeCategory={activeCategory} setActiveId={setActiveId} />
    </nav>
  );
}
