"use client";

import { useState } from "react";
import { MEGA_CATEGORIES } from "./data/categories";
import { DesktopCategoryStrip } from "./desktop-category-strip";
import { MobileCategoryGrid } from "./mobile-category-grid";
import { MegaDropdown } from "./mega-dropdown";

export function MegaMenu() {
  const [activeId, setActiveId] = useState<string | null>(null);
  return (
    <nav aria-label="Product categories" id="nav-category-target" className="market-category-nav" onMouseLeave={() => setActiveId(null)} onKeyDown={(event) => { if (event.key === "Escape") setActiveId(null); }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setActiveId(null); }}>
      <DesktopCategoryStrip activeId={activeId} setActiveId={setActiveId} />
      <MobileCategoryGrid />
      <MegaDropdown activeCategory={MEGA_CATEGORIES.find((category) => category.id === activeId)} setActiveId={setActiveId} />
    </nav>
  );
}
