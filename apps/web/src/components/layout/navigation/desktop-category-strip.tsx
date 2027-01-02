"use client";
import { Localized } from "@/features/locale/localized";

import Link from "next/link";
import { CaretDown } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { MEGA_CATEGORIES } from "./data/categories";
import { ICON_MAP } from "./data/category-icons";

export function DesktopCategoryStrip({ activeId, setActiveId }: { activeId: string | null; setActiveId: (id: string | null) => void }) {
  const reduced = useReducedMotion();
  return (
    <div className="desktop-category-strip">
      {MEGA_CATEGORIES.map((category) => {
        const Icon = ICON_MAP[category.iconName];
        const active = activeId === category.id;
        return <Link href={category.href} key={category.id} className="nav-category" data-active={active} onMouseEnter={() => setActiveId(category.id)} onFocus={() => setActiveId(category.id)} onClick={() => setActiveId(null)} aria-expanded={active} aria-controls={active ? "desktop-category-preview" : undefined}>
          {active && <motion.span layoutId="market-category-highlight" className="category-highlight" transition={reduced ? {duration:0} : {type:"spring",stiffness:390,damping:34}} />}
          <span className="category-label"><Icon size={19} weight="duotone" aria-hidden="true" /><Localized en={category.label}/><CaretDown size={11} weight="bold" className="category-caret" aria-hidden="true" /></span>
        </Link>;
      })}
    </div>
  );
}
